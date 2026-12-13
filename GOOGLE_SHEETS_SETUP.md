# Google Sheets + HTML Email Notification Setup

Every submission from **Book a demo** (`/api/demo`) and **Join the launch list** (`/api/notify`) is automatically synced to Google Sheets and sends a styled HTML notification email.

---

## Option 1: Google Apps Script (Recommended — 2 minutes, no API keys needed)

This uses your own Google Sheet + Google Apps Script to store rows and send rich HTML notification emails via your Google account.

### 1. Create a Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet (e.g. `Voquare Form Responses`).
2. In the menu bar, click **Extensions → Apps Script**.

### 2. Add the Script
1. Delete any starter code in `Code.gs`.
2. Copy the entire contents of `scripts/google-apps-script.gs` from this repo and paste it into `Code.gs`.
3. Click **Save** (`Ctrl + S`).

### 3. Configure Notification Email & Secret
1. In Apps Script, click the **Project Settings** gear icon on the left sidebar.
2. Scroll down to **Script Properties** and click **Add script property**:
   - **Property:** `NOTIFY_EMAIL`  
     **Value:** `your-email@gmail.com` (supports comma-separated addresses for multiple recipients)
   - **Property:** `WEBHOOK_SECRET` *(recommended)*  
     **Value:** any random secret string (e.g. `voquare-sheet-2026-secret`)
3. Click **Save script properties**.

### 4. Deploy as a Web App
1. Click **Deploy → New deployment** (top right).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Set:
   - **Description:** `Voquare form handler`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorize permissions when prompted (*Allow* Spreadsheet & Gmail `MailApp` access), and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

### 5. Add Environment Variables to `.env.local`
Create `.env.local` in the project root (`d:\voquare\.env.local`):

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GOOGLE_SHEETS_WEBHOOK_SECRET=voquare-sheet-2026-secret
```

Restart `npm run dev` (or redeploy your hosting environment with those env vars).

### What Happens on Submission
- **Demo Requests** append to the `Demo Requests` tab (`Submitted At (UTC)`, `Name`, `Clinic Name`, `Contact`, `Doctors`).
- **Launch Signups** append to the `Launch Signups` tab (`Submitted At (UTC)`, `Email`, `Page Source`).
- Both tabs are created and styled automatically on the first submission.
- An HTML email notification is sent immediately to `NOTIFY_EMAIL` with all submitted fields, IST timestamp, and a one-click reply/call button.

---

## Option 2: Direct Google Sheets API + Resend (Optional)

If you prefer sending emails via **Resend** (`RESEND_API_KEY`) or writing directly via a **Google Service Account** instead of Apps Script:

1. See `.env.example` for `GOOGLE_SHEETS_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `RESEND_API_KEY`, `NOTIFICATION_EMAIL_TO`, and `NOTIFICATION_EMAIL_FROM`.
2. If `RESEND_API_KEY` + `NOTIFICATION_EMAIL_TO` are set alongside `GOOGLE_SHEETS_WEBHOOK_URL`, Next.js sends the HTML email via Resend and tells Apps Script not to send a duplicate email.
