/**
 * Google Apps Script Web App for warongkon.dev Contact Form
 * Target Sheet: https://docs.google.com/spreadsheets/d/1F1q3Ft-YIOkYke2WPi-lJ-M1hMyadqu5PM7jwdfp9Ug/edit
 *
 * Setup (takes ~1 minute):
 * 1. Open the spreadsheet above -> Extensions -> Apps Script.
 * 2. Paste this script and Save.
 * 3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me (warongkon.gen@gmail.com)
 *      - Who has access: Anyone
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec) and set:
 *      - Either PUBLIC_CONTACT_FORM_ENDPOINT=<Web App URL> (works directly from static site)
 *      - Or GOOGLE_SHEETS_WEBHOOK_URL=<Web App URL> + PUBLIC_CONTACT_FORM_ENDPOINT=/api/contact (via Vercel /api/contact)
 */

const SPREADSHEET_ID = '1F1q3Ft-YIOkYke2WPi-lJ-M1hMyadqu5PM7jwdfp9Ug';
const SHEET_NAME = 'My form';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const subject = String(data.subject || '').trim();
    const message = String(data.message || '').trim();
    const timestamp =
      String(data.timestamp || '').trim() ||
      Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd HH:mm:ss');

    if (!name || !email || !subject || !message) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing required fields' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Subject', 'Message']);
    }

    sheet.appendRow([timestamp, name, email, subject, message]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, row: sheet.getLastRow() })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, status: 'warongkon-contact-webhook-ready', sheet: SHEET_NAME })
  ).setMimeType(ContentService.MimeType.JSON);
}
