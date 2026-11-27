/**
 * Rajitha & Ruwani — Wedding RSVP + Wishes → Google Sheets
 *
 * Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1GFbspvOpOk8fBYfc3pkqhdbxbTchX9s-AijuZHwaYuQ/edit
 *
 * Each form type is written to its own tab. Tabs are created automatically
 * (with bold, frozen header rows) the first time they are needed, or when
 * you run setup() once from the Apps Script editor.
 */

const SPREADSHEET_ID = '1GFbspvOpOk8fBYfc3pkqhdbxbTchX9s-AijuZHwaYuQ';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Status', 'Guests', 'Invited As', 'Submitted At (ISO)'],
    color: '#f4e8c8',
    row: function (p) {
      return [
        new Date(),
        sanitize(p.name),
        sanitize(p.status),
        toNumber(p.guests),
        sanitize(p.invitedAs),
        sanitize(p.submittedAt),
      ];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Message', 'Invited As', 'Submitted At (ISO)'],
    color: '#f8dfe4',
    row: function (p) {
      return [
        new Date(),
        sanitize(p.name),
        sanitize(p.message),
        sanitize(p.invitedAs),
        sanitize(p.submittedAt),
      ];
    },
  },
};

/* ------------------------------------------------------------------ */
/* Web app endpoints                                                   */
/* ------------------------------------------------------------------ */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // avoid two submissions racing on the same row

    const params = (e && e.parameter) || {};
    const sheetKey = String(params.sheet || '').toLowerCase();
    const config = SHEETS[sheetKey];

    if (!config) {
      return jsonResponse({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wishes".' });
    }

    const payload = JSON.parse(params.payload || '{}');
    const sheet = getOrCreateSheet(config);

    sheet.appendRow(config.row(payload));

    return jsonResponse({ ok: true, sheet: config.name });
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: String(error && error.message ? error.message : error),
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const action = String((e && e.parameter && e.parameter.action) || '').toLowerCase();

  if (action === 'health') {
    return jsonResponse({ ok: true, service: 'wedding-forms', timestamp: new Date().toISOString() });
  }

  return jsonResponse({ ok: true, message: 'POST with sheet=rsvp|wishes and payload=<json>' });
}

/* ------------------------------------------------------------------ */
/* Run this once manually from the editor to create both tabs now.     */
/* ------------------------------------------------------------------ */

function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet(SHEETS[key]);
  });
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function getOrCreateSheet(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  ensureHeaders(sheet, config);
  return sheet;
}

function ensureHeaders(sheet, config) {
  const width = config.headers.length;
  const firstRow = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, width).getValues()[0]
    : [];
  const hasHeaders = firstRow.length > 0 && String(firstRow[0]) === config.headers[0];
  if (hasHeaders) return;

  if (sheet.getLastRow() > 0) {
    // Sheet has data but no header row: push data down one row.
    sheet.insertRowBefore(1);
  }

  const header = sheet.getRange(1, 1, 1, width);
  header.setValues([config.headers]);
  header
    .setFontWeight('bold')
    .setBackground(config.color)
    .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  // Readable column widths / formats
  sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
  sheet.autoResizeColumns(1, width);
  if (config.name === 'Wishes') {
    sheet.setColumnWidth(3, 420);
    sheet.getRange('C:C').setWrap(true);
  }
}

function sanitize(value) {
  if (value === null || value === undefined) return '';
  let s = String(value).trim();
  // Prevent spreadsheet formula injection (=, +, -, @ at start of a cell)
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function toNumber(value) {
  const n = Number(value);
  return isFinite(n) ? n : '';
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
