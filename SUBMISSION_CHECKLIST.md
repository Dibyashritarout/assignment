# 📋 Assignment Submission Checklist

## ✅ Before You Submit

### 1. Configure Pipedream (REQUIRED)
- [ ] Created Pipedream account at [pipedream.com](https://pipedream.com)
- [ ] Created HTTP/POST workflow
- [ ] Copied Pipedream endpoint URL
- [ ] Updated `script.js` line 2 with your Pipedream URL
- [ ] Tested form submission and verified data in Pipedream Events tab

### 2. Test All Functionality
#### Landing Pages
- [ ] `index.html` loads and shows both university cards
- [ ] `university1.html` (LPU Engineering) loads correctly
- [ ] `university2.html` (Amity University) loads correctly
- [ ] All navigation links work
- [ ] Mobile menu works on small screens

#### Forms
- [ ] Full Name field accepts text
- [ ] Email field validates email format
- [ ] Phone field accepts exactly 10 digits (no more, no less)
- [ ] State dropdown has options
- [ ] Course dropdown has options
- [ ] Intake Year dropdown has options
- [ ] Consent checkbox is required
- [ ] Form shows "Submitting..." when clicked
- [ ] Form redirects to `thank-you.html` after submission
- [ ] Thank you page displays submitted data correctly

#### APIs
- [ ] `api/simple.json` returns valid JSON
- [ ] `api/nested.json` returns valid JSON
- [ ] `api/universities.json` returns valid JSON
- [ ] All APIs accessible via direct URL

#### Responsive Design
- [ ] Mobile view (< 768px): Single column, hamburger menu visible
- [ ] Tablet view (768-1024px): 2 columns for cards
- [ ] Desktop view (> 1024px): 3+ columns, full navigation
- [ ] All buttons are touch-friendly
- [ ] Text is readable on all screen sizes
- [ ] Images don't overflow on mobile

### 3. Deploy to Hosting

#### Choose ONE option (all FREE with SSL):

**Option A: GitHub Pages** ✨ Recommended
- [ ] Code pushed to GitHub repository
- [ ] GitHub Pages enabled in repository settings
- [ ] Live URL works: `https://USERNAME.github.io/REPO-NAME/`
- [ ] SSL (https) is working

**Option B: Netlify**
- [ ] Project deployed to Netlify
- [ ] Live URL works: `https://your-site.netlify.app`
- [ ] SSL (https) is working

**Option C: Vercel**
- [ ] Project deployed to Vercel
- [ ] Live URL works: `https://your-project.vercel.app`
- [ ] SSL (https) is working

**Option D: Render**
- [ ] Static site deployed to Render
- [ ] Live URL works
- [ ] SSL (https) is working

### 4. Create Google Drive Backup
- [ ] All project files uploaded to a single folder
- [ ] Folder includes:
  - [ ] `index.html`
  - [ ] `university1.html`
  - [ ] `university2.html`
  - [ ] `thank-you.html`
  - [ ] `script.js`
  - [ ] `README.md`
  - [ ] `api/` folder with all 3 JSON files
  - [ ] Any other files (images, etc.)
- [ ] Folder sharing set to "Anyone with the link can view"
- [ ] Drive link copied and ready to submit

### 5. Final Testing on Live Site
- [ ] Visit your live URL
- [ ] Test form submission (submit with real data)
- [ ] Check Pipedream to see if data arrived
- [ ] Test on mobile device (or Chrome DevTools)
- [ ] Verify https:// (SSL) is working
- [ ] Check all 3 API endpoints return JSON

## 📤 What to Submit

### Submit TWO things:

1. **Live Website URL**
   ```
   Example: https://yourname.github.io/assignment/
   OR: https://university-landing.netlify.app
   ```

2. **Google Drive Folder Link**
   ```
   Example: https://drive.google.com/drive/folders/ABC123...
   ```

## 🎯 Assignment Requirements Coverage

### ✅ Must Have (All Implemented!)
- [x] Two separate university landing pages
- [x] University information sections (Overview, Courses, Fees, Placements, Facilities)
- [x] 3 CTAs per page (Check Fees, Download Brochure, Apply Now)
- [x] Lead form with 7 fields:
  - Full Name
  - Email (validated)
  - Phone (10-digit validation)
  - State (dropdown)
  - Course Interested (dropdown)
  - Intake Year (dropdown)
  - Consent Checkbox
- [x] Form integrated with Pipedream API
- [x] No page refresh on submit
- [x] Success message after submission
- [x] 3 working APIs:
  - Simple JSON (`/api/simple.json`)
  - Nested JSON (`/api/nested.json`)
  - Universities data (`/api/universities.json`)
- [x] Mobile responsive design
- [x] Desktop responsive design
- [x] FREE hosting with SSL

### 🌟 Bonus Features Included
- Modal popup for fee details
- Animated hero sections
- Sticky navigation header
- Smooth scrolling
- Form validation
- Redirect to thank you page
- Data display on thank you page
- Professional gradient designs
- Touch-friendly mobile menu

## ⚡ Quick Test Commands

### Test locally:
```bash
# Start local server
python -m http.server 8000

# Visit: http://localhost:8000
```

### Test APIs:
```bash
# Open these URLs in browser:
http://localhost:8000/api/simple.json
http://localhost:8000/api/nested.json
http://localhost:8000/api/universities.json
```

### Test Responsive:
```
1. Open site in Chrome
2. Press F12 (Dev Tools)
3. Press Ctrl+Shift+M (Toggle Device Toolbar)
4. Test: iPhone SE, iPad, Desktop
```

## 🆘 Common Issues & Fixes

### Issue: Form not submitting
**Fix:** Check Pipedream URL in `script.js` line 2

### Issue: Phone validation error
**Fix:** Enter exactly 10 digits (no spaces, no dashes)

### Issue: APIs not working
**Fix:** Make sure you're testing on a server (not opening file:// directly)

### Issue: Responsive not working
**Fix:** Ensure viewport meta tag is in HTML head (already added)

### Issue: SSL not working on live site
**Fix:** All recommended hosts (GitHub Pages, Netlify, Vercel, Render) auto-enable SSL - just wait 1-2 minutes after deployment

## 📞 Need Help?

1. **Pipedream Issues:** [pipedream.com/docs](https://pipedream.com/docs)
2. **GitHub Pages Guide:** [docs.github.com/pages](https://docs.github.com/en/pages)
3. **Tailwind CSS Docs:** [tailwindcss.com](https://tailwindcss.com)

---

## ✨ Final Checklist Summary

Before submitting, make sure:
- [ ] Pipedream is configured and receiving data
- [ ] All forms work without errors
- [ ] All 3 APIs return JSON
- [ ] Site is responsive on mobile, tablet, and desktop
- [ ] Site is deployed with https:// (SSL)
- [ ] Google Drive folder is shared publicly
- [ ] You have both URLs ready to submit

## 🎓 Submission Format

**Submit in this format:**

```
Assignment: University Landing Pages

Live URL: https://yourname.github.io/assignment/
Drive Link: https://drive.google.com/drive/folders/ABC123...

Deployed on: [GitHub Pages / Netlify / Vercel / Render]
Date: [Current Date]

Features Implemented:
✅ 2 University Landing Pages (LPU & Amity)
✅ Responsive Design (Mobile + Desktop)
✅ Lead Forms with Pipedream Integration
✅ 3 JSON APIs
✅ SSL Enabled
✅ All Assignment Requirements Met
```

---

**Good luck! 🚀**
