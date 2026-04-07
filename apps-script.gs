// =============================================================
// EMPLOYEE CHECK-IN — Google Apps Script Backend
// =============================================================
// SETUP STEPS:
// 1. Open Google Sheets, create a new spreadsheet
// 2. Copy the Spreadsheet ID from the URL:
//    https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
// 3. Paste it below as SPREADSHEET_ID
// 4. Change ADMIN_PASSWORD to something secure
// 5. Click Extensions > Apps Script, paste this entire file
// 6. Click Deploy > New deployment > Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 7. Copy the Web App URL
// 8. Paste the Web App URL into config.js on your website
// =============================================================

const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Check-ins';
const ADMIN_PASSWORD = 'YOUR_ADMIN_PASSWORD_HERE'; // Use same password in config.js

// Handles employee check-in submissions (POST)
function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    const id = Utilities.getUuid();
    const timestamp = new Date().toISOString();
    const name = (e.parameter.name || '').trim();
    const location = (e.parameter.location || '').trim();
    const notes = (e.parameter.notes || '').trim();

    if (!name || !location) {
      return jsonResponse({ success: false, error: 'Name and location are required.' });
    }

    sheet.appendRow([id, timestamp, name, location, notes]);
    return jsonResponse({ success: true, id, timestamp });

  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}

// Handles admin record fetch (GET)
function doGet(e) {
  const password = e.parameter.password || '';

  if (password !== ADMIN_PASSWORD) {
    return jsonResponse({ error: 'Unauthorized' });
  }

  const sheet = getOrCreateSheet();
  const rows = sheet.getDataRange().getValues();

  // Skip header row; return empty array if no records yet
  if (rows.length <= 1) {
    return jsonResponse({ records: [] });
  }

  const records = rows.slice(1).map(row => ({
    id:        row[0],
    timestamp: row[1],
    name:      row[2],
    location:  row[3],
    notes:     row[4]
  }));

  return jsonResponse({ records });
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['ID', 'Timestamp', 'Name', 'Location', 'Notes']);
    // Format header row
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#1e40af').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
