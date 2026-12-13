export type DemoSubmission = {
  name: string;
  clinicName: string;
  contact: string;
  doctors: string;
  createdAt: string;
};

export type NotifySubmission = {
  email: string;
  source: string;
  createdAt: string;
};

export type EmailPayload = {
  subject: string;
  html: string;
  text: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Escape untrusted user strings before interpolating into HTML email markup. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Format an ISO timestamp into a readable Asia/Kolkata (IST) string. */
export function formatIstTimestamp(iso: string): string {
  try {
    return (
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(iso)) + " IST"
    );
  } catch {
    return iso;
  }
}

function renderRows(rows: Array<{ label: string; valueHtml: string }>): string {
  return rows
    .map(
      ({ label, valueHtml }) => `
        <tr>
          <td style="padding:12px 14px;border-bottom:1px solid #dfe6e0;color:#5a6d68;font-size:13px;font-weight:600;width:150px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px 14px;border-bottom:1px solid #dfe6e0;color:#1c2b28;font-size:14px;vertical-align:top;">
            ${valueHtml}
          </td>
        </tr>`,
    )
    .join("");
}

function wrapEmailLayout(params: {
  badge: string;
  heading: string;
  intro: string;
  rows: Array<{ label: string; valueHtml: string }>;
  cta?: { label: string; href: string };
}): string {
  const ctaHtml = params.cta
    ? `<div style="margin-top:22px;">
        <a href="${escapeHtml(params.cta.href)}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:11px 20px;border-radius:999px;">
          ${escapeHtml(params.cta.label)}
        </a>
      </div>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(params.heading)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background:#faf8f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c2b28;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dfe6e0;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#0e5f5b;padding:22px 26px;color:#ffffff;">
          <div style="display:inline-block;background:rgba(255,255,255,0.16);color:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;">
            ${escapeHtml(params.badge)}
          </div>
          <h1 style="margin:12px 0 0;font-size:21px;line-height:1.3;font-weight:700;color:#ffffff;">
            ${escapeHtml(params.heading)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 26px;">
          <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#5a6d68;">
            ${escapeHtml(params.intro)}
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #dfe6e0;border-radius:12px;overflow:hidden;background:#faf8f2;">
            ${renderRows(params.rows)}
          </table>
          ${ctaHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:14px 26px;background:#f0f6f4;border-top:1px solid #dfe6e0;font-size:12px;color:#5a6d68;">
          Sent automatically from the Voquare website · Synced to your Google Sheet
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Build subject, HTML body, and plain-text fallback for a demo request notification. */
export function buildDemoNotificationEmail(data: DemoSubmission): EmailPayload {
  const istTime = formatIstTimestamp(data.createdAt);
  const isEmail = EMAIL_RE.test(data.contact);
  const cleanPhone = data.contact.replace(/[\s()-]/g, "");
  const contactHref = isEmail ? `mailto:${data.contact}` : `tel:${cleanPhone}`;
  const contactValueHtml = `<a href="${escapeHtml(contactHref)}" style="color:#0f766e;font-weight:600;text-decoration:underline;">${escapeHtml(data.contact)}</a>`;

  const subject = `New Demo Request: ${data.clinicName} (${data.name})`;
  const html = wrapEmailLayout({
    badge: "Demo Request",
    heading: `New demo request from ${data.clinicName}`,
    intro: "A clinic submitted the Book a Demo form on the Voquare website.",
    rows: [
      { label: "Name", valueHtml: escapeHtml(data.name) },
      { label: "Clinic Name", valueHtml: `<strong>${escapeHtml(data.clinicName)}</strong>` },
      { label: "Contact", valueHtml: contactValueHtml },
      { label: "Doctors", valueHtml: escapeHtml(data.doctors) },
      { label: "Submitted", valueHtml: escapeHtml(istTime) },
    ],
    cta: {
      label: isEmail ? `Reply to ${data.name}` : `Call ${data.contact}`,
      href: contactHref,
    },
  });

  const text = [
    "New Demo Request - Voquare",
    `Name: ${data.name}`,
    `Clinic Name: ${data.clinicName}`,
    `Contact: ${data.contact}`,
    `Doctors: ${data.doctors}`,
    `Submitted: ${istTime}`,
  ].join("\n");

  return { subject, html, text };
}

/** Build subject, HTML body, and plain-text fallback for a launch-list signup notification. */
export function buildNotifyNotificationEmail(data: NotifySubmission): EmailPayload {
  const istTime = formatIstTimestamp(data.createdAt);
  const mailHref = `mailto:${data.email}`;

  const subject = `New Launch List Signup: ${data.email}`;
  const html = wrapEmailLayout({
    badge: "Launch List",
    heading: "New launch list signup",
    intro: "Someone requested early-access and launch updates on the Voquare website.",
    rows: [
      {
        label: "Email",
        valueHtml: `<a href="${escapeHtml(mailHref)}" style="color:#0f766e;font-weight:600;text-decoration:underline;">${escapeHtml(data.email)}</a>`,
      },
      { label: "Page Source", valueHtml: escapeHtml(data.source) },
      { label: "Submitted", valueHtml: escapeHtml(istTime) },
    ],
    cta: {
      label: `Email ${data.email}`,
      href: mailHref,
    },
  });

  const text = [
    "New Launch List Signup - Voquare",
    `Email: ${data.email}`,
    `Page Source: ${data.source}`,
    `Submitted: ${istTime}`,
  ].join("\n");

  return { subject, html, text };
}
