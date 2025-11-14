# 🎓 University Landing Pages - Assignment Project

> ⚠️ **IMPORTANT: Pipedream Setup Required!**  
> Forms will work in demo mode, but to receive real submissions, you must configure Pipedream (takes 3 minutes).

## 🚀 Quick Start (5 Minutes)

### Step 1: Setup Pipedream (3 min) - **REQUIRED FOR REAL SUBMISSIONS**

1. Go to [pipedream.com](https://pipedream.com) → Sign up free (no credit card)
2. Click "**New Workflow**"
3. Add trigger: Search "**HTTP**" → Select "**HTTP / Webhook**"
4. Choose method: **POST**
5. **Copy the endpoint URL** (looks like: `https://eo123abc.m.pipedream.net`)
6. Add action: Search "**Email**" (or Google Sheets/Slack)
7. Configure where to send the leads
8. Click **Deploy** (top right)

### Step 2: Configure Project (1 min) - **REQUIRED**

1. Open `script.js` in your editor
2. **Line 2**: Replace this:
   ```javascript
   const PIPEDREAM_ENDPOINT = 'YOUR_PIPEDREAM_ENDPOINT_URL';
   ```
   With your actual Pipedream URL:
   ```javascript
   const PIPEDREAM_ENDPOINT = 'https://eo123abc.m.pipedream.net';
   ```
3. **Save the file**

### Step 3: Run Locally (1 min)

```bash
python -m http.server 8000
```
Open http://localhost:8000

**Note**: Forms will show demo mode messages until you add your Pipedream URL in Step 2.

---

## 📋 What Happens Without Pipedream?

✅ **Still works!** - Forms validate and show success messages  
❌ **But...** - No actual data is sent or stored  
✅ **Solution** - Follow Step 1 & 2 above (takes 3 minutes)

---

## 📁 Project Structure

```
assignment/
├── index.html              # Home page with links to both universities
├── university1.html        # MIT University Landing Page (Tailwind CSS)
├── university2.html        # Stanford University Landing Page (Tailwind CSS)
├── script.js               # JavaScript (form handling, Pipedream integration)
├── api/
│   ├── simple.json         # Simple API endpoint
│   ├── nested.json         # Nested API endpoint
│   └── universities.json   # Full university data API
└── README.md               # This file
```

## ✨ Features

### Landing Pages
- ✅ Two complete university pages (MIT & Stanford) built with **Tailwind CSS**
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Sections: Hero, Overview, Courses, Placements, Facilities, Lead Form
- ✅ Multiple CTAs: Check Fees, Download Brochure, Apply Now
- ✅ Course fee modals with detailed information

### Lead Form
- ✅ **7 Fields**: Full Name, Email, Phone (10-digit), State, Course, Intake Year, Consent
- ✅ Real-time validation (phone numbers, email format)
- ✅ Submits to Pipedream without page refresh
- ✅ Success/error messages
- ✅ Stores: University name, timestamp automatically

### API Endpoints
- ✅ `/api/simple.json` - Basic university stats
- ✅ `/api/nested.json` - Complex nested data (admissions, placements)
- ✅ `/api/universities.json` - Complete university information

## 🎨 Technology Stack

- **Frontend**: HTML5, Tailwind CSS (CDN), Vanilla JavaScript
- **API Integration**: Pipedream (serverless workflows)
- **Deployment**: Works on Netlify, Vercel, GitHub Pages, any static host
- **No Build Step**: Pure static files, no dependencies to install

## 🔧 Pipedream Setup (Detailed)

### Step 1: Create Workflow
1. Sign up at [pipedream.com](https://pipedream.com)
2. Click "New Workflow"
3. Add trigger: Search for "HTTP / Webhook"
4. Select method: **POST**
5. Copy the endpoint URL

### Step 2: Add Actions

**Option A: Email Notification**
- Add step → Search "Email"
- To: your email
- Subject: `New Lead from {{event.body.university}}`
- Body:
```
Name: {{event.body.fullName}}
Email: {{event.body.email}}
Phone: {{event.body.phone}}
Course: {{event.body.course}}
University: {{event.body.university}}
```

**Option B: Google Sheets**
- Add step → Search "Google Sheets"
- Connect your Google account
- Select spreadsheet
- Map fields: `{{event.body.fullName}}`, `{{event.body.email}}`, etc.

**Option C: Slack**
- Add step → Search "Slack"
- Connect workspace
- Select channel
- Message: `New lead: {{event.body.fullName}} - {{event.body.course}}`

### Step 3: Deploy
- Click **Deploy** button (top right)
- Your workflow is live!

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `assignment` folder
3. Done! You get a URL with SSL

### Option 2: Vercel
```bash
npm i -g vercel
vercel --prod
```

### Option 3: GitHub Pages
1. Push to GitHub repository
2. Settings → Pages → Deploy from main branch
3. Your site will be at `username.github.io/repo-name`

### Option 4: Render
1. Go to [render.com](https://render.com)
2. New Static Site
3. Connect your GitHub repo
4. Deploy

## 📝 Form Data Structure

When a user submits the form, this data is sent to Pipedream:

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "state": "Maharashtra",
  "course": "B.Tech Computer Science",
  "intakeYear": "2025",
  "consent": "on",
  "university": "MIT University",
  "timestamp": "2025-11-12T15:30:45.123Z"
}
```

## ✅ Testing Checklist

- [ ] Homepage loads with links to both universities
- [ ] MIT University page loads and is responsive
- [ ] Stanford University page loads and is responsive
- [ ] "Check Fees" button opens modal with course fees
- [ ] "Download Brochure" button triggers download
- [ ] "Apply Now" scrolls to form
- [ ] Form validates phone (10 digits only)
- [ ] Form validates email format
- [ ] Form submits successfully
- [ ] Pipedream receives the data
- [ ] Success message appears after submission
- [ ] All 3 API endpoints return JSON data
- [ ] Mobile menu works on small screens
- [ ] All sections are responsive

## 🔍 Troubleshooting

**Form not submitting?**
- Check `script.js` line 2 - is the Pipedream URL correct?
- Check browser console (F12) for errors
- Verify Pipedream workflow is deployed

---

## 🚀 Deployment Guide

### Option 1: GitHub Pages (Recommended - FREE with SSL)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from branch `main` 
   - Folder: `/ (root)`
   - Click Save

3. **Your site will be live at:**
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO/
   ```
   ✅ **Free SSL automatically enabled!**

### Option 2: Netlify (Easy Drag & Drop - FREE with SSL)

1. **Go to** [netlify.com](https://netlify.com) and sign up (free)
2. **Drag your entire project folder** to the deployment area
3. **Site is live instantly** with custom domain
4. **Auto SSL enabled** - https://your-site-name.netlify.app

**OR via Git:**
```bash
# Connect your GitHub repo in Netlify dashboard
# It will auto-deploy on every push
```

### Option 3: Vercel (Instant Deploy - FREE with SSL)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd your-project-folder
   vercel
   ```

3. **Follow prompts** - Done! Live with SSL in seconds
   ```
   https://your-project.vercel.app
   ```

**OR via Dashboard:**
- Go to [vercel.com](https://vercel.com)
- Import GitHub repository
- Click Deploy

### Option 4: Render (Static Site - FREE)

1. Go to [render.com](https://render.com) and sign up
2. Click "New +" → "Static Site"
3. Connect GitHub repository
4. Build command: Leave empty (static HTML)
5. Publish directory: `.` (root)
6. Click "Create Static Site"

✅ **All options provide FREE SSL automatically!**

---

## 📦 What to Submit

1. **Live URL** (from any hosting above)
2. **Google Drive Link** containing:
   ```
   📁 Your Folder/
   ├── index.html
   ├── university1.html
   ├── university2.html
   ├── thank-you.html
   ├── script.js
   ├── README.md
   ├── api/
   │   ├── simple.json
   │   ├── nested.json
   │   └── universities.json
   └── (all other files)
   ```

### Creating Drive Link:
1. Upload entire project folder to Google Drive
2. Right-click folder → Share → Anyone with link can view
3. Copy link and submit

---

## 🧪 Testing Before Submission

### Test Checklist:
- [ ] Both university pages load correctly
- [ ] Forms validate all fields
- [ ] Phone accepts only 10 digits
- [ ] Email format is validated
- [ ] Forms submit without page refresh
- [ ] Thank you page shows after submission
- [ ] All 3 APIs return JSON data
- [ ] Responsive on mobile (use Chrome DevTools)
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Pipedream receives form data
- [ ] SSL (https://) is working on live site

### Test on Multiple Devices:
```
Chrome DevTools → Toggle Device Toolbar (Ctrl+Shift+M)
Test: iPhone SE, iPad, Desktop
```

---

## 📚 Project Structure

```
📂 Assignment/
├── 📄 index.html          # Main landing page with links to both universities
├── 📄 university1.html    # LPU Engineering Landing Page
├── 📄 university2.html    # Amity University Landing Page
├── 📄 thank-you.html      # Form submission success page
├── 📄 script.js           # JavaScript for forms & modals
├── 📄 README.md           # Project documentation
└── 📁 api/
    ├── 📄 simple.json     # Simple API endpoint
    ├── 📄 nested.json     # Nested JSON API
    └── 📄 universities.json # Complete universities data
```

---

## 🎓 Assignment Requirement Checklist

### Landing Pages ✅
- [x] Two separate university pages (LPU & Amity)
- [x] University information (Overview, Courses, Fees, Placements, Facilities)
- [x] Multiple CTAs per page
- [x] Professional design with gradients and animations

### Lead Forms ✅
- [x] Full Name field
- [x] Email field with validation
- [x] Phone field (10-digit India validation)
- [x] State dropdown
- [x] Course dropdown
- [x] Intake Year selector
- [x] Consent checkbox (required)
- [x] Submit without page refresh
- [x] Success/error messages

### Pipedream Integration ✅
- [x] Form data sent to Pipedream endpoint
- [x] Configured with no-cors mode
- [x] Real-time submission tracking
- [x] Easy setup guide included

### APIs ✅
- [x] Simple JSON endpoint (`/api/simple.json`)
- [x] Nested JSON endpoint (`/api/nested.json`)
- [x] Universities data API (`/api/universities.json`)
- [x] All return valid JSON format

### Responsive Design ✅
- [x] Mobile responsive (< 768px)
- [x] Tablet responsive (768px - 1024px)
- [x] Desktop responsive (> 1024px)
- [x] Touch-friendly buttons and forms
- [x] Hamburger menu for mobile

### Deployment ✅
- [x] Free hosting compatible
- [x] SSL ready (https)
- [x] No backend required
- [x] Static file hosting

---

## 🔧 Troubleshooting

**Pipedream not receiving data?**
- Go to Pipedream → Your workflow → Events tab
- You should see incoming requests
- If not, check the endpoint URL

**CORS errors?**
- Add HTTP Response step in Pipedream
- Add headers:
```json
{
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST"
}
```

**Phone validation issues?**
- Must be exactly 10 digits
- No spaces, dashes, or country code
- Only numbers 0-9

## 📊 API Endpoint Examples

### Simple API
```
GET /api/simple.json
```
Response:
```json
{
  "status": "success",
  "totalUniversities": 2,
  "totalCourses": 12,
  "apiVersion": "1.0"
}
```

### Nested API
```
GET /api/nested.json
```
Returns complex data about admissions, placements, faculty, etc.

### Universities API
```
GET /api/universities.json
```
Returns complete information for both universities with courses, fees, placements.

## 🎯 Assignment Requirements Met

- ✅ Two separate university landing pages
- ✅ Lead form with 7+ fields including consent
- ✅ Phone validation (10 digits for India)
- ✅ Email validation
- ✅ Pipedream API integration for form submission
- ✅ Three API endpoints (simple, nested, universities)
- ✅ Responsive design (mobile + desktop)
- ✅ Multiple CTAs on each page
- ✅ University information sections
- ✅ Free hosting compatible with SSL
- ✅ No page refresh on form submit

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2 column grid)
- **Desktop**: > 1024px (3 column grid, full features)

All layouts automatically adjust thanks to **Tailwind CSS**.

## 🆘 Support

**Pipedream Help**: [pipedream.com/docs](https://pipedream.com/docs)  
**Tailwind CSS Docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)

## 📄 License

This is an assignment project. Free to use for educational purposes.

---

**Made with ❤️ using Tailwind CSS + Vanilla JavaScript + Pipedream**
