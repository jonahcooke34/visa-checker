# Quick Start Guide - Get Your Visa Checker Live in 10 Minutes

## Option A: Deploy to Vercel (Easiest - Recommended)

### Step 1: Prepare Your Project
1. Download the visa-checker folder to your computer
2. Open terminal/command prompt
3. Navigate to the folder: `cd path/to/visa-checker`

### Step 2: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- "Set up and deploy?" → Yes
- "Which scope?" → Your account
- "Link to existing project?" → No
- "Project name?" → visa-checker (or whatever you want)
- "In which directory?" → ./

**Done!** Your app is now live at a URL like: `visa-checker.vercel.app`

---

## Option B: Deploy to Railway (Also Free)

### Step 1: Push to GitHub
1. Create a new repo on GitHub
2. In your visa-checker folder:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy on Railway
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your visa-checker repo
5. Railway auto-detects Node.js and deploys

**Done!** Your app is live in 2-3 minutes.

---

## Option C: Test Locally First

### Step 1: Install Dependencies
```bash
cd visa-checker
npm install
```

### Step 2: Run the Server
```bash
npm start
```

### Step 3: Open Browser
Go to: `http://localhost:3000`

---

## After Deployment

### 1. Get Your Live URL
Your app will be at:
- Vercel: `your-project.vercel.app`
- Railway: `your-project.up.railway.app`

### 2. Add Affiliate Links (Start Making Money!)

**Sign up for iVisa:**
1. Go to https://www.ivisa.com/affiliate-program
2. Fill out application
3. Wait for approval (1-3 days)
4. Get your unique affiliate link

**Update the HTML:**
In `public/index.html`, find this line:
```html
<a href="#" class="btn-cta" target="_blank" rel="noopener">Apply for e-Visa →</a>
```

Replace with:
```html
<a href="YOUR_IVISA_AFFILIATE_LINK" class="btn-cta" target="_blank" rel="noopener">Apply for e-Visa →</a>
```

Redeploy:
```bash
vercel --prod
```

### 3. Share Your App

**Reddit (Best for initial traffic):**
- r/digitalnomad: "Built a free visa checker - feedback welcome"
- r/travel: Post in weekly discussion thread
- r/solotravel: Help answer visa questions, link your tool

**Twitter/X:**
"Just launched a free visa checker for 199 countries 🌍
Check your visa requirements instantly: [YOUR_URL]"

**Product Hunt:**
Launch in 2-4 weeks after collecting some feedback

### 4. Set Up Analytics (Track Your Growth)

**Google Analytics (Free):**
1. Create account at https://analytics.google.com
2. Create new property
3. Get tracking code
4. Add to `public/index.html` before closing `</head>` tag:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

---

## Week 1 Checklist

- [ ] App deployed and live
- [ ] Signed up for iVisa affiliate program
- [ ] Added affiliate links (when approved)
- [ ] Google Analytics installed
- [ ] Shared on 3 Reddit communities
- [ ] Posted on Twitter/LinkedIn
- [ ] Tested on mobile device

---

## Week 2-4 Checklist

- [ ] Write 5 blog posts targeting visa keywords
  - Example: "Do Americans Need a Visa for Japan?"
  - Example: "UK Passport: 150+ Visa-Free Countries"
- [ ] Submit to Product Hunt
- [ ] Join 5 Facebook travel groups and share
- [ ] Add travel insurance affiliate (SafetyWing)
- [ ] Reached 100 visitors

---

## Troubleshooting

**"Module not found" error:**
```bash
npm install
```

**Can't deploy to Vercel:**
- Make sure you're in the visa-checker folder
- Try: `vercel --debug`

**App loads but no countries show:**
- Check browser console (F12)
- Make sure `passport-index-tidy.csv` is in the folder

**Need help?**
- Check README.md
- Search for the error message
- Ask in r/webdev or r/node

---

## Success Metrics

**Week 1 Goal:**
- 50-100 visitors
- App works on mobile
- Shared in 3+ communities

**Month 1 Goal:**
- 500-1,000 visitors
- First affiliate signup
- 3-5 blog posts published

**Month 3 Goal:**
- 3,000-5,000 visitors
- $50-200 in affiliate revenue
- 10+ blog posts

**Month 6 Goal:**
- 10,000+ visitors
- $500+ monthly revenue
- Considering premium features

---

## Pro Tips

1. **SEO is King**: Write blog posts for specific country pairs
2. **Start Small**: Don't add too many features before validating
3. **Track Everything**: Use Google Analytics from day 1
4. **Be Patient**: Takes 3-6 months to see real traction
5. **Listen to Users**: Build what they actually want
6. **Mobile First**: 60%+ of users will be on mobile
7. **Fast Loads**: Speed = better SEO and conversions

---

## What to Do Right Now

1. Deploy the app (15 minutes)
2. Sign up for iVisa affiliate program (10 minutes)
3. Share on Reddit (5 minutes)
4. Write your first blog post (30 minutes)

Total time to get started: **1 hour**

You've got this! 🚀

Questions? Check the README.md or MONETIZATION.md for more details.
