# 📁 Project Files Guide

Everything you need for your Employee Daily Check-In system is here. This guide explains what each file does.

---

## 📖 Documentation (Start Here!)

### **README.md** ⭐ Main Guide
The complete, beginner-friendly guide for:
- Company admins setting up the system
- Employees learning how to check in
- Admins viewing and exporting records
- Troubleshooting common problems
- FAQ section

**Read this first if you need detailed instructions.**

---

### **QUICKSTART.md** ⚡ 5-Minute Setup
A condensed version with just the essentials. Perfect for experienced admins.

**Use this if you want step-by-step without all the details.**

---

### **SETUP_CHECKLIST.txt** ✅ Printable Checklist
A checkbox list you can print and follow line-by-line. Great for staying organized.

**Print this and check off each step as you complete it.**

---

### **TEST.md** 🧪 Testing Guide
Instructions for testing every feature:
- Form validation
- Check-in submission
- Admin authentication
- Filtering and sorting
- CSV export
- Known limitations

**Use this AFTER setup is complete to verify everything works.**

---

## 🌐 Employee-Facing Files

### **index.html**
The check-in form that employees see. Contains:
- Full name input
- Work location input
- Optional notes
- Submit button
- Success/error messages

**Employees visit this page every day.**

---

### **checkin.js**
The code that makes the check-in form work:
- Form validation (requires name & location)
- Sends data to Google Apps Script
- Shows success message (auto-hides after 3 seconds)
- Remembers employee name for convenience
- Config validation on page load

**This runs in the browser when employees check in.**

---

## 🔐 Admin-Facing Files

### **admin.html**
The admin dashboard that admins see after logging in:
- Password gate (locked until admin enters password)
- Table of all check-in records
- Filtering tools (by name, date range)
- Statistics bar (total, today, showing)
- Refresh & logout buttons
- CSV export button

**Admins visit this page to view and export records.**

---

### **admin.js**
The code that powers the admin dashboard:
- Password authentication
- Loads records from Google Sheet
- Displays records in sortable table
- Name filtering (instant search)
- Date range filtering (from/to)
- Stats calculation
- CSV export with proper formatting
- HTML escaping (security against XSS)

**This runs in the browser when admins view records.**

---

## 🎨 Styling

### **style.css**
The visual design of the entire website:
- Colors, fonts, spacing
- Button styles
- Form input styles
- Table styling
- Alert/message styling
- Mobile responsiveness
- Dark/light theme (professional blue)

**This makes the website look clean and professional.**

---

## 🔧 Backend & Configuration

### **apps-script.gs**
The Google Apps Script backend that stores data:
- Handles check-in form submissions (POST requests)
- Saves data to Google Sheet
- Retrieves records for admin dashboard (GET requests)
- Requires admin password for data access
- Auto-creates Google Sheet if it doesn't exist
- Formats header row (bold, blue background)

**You paste this into Google Apps Script console to make it work.**

---

### **config.js**
Configuration file YOU fill in with:
- `APPS_SCRIPT_URL`: The Web App URL from Google Apps Script
- `ADMIN_PASSWORD`: The password for the admin dashboard

**This is the ONLY file employees/admins should never need to edit.**

---

## 🚀 How Everything Works Together

```
┌─────────────────────────────────────────────────────────────┐
│                    EMPLOYEE WORKFLOW                         │
└─────────────────────────────────────────────────────────────┘

Employee opens index.html
         ↓
Sees form (index.html + style.css)
         ↓
Fills name, location, notes
         ↓
Clicks "Check In"
         ↓
checkin.js validates data
         ↓
checkin.js sends data to Google Apps Script
         ↓
apps-script.gs receives POST request
         ↓
apps-script.gs saves to Google Sheet
         ↓
Employee sees "✓ Check-in recorded!"


┌─────────────────────────────────────────────────────────────┐
│                    ADMIN WORKFLOW                            │
└─────────────────────────────────────────────────────────────┘

Admin opens admin.html
         ↓
Sees password gate (admin.html + style.css)
         ↓
admin.js checks password against config.js
         ↓
Password correct → loads records
         ↓
admin.js fetches data from Google Apps Script
         ↓
apps-script.gs returns all records from Google Sheet
         ↓
admin.js displays records in table
         ↓
Admin can:
  - Filter by name
  - Filter by date range
  - Click "Export CSV"
  - See stats (total, today, shown)
```

---

## 📋 File Purpose Summary

| File | Purpose | Who Uses It |
|------|---------|-----------|
| README.md | Full guide with examples | Admins & employees |
| QUICKSTART.md | Fast setup guide | Admins in a hurry |
| SETUP_CHECKLIST.txt | Printable checklist | Admins (print & follow) |
| TEST.md | Testing instructions | Admins (after setup) |
| index.html | Employee check-in form | Employees |
| admin.html | Admin dashboard | Admins |
| checkin.js | Form logic | Browser (employees) |
| admin.js | Dashboard logic | Browser (admins) |
| style.css | Visual design | Browser (everyone) |
| apps-script.gs | Backend/storage | Google Apps Script |
| config.js | Your settings | Browser (on load) |

---

## 🔄 Setup Steps (Quick Reference)

1. **Create Google Sheet** → get Spreadsheet ID
2. **Copy apps-script.gs** → paste into Google Apps Script console
3. **Fill in Spreadsheet ID + password** → in apps-script.gs
4. **Deploy as Web App** → get Web App URL
5. **Update config.js** → with Web App URL + password
6. **Upload to GitHub Pages** (optional) → get live website link
7. **Share employee link** → with your team

---

## 🎯 Key Concepts

### **No Technical Skills Needed for Employees**
- Just a form to fill out
- One button to click
- Success/error messages are clear

### **Minimal Setup for Admins**
- Just copy/paste code
- Fill in 2 values (Spreadsheet ID, password)
- Click Deploy

### **No Ongoing Maintenance**
- Records save automatically
- No server to manage
- Google Sheet is your backup

### **Audit-Ready**
- Every check-in timestamped
- Complete audit trail in Google Sheet
- CSV export for compliance reports
- Version history (Google Sheets keeps all changes)

---

## 🆘 Quick Troubleshooting

**Can't find where to start?**
→ Read README.md

**Need it done fast?**
→ Use QUICKSTART.md + SETUP_CHECKLIST.txt

**Something not working?**
→ Check README.md → Troubleshooting section

**Want to verify everything works?**
→ Follow TEST.md after setup

---

## 📞 File Locations

All files are in one folder (hearing1/):
```
hearing1/
├── README.md              ← Read this first
├── QUICKSTART.md          ← Fast setup
├── SETUP_CHECKLIST.txt    ← Print this
├── TEST.md                ← Test guide
├── INDEX.md               ← You are here
├── index.html             ← Employee form
├── admin.html             ← Admin dashboard
├── config.js              ← Your settings
├── style.css              ← Design
├── checkin.js             ← Employee form logic
├── admin.js               ← Admin dashboard logic
└── apps-script.gs         ← Backend code
```

---

## ✅ Ready to Get Started?

### **If you're new:** Start with [README.md](README.md)
### **If you're experienced:** Use [QUICKSTART.md](QUICKSTART.md)
### **If you like checklists:** Print [SETUP_CHECKLIST.txt](SETUP_CHECKLIST.txt)
### **If you want to verify:** Follow [TEST.md](TEST.md)

---

**Version:** 1.0.0  
**Last Updated:** April 2026  
**Status:** Ready for production
