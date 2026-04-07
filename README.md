# Employee Daily Check-In System

A simple, secure website where your employees check in every day. All records are saved automatically for government audits. No experience needed—just fill in a form and click a button.

---

## 📋 Table of Contents

1. [For Company Admins: First-Time Setup](#setup)
2. [For Employees: How to Check In](#employee-checkin)
3. [For Admins: How to View Records & Export](#admin-dashboard)
4. [Troubleshooting](#troubleshooting)
5. [FAQ](#faq)

---

<a name="setup"></a>

## 🔧 For Company Admins: First-Time Setup

### What You'll Need
- A **Google account** (Gmail works fine)
- **5-10 minutes** of setup time
- A web browser (Chrome, Firefox, Safari, Edge all work)

### Step 1: Create a Google Sheet (2 minutes)

1. **Open Google Sheets**
   - Go to [sheets.google.com](https://sheets.google.com) in your web browser
   - Click the **+ Blank** button to create a new spreadsheet

2. **Name your spreadsheet** (optional but recommended)
   - Click the text "Untitled spreadsheet" at the top
   - Type a name like `"Employee Check-In Records"` and press Enter

3. **Copy the Spreadsheet ID**
   - Look at the URL in the browser address bar. It looks like:
     ```
     https://docs.google.com/spreadsheets/d/ABC123DEF456GHI789JKL/edit
     ```
   - The long string `ABC123DEF456GHI789JKL` is your **Spreadsheet ID**
   - **Highlight and copy** this ID (Ctrl+C on Windows, Cmd+C on Mac)
   - Save it in a notepad or Word document—you'll need it in a moment

---

### Step 2: Add the Backend Code (3 minutes)

1. **Open Google Apps Script**
   - In your Google Sheet (from Step 1), look at the top menu
   - Click **Extensions** → **Apps Script**
   - A new tab/window will open with code

2. **Replace all the code**
   - In the Apps Script editor, **select all** the code (Ctrl+A or Cmd+A)
   - Delete it (press Backspace)
   - Go back to your file manager and find the file named `apps-script.gs`
   - **Copy everything inside that file** (or copy from below)

3. **Paste the code into Google Apps Script**
   - Click in the Apps Script editor and paste (Ctrl+V or Cmd+V)

4. **Fill in your information** (still in Google Apps Script)
   - Look for these two lines near the top:
     ```javascript
     const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
     const ADMIN_PASSWORD = 'YOUR_ADMIN_PASSWORD_HERE';
     ```
   - **Replace** `'YOUR_SPREADSHEET_ID_HERE'` with the ID you copied in Step 1
     - Example: `const SPREADSHEET_ID = 'ABC123DEF456GHI789JKL';`
   - **Replace** `'YOUR_ADMIN_PASSWORD_HERE'` with a password you choose
     - Example: `const ADMIN_PASSWORD = 'MyAudit2024!';`
     - **Make it strong**: at least 12 characters, mix of UPPERCASE, lowercase, numbers, and symbols (!, @, #, etc.)

5. **Save the code**
   - Click the **Save** button (disk icon, top-left)
   - A dialog may ask for permission—click **Allow**

---

### Step 3: Deploy as a Web App (3 minutes)

1. **Start deployment**
   - Click **Deploy** (top-right) → **New deployment**
   - A window pops up

2. **Select "Web app"**
   - Click the gear icon next to "Select type"
   - Choose **Web app** from the dropdown
   - Click outside the dropdown to close it

3. **Set permissions**
   - **Execute as:** Click dropdown → select your email address (usually already selected)
   - **Who has access:** Click dropdown → select **Anyone**
     - *(This is necessary so your employees can submit check-ins without a Google account)*

4. **Deploy**
   - Click the blue **Deploy** button
   - Google may ask to authorize the app—read the warning and click **Allow**
   - A new window shows your **Web App URL**
   - Example: `https://script.google.com/macros/s/AKfycbxABC123XYZ/exec`
   - **Copy this URL** and save it in your notepad with the password from Step 2

---

### Step 4: Configure the Website (2 minutes)

1. **Download or open the website files**
   - You have several files in a folder (from GitHub or email)
   - Find and open the file named `config.js` in a text editor (Notepad, Word, VS Code, etc.)

2. **Fill in your Web App URL**
   - Look for this line:
     ```javascript
     APPS_SCRIPT_URL: 'PASTE_YOUR_APPS_SCRIPT_URL_HERE',
     ```
   - **Replace** it with the URL from Step 3
     - Example:
       ```javascript
       APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxABC123XYZ/exec',
       ```

3. **Fill in your password**
   - Look for this line:
     ```javascript
     ADMIN_PASSWORD: 'CHANGE_THIS_PASSWORD'
     ```
   - **Replace it** with the password you chose in Step 2
     - Example:
       ```javascript
       ADMIN_PASSWORD: 'MyAudit2024!'
       ```

4. **Save the file** (Ctrl+S or Cmd+S)

---

### Step 5: Upload to GitHub Pages (Optional but Recommended)

GitHub Pages hosts your website **for free**, accessible from anywhere on the internet.

1. **Create a GitHub account** (if you don't have one)
   - Go to [github.com](https://github.com)
   - Click **Sign up** and follow the steps

2. **Create a new repository**
   - Click **+** (top-right) → **New repository**
   - Name it: `hearing1` (or any name you like)
   - Check **Public** so it's accessible
   - Click **Create repository**

3. **Upload your files**
   - After creating the repo, GitHub shows upload instructions
   - You can either:
     - **Drag and drop** all your files (index.html, admin.html, style.css, checkin.js, admin.js, config.js, apps-script.gs) into the browser
     - OR use the `git` command if you're comfortable with it

4. **Enable GitHub Pages**
   - Go to your repository **Settings** → **Pages**
   - Under "Branch," select `main` and click **Save**
   - Wait 30 seconds, then refresh the page
   - You'll see: "Your site is published at `https://yourusername.github.io/hearing1/`"
   - **This is your employee check-in URL**—share this link with employees

---

### ✅ Setup Complete!

You now have:
- 📊 A Google Sheet storing all check-in records
- 🔐 A password-protected admin dashboard
- 🌐 A website (on GitHub Pages or your own server) where employees can check in
- 📥 The ability to download records as a CSV file for audits

**Next:** Share the link `https://yourusername.github.io/hearing1/` with your employees.

---

<a name="employee-checkin"></a>

## 👤 For Employees: How to Check In

### What to Do Every Day

1. **Open the link**
   - Your company will give you a link, like: `https://yourusername.github.io/hearing1/`
   - Click it, or copy and paste it into your web browser

2. **Fill in the form**
   - **Full Name** ← Type your name (required)
   - **Work Location** ← Where are you working today? (required)
     - Examples: "Office – Floor 2", "Home", "Client Site – Downtown Office", "Conference Room B"
   - **Notes** ← Optional. Anything else you want to note?
     - Examples: "Working on audit report", "Attending conference", "Remote meeting with team", "Out of office"

3. **Click "Check In"**
   - The button will show a spinner and say "Submitting…"
   - Wait for the green checkmark to appear: **"✓ Check-in recorded!"**
   - It will show the time you checked in

4. **Done!**
   - The page clears automatically for the next person
   - Your check-in is saved

### Multiple Check-Ins Per Day?

If your company allows multiple check-ins (e.g., check-in when you arrive, check-out when you leave), just:
- Come back to the form any time during the day
- The form remembers your name (but you can change it if someone else is using the same computer)
- Fill in location and notes
- Click "Check In" again

### What If Something Goes Wrong?

- **"Configuration error" message?** → Tell your IT admin. They need to update `config.js`
- **Button stays disabled?** → Refresh the page (press F5 or Cmd+R)
- **Check-in won't submit?** → Check your internet connection. Try again.

---

<a name="admin-dashboard"></a>

## 🔐 For Admins: How to View Records & Export

### Access the Admin Dashboard

1. **Open the admin page**
   - Go to the same link as employees, but add `/admin.html` at the end
   - Example: `https://yourusername.github.io/hearing1/admin.html`

2. **Enter your password**
   - Type the password you created in Step 2 of Setup (the one in `apps-script.gs`)
   - Click **Unlock**
   - *(Your browser remembers you for this session, so you won't need to re-enter it if you refresh)*

3. **You're in!**
   - You'll see a table of all employee check-ins with:
     - Date & Time (when they checked in)
     - Name (their name)
     - Location (where they said they were working)
     - Notes (any notes they added)

---

### Finding Specific Records

#### **Filter by Name**
- Type a name in the **"Name"** box
- The table updates instantly to show only matching check-ins
- *Example: Type "Jane" to find all of Jane's check-ins*

#### **Filter by Date Range**
- Click the **"From date"** box → pick a start date
- Click the **"To date"** box → pick an end date
- Only check-ins between those dates show up
- *Example: Pick April 1 to April 30 to see April records*

#### **Clear Filters**
- Click **Clear** to show all records again

---

### Stats & Totals

At the top, you see three quick stats:
- **Total:** All check-ins ever recorded
- **Today:** How many people checked in today
- **Showing:** How many records match your current filters

---

### Download Records (CSV Export)

**Why?** CSV (Comma-Separated Values) files open in Excel or Google Sheets. Perfect for audits.

#### **How to Export:**
1. Apply filters if you want specific records (e.g., April only)
2. Click **⬇ Export CSV** button
3. A file downloads to your computer, named like `checkins_2026-04-06.csv`
4. Open it in Excel, Google Sheets, or any spreadsheet app
5. **Columns:** ID, Timestamp, Name, Location, Notes
6. **Print or send** to your auditor

#### **Example CSV View (in Excel):**
```
ID                                   | Timestamp                | Name        | Location            | Notes
12a3b4c5-d6e7-8f9g-0h1i-2j3k4l5m6n7 | 2026-04-06T09:15:00.000Z| Jane Smith  | Office – Floor 2    | Working on audit
88x9y0z1-a2b3-4c5d-6e7f-8g9h0i1j2k | 2026-04-06T14:30:00.000Z| John Miller | Home                | Lunch meeting
```

---

### Refresh Records

- Click **↻ Refresh** to reload the latest check-ins (in case you have the page open while employees are checking in)

---

### Log Out

- Click **Log out** to exit
- Your password is cleared (next time you open admin.html, you'll need to enter the password again)

---

<a name="troubleshooting"></a>

## 🆘 Troubleshooting

### Employee can't access the check-in page
**Problem:** Link doesn't work or page won't load  
**Solution:**
- Check that the URL is typed correctly
- Make sure you're on the internet
- Try a different browser (Chrome, Firefox, Safari, Edge)
- If still broken, the website might be down—contact IT admin

---

### "Configuration error: Please update config.js"
**Problem:** This message appears on the check-in page  
**Solution:**
- The `config.js` file wasn't filled in correctly
- Check that:
  - `APPS_SCRIPT_URL` has the full Web App URL (starts with `https://script.google.com`)
  - `ADMIN_PASSWORD` matches the password in `apps-script.gs`
- Save the file and refresh the browser

---

### Check-in button doesn't work
**Problem:** Click "Check In" but nothing happens  
**Solution:**
- Make sure **both Name and Location are filled in** (Notes is optional)
- Check your internet connection
- Try refreshing the page (F5 or Cmd+R)
- Try a different browser

---

### "Could not load records. Check your Apps Script URL"
**Problem:** Admin dashboard shows this error  
**Solution:**
- The Web App URL in `config.js` is wrong
- Double-check it against the URL from Step 3 of Setup
- Make sure you deployed the Apps Script (didn't just save it)
- Try refreshing the page
- If still broken, try re-deploying the Apps Script

---

### "Incorrect password"
**Problem:** Admin password doesn't work  
**Solution:**
- Make sure you're typing it exactly as you set it in Step 2 (UPPERCASE/lowercase matters)
- Check that the same password is in **both** places:
  - `apps-script.gs` file (ADMIN_PASSWORD)
  - `config.js` file (ADMIN_PASSWORD)
- If you forgot the password, you'll need to:
  1. Update it in `apps-script.gs`
  2. Save and re-deploy the Apps Script (Deploy → New deployment)
  3. Update `config.js` with the new password

---

### CSV won't download
**Problem:** Click "Export CSV" and nothing happens  
**Solution:**
- Make sure there are records to export (table shouldn't be empty)
- Check that pop-ups aren't blocked in your browser settings
- Try a different browser
- Make sure you're logged into the admin dashboard

---

### Wrong date showing for check-in
**Problem:** Employee checked in on April 5, but it shows April 4  
**Solution:**
- This is a **timezone issue**. Timestamps are saved in UTC (world time), and your computer is in a different timezone.
- This is normal for distributed teams. The exact time is recorded correctly in the Google Sheet.
- If you need local times, you can edit the export in Excel to adjust for your timezone

---

<a name="faq"></a>

## ❓ FAQ

### **Q: Can I change the password?**
**A:** Yes. Edit the password in `apps-script.gs`, save it, and re-deploy (Deploy → New deployment). Then update `config.js` with the new password.

---

### **Q: What if someone forgets to check in?**
**A:** You can manually add a record to the Google Sheet:
1. Open your Google Sheet
2. Click in the last row under Name, Location, etc.
3. Type the details manually
4. Include the date and time in the Timestamp column (format: `2026-04-06T09:00:00Z`)

---

### **Q: Can employees see the admin dashboard?**
**A:** No. The admin page is password-protected. Only people with the password can access it.

---

### **Q: Is my data secure?**
**A:** Yes.
- Google Sheet is private—only you have access
- Admin dashboard is password-protected
- All data is stored in Google's secure data centers
- Check-ins are saved automatically; no data is lost if the website goes down

---

### **Q: Can I add more columns (like Department)?**
**A:** Yes, but you'll need to:
1. Edit the Google Sheet directly (add a new column)
2. Edit the Apps Script to save that data
3. Edit the website form to include the new field

If this is complicated, contact your IT admin or the developer who set this up.

---

### **Q: What if I need to delete a record?**
**A:** For audit purposes, it's better to keep all records. But if you must delete one:
1. Open the Google Sheet
2. Right-click the row
3. Click **Delete row**

For security, consider keeping a backup (File → Version history in Google Sheets).

---

### **Q: Can I backup my data?**
**A:** Absolutely. Google Sheets keeps version history automatically:
1. Open your Google Sheet
2. Click **File** → **Version history** → **See all versions**
3. You can restore any previous version if needed

To backup as a file:
1. Open your Google Sheet
2. Click **File** → **Download** → **CSV (.csv)** or **Excel (.xlsx)**

---

### **Q: How many employees can use this?**
**A:** Unlimited. Google Sheets can handle thousands of records.

---

### **Q: Does it work on phones?**
**A:** Yes! The form works great on phones, tablets, and computers. The website adjusts automatically to fit the screen size.

---

### **Q: What if the government auditor wants to verify the data?**
**A:** You can:
1. Show them the live Google Sheet (prove nothing has been deleted)
2. Export to CSV and give them the file
3. Export to Excel and show them the data in a familiar format

Google Sheets' version history also proves when each entry was created and modified—good for audits.

---

### **Q: Can I customize the colors or logo?**
**A:** The basic version doesn't have a custom logo. To customize:
- Colors: Edit `style.css` (find color codes like `#1e40af`)
- Logo: Edit `index.html` and `admin.html` (replace the 🏢 emoji with your logo)

If you're not comfortable with this, ask your IT admin.

---

## 📞 Support

If something breaks:
1. Check the **[Troubleshooting](#troubleshooting)** section above
2. Try refreshing the page (F5 or Cmd+R)
3. Try a different browser
4. Contact your IT admin or the person who set this up

---

**Last Updated:** April 2026  
**Version:** 1.0.0
