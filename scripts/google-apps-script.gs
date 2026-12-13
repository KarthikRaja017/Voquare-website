/**
 * Voquare Website -> Google Sheets + HTML Email Notification Handler
 *
 * Paste this entire file into Extensions -> Apps Script in your Google Sheet.
 * Configure Script Properties (Project Settings -> Script Properties):
 *   - NOTIFY_EMAIL   : Email address(es) to receive HTML notifications (comma-separated)
 *   - WEBHOOK_SECRET : (Optional) Must match GOOGLE_SHEETS_WEBHOOK_SECRET in .env.local
 */

const TABS = {
  demo: {
    name: "Demo Requests",
    headers: ["Submitted At (UTC)", "Name", "Clinic Name", "Contact", "Doctors"],
  },
  notify: {
    name: "Launch Signups",
    headers: ["Submitted At (UTC)", "Email", "Page Source"],
  },
};

function getOrCreateSheet(ss, tabConfig) {
  let sheet = ss.getSheetByName(tabConfig.name);
  if (!sheet) {
    sheet = ss.insertSheet(tabConfig.name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(tabConfig.headers);
    const headerRange = sheet.getRange(1, 1, 1, tabConfig.headers.length);
    headerRange
      .setFontWeight("bold")
      .setBackground("#0e5f5b")
      .setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, tabConfig.headers.length);
  }
  return sheet;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("WEBHOOK_SECRET") || "";
    const notifyEmail = props.getProperty("NOTIFY_EMAIL") || "";

    const body = JSON.parse(e.postData.contents || "{}");
    if (expectedSecret && body.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized webhook secret." });
    }

    const type = body.type === "demo" ? "demo" : body.type === "notify" ? "notify" : null;
    if (!type) {
      return jsonResponse({ ok: false, error: "Unknown submission type." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const data = body.data || {};
    const timestamp = data.createdAt || new Date().toISOString();

    if (type === "demo") {
      const sheet = getOrCreateSheet(ss, TABS.demo);
      sheet.appendRow([
        timestamp,
        data.name || "",
        data.clinicName || "",
        data.contact || "",
        data.doctors || "",
      ]);
    } else {
      const sheet = getOrCreateSheet(ss, TABS.notify);
      sheet.appendRow([
        timestamp,
        data.email || "",
        data.source || "homepage",
      ]);
    }

    let emailSent = false;
    const shouldSendEmail = body.sendEmail !== false;
    if (shouldSendEmail && notifyEmail && body.htmlEmail && body.htmlEmail.html) {
      MailApp.sendEmail({
        to: notifyEmail,
        subject: body.htmlEmail.subject || "New Voquare form response",
        body: body.htmlEmail.text || "A new form response was received.",
        htmlBody: body.htmlEmail.html,
      });
      emailSent = true;
    }

    return jsonResponse({ ok: true, emailSent: emailSent });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}
