# Testing Guide

## Prerequisites
You must complete the Google Sheets setup first (see main README). This means:
- ✅ Google Sheet created
- ✅ Apps Script code deployed as Web App
- ✅ `config.js` filled with your Web App URL and password

## Test Cases

### 1. Check-In Form Validation
**Goal:** Verify form rejects invalid input

**Steps:**
1. Open `index.html` in a browser (or `http://localhost:3000` if testing locally)
2. Try submitting the form with **empty fields**
   - ❌ Should show error: "Please fill in your name and work location."
3. Fill only the **Name** field, leave Location empty
   - ❌ Should show error again
4. Fill **Name** and **Location**, leave Notes empty
   - ✅ Should submit successfully (Notes is optional)

### 2. Successful Check-In
**Goal:** Verify check-in is recorded and feedback is given

**Steps:**
1. Fill in:
   - Name: `Jane Smith`
   - Location: `Office - Floor 2`
   - Notes: `Working on audit report`
2. Click **Check In**
3. **Button should change** to show a spinner and "Submitting…"
4. **Success message** should appear: "✓ Check-in recorded!" with timestamp
5. **Form should clear** (except Name, which is restored for convenience)
6. **Success message auto-hides** after 3 seconds

### 3. Config Validation
**Goal:** Verify missing config is caught early

**Steps:**
1. Temporarily edit `config.js` and set:
   ```js
   APPS_SCRIPT_URL: 'PASTE_YOUR_APPS_SCRIPT_URL_HERE'
   ```
2. Reload `index.html`
3. **Error should appear** on page load: "Configuration error: Please update config.js with your Apps Script URL."
4. **Submit button should be disabled**
5. Restore the correct URL in `config.js`

### 4. Admin Dashboard — Password Gate
**Goal:** Verify unauthorized access is blocked

**Steps:**
1. Open `admin.html` in a browser
2. **Password gate should appear** with prompt
3. Enter **wrong password** (e.g. `wrong123`)
   - ❌ Should show error: "Incorrect password. Please try again."
   - Input field should clear
4. Enter **correct password** (the one in your `apps-script.gs`)
   - ✅ Should show dashboard with records table
   - Password gate should disappear
5. Reload the page
   - ✅ Dashboard should appear immediately (session storage remember auth)

### 5. Admin Dashboard — Load Records
**Goal:** Verify data loads from Google Sheet correctly

**Steps:**
1. In the admin dashboard, records table should display
2. If **no records yet**, table shows: "No check-ins found."
3. After doing a check-in from the employee page:
   - Click **Refresh** button in admin dashboard
   - ✅ New record should appear in table with correct Name, Location, Notes
4. **Timestamps** should be formatted as:
   - Date column: `Apr 6, 2026` (or your locale format)
   - Time: `09:32 AM` (or 24-hour format)

### 6. Admin Dashboard — Stats
**Goal:** Verify stat counters are accurate

**Steps:**
1. After loading records, check stats bar:
   - **Total:** Should match number of all records in table
   - **Today:** Should match records from today only
   - **Showing:** Should match filtered records count
2. Do 2 more check-ins with different names
3. Click **Refresh**
4. **Total** should increment, **Today** should increment

### 7. Admin Dashboard — Name Filter
**Goal:** Verify text search works

**Steps:**
1. With at least 2-3 records, type a name in **"Name"** filter field (e.g. `Jane`)
2. **Table should update immediately** to show only matching records
3. **"Showing: X"** stat should decrease
4. Clear the filter
   - ✅ All records reappear

### 8. Admin Dashboard — Date Range Filter
**Goal:** Verify date filtering works correctly

**Steps:**
1. Do a check-in today
2. Manually add a test record to Google Sheet from yesterday's date (edit timestamp in sheet directly)
3. Refresh admin dashboard
4. Set **"From date"** to today's date
5. **Yesterday's record should disappear**, today's record remains
6. Set **"To date"** to yesterday
7. **Today's record should disappear**, yesterday's remains
8. Click **Clear** button
   - ✅ All records reappear

### 9. Admin Dashboard — CSV Export
**Goal:** Verify CSV export generates correct file

**Steps:**
1. With records in the dashboard, click **Export CSV**
2. **File should download** with name like `checkins_2026-04-06.csv`
3. Open the CSV file in a text editor or Excel
4. **Columns should be:** `ID, Timestamp, Name, Location, Notes`
5. **Data should match** what's shown in the table
6. **Special characters** (quotes, commas) in notes should be properly escaped

### 10. Admin Dashboard — Logout
**Goal:** Verify logout clears session

**Steps:**
1. Click **Log out** button
2. **Page should reload** and show password gate again
3. Session storage should be cleared

## Bug Checklist

- [x] Config validation on check-in page load
- [x] Success message auto-hides after 3 seconds
- [x] Date filters use UTC timezone (no off-by-one errors)
- [x] Password validation on admin page
- [x] CSV export escapes special characters
- [x] HTML is escaped in admin table (no XSS)
- [x] Form submission uses no-cors to avoid CORS preflight
- [x] Admin can filter by name, date range
- [x] Stats update correctly when filtering

## Known Limitations

1. **Optimistic success message:** Check-in form shows success immediately (no-cors prevents error detection). Data is saved in the sheet, but if Apps Script fails silently, user won't know. This is acceptable for an audit log.

2. **No duplicate prevention:** Multiple check-ins from the same employee at the same timestamp are allowed. The spec asked for "multiple check-ins per day" so this is intentional.

3. **No timezone handling on client:** Timestamps are stored in ISO format (UTC). If your company spans timezones, you may want to add a timezone selector on the check-in form.

4. **No bulk operations:** Admin can't delete or edit records. They can view and export, which is the audit requirement.

## Verification Checklist for Production

Before deploying to production:
- [ ] Google Sheet is private (only you + authorized admins have access)
- [ ] Apps Script Web App deployment has "Who has access: Anyone" (needed for employee check-ins)
- [ ] ADMIN_PASSWORD in apps-script.gs is strong (12+ chars, mix of upper/lower/numbers/symbols)
- [ ] Same password is in `config.js` ADMIN_PASSWORD
- [ ] `config.js` APPS_SCRIPT_URL is correct
- [ ] Test a check-in from a different computer/network to ensure it works remotely
- [ ] Verify CSV export downloads without errors
- [ ] Check that Google Sheet auto-formats header row (bold, blue background)
