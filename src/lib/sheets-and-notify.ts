import crypto from "crypto";
import {
  buildDemoNotificationEmail,
  buildNotifyNotificationEmail,
  type DemoSubmission,
  type EmailPayload,
  type NotifySubmission,
} from "./email-template";

export type IntegrationResult = {
  sheetSynced: boolean;
  emailSent: boolean;
  warnings: string[];
};

function base64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

/** Fetch an OAuth2 access token using a Google Service Account (zero external packages). */
async function getGoogleAccessToken(
  clientEmail: string,
  privateKeyRaw: string,
): Promise<string> {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  const signature = base64Url(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google OAuth token error (${tokenRes.status}): ${errText}`);
  }
  const json = (await tokenRes.json()) as { access_token?: string };
  if (!json.access_token) {
    throw new Error("Google OAuth response did not include access_token.");
  }
  return json.access_token;
}

/** Append a single row directly via Google Sheets API v4. */
async function appendRowViaSheetsApi(params: {
  spreadsheetId: string;
  clientEmail: string;
  privateKey: string;
  tabName: string;
  values: string[];
}): Promise<void> {
  const token = await getGoogleAccessToken(params.clientEmail, params.privateKey);
  const range = encodeURIComponent(`${params.tabName}!A1`);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    params.spreadsheetId,
  )}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [params.values] }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Sheets API error (${res.status}): ${errText}`);
  }
}

/** Send an HTML email notification using Resend's REST API. */
async function sendEmailViaResend(params: {
  apiKey: string;
  from: string;
  to: string[];
  email: EmailPayload;
}): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: params.to,
      subject: params.email.subject,
      html: params.email.html,
      text: params.email.text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
}

async function postToAppsScriptWebhook(params: {
  webhookUrl: string;
  secret?: string;
  type: "demo" | "notify";
  payload: DemoSubmission | NotifySubmission;
  email: EmailPayload;
  sendEmailFromScript: boolean;
}): Promise<{ sheetSynced: boolean; emailSent: boolean }> {
  const res = await fetch(params.webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: params.type,
      secret: params.secret ?? "",
      data: params.payload,
      sendEmail: params.sendEmailFromScript,
      htmlEmail: params.email,
    }),
    redirect: "follow",
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apps Script webhook error (${res.status}): ${text}`);
  }
  try {
    const parsed = JSON.parse(text) as {
      ok?: boolean;
      error?: string;
      emailSent?: boolean;
    };
    if (parsed.ok === false) {
      throw new Error(parsed.error || "Apps Script returned ok=false.");
    }
    return { sheetSynced: true, emailSent: Boolean(parsed.emailSent) };
  } catch (err) {
    if (err instanceof SyntaxError) {
      return { sheetSynced: true, emailSent: false };
    }
    throw err;
  }
}

async function dispatchSubmission(params: {
  type: "demo" | "notify";
  tabName: string;
  rowValues: string[];
  payload: DemoSubmission | NotifySubmission;
  email: EmailPayload;
}): Promise<IntegrationResult> {
  const warnings: string[] = [];
  let sheetSynced = false;
  let emailSent = false;

  // 1. Optional direct email via Resend
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyToRaw = process.env.NOTIFICATION_EMAIL_TO?.trim();
  const notifyFrom =
    process.env.NOTIFICATION_EMAIL_FROM?.trim() || "Voquare <onboarding@resend.dev>";
  const hasResend = Boolean(resendKey && notifyToRaw);

  if (hasResend && resendKey && notifyToRaw) {
    const recipients = notifyToRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await sendEmailViaResend({
        apiKey: resendKey,
        from: notifyFrom,
        to: recipients,
        email: params.email,
      });
      emailSent = true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      warnings.push(msg);
      console.error("[voquare/notify-email]", msg);
    }
  }

  // 2. Google Sheets sync (Apps Script webhook or Service Account API v4)
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim();
  const sheetId = process.env.GOOGLE_SHEETS_ID?.trim();
  const svcEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const svcKey = process.env.GOOGLE_PRIVATE_KEY?.trim();

  if (webhookUrl) {
    try {
      const hookResult = await postToAppsScriptWebhook({
        webhookUrl,
        secret: webhookSecret,
        type: params.type,
        payload: params.payload,
        email: params.email,
        // Avoid double emails when Resend already delivered the message.
        sendEmailFromScript: !emailSent,
      });
      sheetSynced = hookResult.sheetSynced;
      if (hookResult.emailSent) emailSent = true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      warnings.push(msg);
      console.error("[voquare/sheets-webhook]", msg);
    }
  } else if (sheetId && svcEmail && svcKey) {
    try {
      await appendRowViaSheetsApi({
        spreadsheetId: sheetId,
        clientEmail: svcEmail,
        privateKey: svcKey,
        tabName: params.tabName,
        values: params.rowValues,
      });
      sheetSynced = true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      warnings.push(msg);
      console.error("[voquare/sheets-api]", msg);
    }
  }

  return { sheetSynced, emailSent, warnings };
}

/** Sync a demo request to Google Sheets and send an HTML email notification. */
export async function syncDemoAndNotify(
  submission: DemoSubmission,
): Promise<IntegrationResult> {
  const email = buildDemoNotificationEmail(submission);
  return dispatchSubmission({
    type: "demo",
    tabName: process.env.GOOGLE_SHEETS_DEMO_TAB?.trim() || "Demo Requests",
    rowValues: [
      submission.createdAt,
      submission.name,
      submission.clinicName,
      submission.contact,
      submission.doctors,
    ],
    payload: submission,
    email,
  });
}

/** Sync a launch-list signup to Google Sheets and send an HTML email notification. */
export async function syncNotifyAndEmail(
  submission: NotifySubmission,
): Promise<IntegrationResult> {
  const email = buildNotifyNotificationEmail(submission);
  return dispatchSubmission({
    type: "notify",
    tabName: process.env.GOOGLE_SHEETS_NOTIFY_TAB?.trim() || "Launch Signups",
    rowValues: [submission.createdAt, submission.email, submission.source],
    payload: submission,
    email,
  });
}
