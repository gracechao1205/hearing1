# Quick Start Guide (5 Minutes)

**For non-technical admins who just want to get this working fast.**

---

## ⚡ The 5-Step Setup

### 1️⃣ Create Google Sheet
Go to [sheets.google.com](https://sheets.google.com) → Click **+ Blank**  
Copy the ID from the URL (the long string after `/d/`)

### 2️⃣ Add the Code
- In Google Sheet → **Extensions** → **Apps Script**
- Copy the file `apps-script.gs` (from your project files)
- Paste it into Google Apps Script
- Find these lines at the top:
  ```javascript
  const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
  const ADMIN_PASSWORD = 'YOUR_ADMIN_PASSWORD_HERE';
  ```
- Replace the values with:
  - Your Spreadsheet ID (from Step 1)
  - A strong password (12+ characters, mix of uppercase/lowercase/numbers/symbols)
- Click **Save**

### 3️⃣ Deploy the Code
- Click **Deploy** → **New deployment**
- Click gear icon → Select **Web app**
- Set:
  - **Execute as:** Your email
  - **Who has access:** Anyone
- Click **Deploy**
- Copy the Web App URL shown (e.g., `https://script.google.com/macros/s/ABC123/exec`)

### 4️⃣ Update config.js
Open `config.js` in a text editor and fill in:
```javascript
APPS_SCRIPT_URL: 'paste-your-web-app-url-here',
ADMIN_PASSWORD: 'your-password-here'
```
Save the file.

### 5️⃣ Upload to GitHub Pages (Optional)
- Create GitHub account at [github.com](https://github.com)
- Create new repository called `hearing1`
- Upload all files (drag & drop into GitHub)
- Go to **Settings** → **Pages** → Select `main` branch → **Save**
- Wait 30 seconds → Your site URL appears

---

## 🚀 You're Done!

**Employee link:** `https://yourusername.github.io/hearing1/`  
**Admin link:** `https://yourusername.github.io/hearing1/admin.html`

Share the employee link with your team. That's it! 🎉

---

## 🆘 Common Issues

| Problem | Solution |
|---------|----------|
| Can't find Spreadsheet ID | Look in the URL: `docs.google.com/spreadsheets/d/**THIS_PART**/` |
| "Configuration error" appears | Check that `config.js` has your Web App URL |
| Admin password doesn't work | Make sure it's the SAME in `apps-script.gs` AND `config.js` |
| Can't deploy Apps Script | Make sure you saved the file first (disk icon) |
| Can't upload to GitHub | Make sure repository is **Public** |

---

## 📚 Need More Help?

See the full **README.md** for:
- Detailed step-by-step instructions with screenshots
- Employee instructions
- Admin dashboard features
- Complete troubleshooting guide
- FAQ

---

**Questions? Got stuck?** Check README.md → Troubleshooting section.
