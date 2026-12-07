/**
 * ============================================================================
 * GOOGLE APPS SCRIPT FOR DR. BENOY MATHEW LINGUAL ORTHODONTICS LEAD CAPTURE
 * ============================================================================
 * 
 * HOW TO USE THIS SCRIPT:
 * 1. Open Google Sheets (https://sheets.new) and create a new spreadsheet.
 *    Name it: "Dr. Benoy Mathew - Lingual Orthodontics Leads"
 * 2. In Google Sheets, click: Extensions > Apps Script
 * 3. Delete any default code in Code.gs and PASTE ALL THE CODE BELOW.
 * 4. Click the "Save" icon (or Ctrl + S).
 * 5. Click: Deploy > New deployment
 * 6. Under "Select type", click the gear icon and choose "Web app".
 * 7. Set:
 *    - Description: "Lead Capture Web App"
 *    - Execute as: "Me" (your email)
 *    - Who has access: "Anyone" (IMPORTANT: Must be "Anyone" so the landing page can post data)
 * 8. Click "Deploy", authorize access with your Google account, and COPY the Web App URL.
 *    (It looks like: https://script.google.com/macros/s/AKfycby.../exec)
 * 9. Paste this URL into `src/config.js` under `GOOGLE_SHEET_WEBAPP_URL`.
 * ============================================================================
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Wait up to 10 seconds to prevent concurrent write collisions

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Automatically create headers if the sheet is completely empty
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Date & Time",
        "Full Name",
        "WhatsApp Number",
        "Location / City",
        "Email Address",
        "Form Placement",
        "Raw Timestamp"
      ];
      sheet.appendRow(headers);
      
      // Style the header row
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#E61919"); // Dr. Benoy Mathew Brand Red
      headerRange.setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }

    var data;
    // Parse incoming data (JSON or Form-urlencoded)
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter || {};
    }

    // Format Indian Standard Time (IST)
    var formattedDate = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd-MMM-yyyy hh:mm:ss a");

    // Extract lead fields
    var name = data.name || data.fullName || "";
    var whatsapp = data.whatsapp || data.phone || data.whatsappNumber || "";
    var location = data.location || data.city || "";
    var email = data.email || data.emailAddress || "Not provided";
    var formLocation = data.formLocation || "Hero Section";
    var rawTimestamp = data.submittedAt || new Date().toISOString();

    // Ensure WhatsApp number is formatted as text so Google Sheets doesn't strip '+'
    var whatsappText = "'" + String(whatsapp);

    // Append the lead row to Google Sheet
    sheet.appendRow([
      formattedDate,
      name,
      whatsappText,
      location,
      email,
      formLocation,
      rawTimestamp
    ]);

    // Return success JSON
    return ContentService
      .createTextOutput(JSON.stringify({ 
        result: "success", 
        message: "Lead successfully recorded in Google Sheet",
        name: name,
        row: sheet.getLastRow()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ 
        result: "error", 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: "active", 
      message: "Dr. Benoy Mathew Lead Capture Web App is running." 
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
