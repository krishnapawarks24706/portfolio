# ✅ Vercel Deployment Checklist

Print this and check off each step as you complete it.

## 🔐 BEFORE YOU START (CRITICAL!)

- [ ] **Regenerate Gemini API Key**

  - Visit: https://aistudio.google.com/app/apikey
  - Create new key
  - Save securely

- [ ] **Regenerate Gmail App Password**

  - Visit: https://myaccount.google.com/apppasswords
  - Generate new password
  - Save securely

- [ ] **Create New Admin Password**

  - Choose strong password
  - Save securely

- [ ] **Test Build Locally**
  ```bash
  npm install
  npm run build
  npm run preview
  ```
  - Visit http://localhost:4173
  - Verify everything works

## 📦 DEPLOYMENT STEPS

### Step 1: Install Vercel CLI

- [ ] Run: `npm install -g vercel`
- [ ] Verify: `vercel --version`

### Step 2: Login to Vercel

- [ ] Run: `vercel login`
- [ ] Choose login method (GitHub recommended)
- [ ] Complete authentication

### Step 3: Initial Deploy

- [ ] Run: `vercel` from project root
- [ ] Answer setup questions:
  - [ ] Set up and deploy? → **Yes**
  - [ ] Which scope? → **Your account**
  - [ ] Link to existing project? → **No**
  - [ ] Project name? → **my-portfolio** (or your choice)
  - [ ] Directory? → **.** (current)
  - [ ] Override settings? → **No**
- [ ] Copy preview URL
- [ ] Test preview URL

### Step 4: Add Environment Variables

- [ ] Go to: https://vercel.com/dashboard
- [ ] Select your project
- [ ] Go to: **Settings** → **Environment Variables**

Add each variable (select Production, Preview, Development):

- [ ] `GEMINI_API_KEY` = your_new_key
- [ ] `API_KEY` = your_new_key (same as above)
- [ ] `ADMIN_EMAIL` = your@email.com
- [ ] `ADMIN_PASSWORD` = your_password
- [ ] `EMAIL_HOST` = smtp.gmail.com
- [ ] `EMAIL_PORT` = 587
- [ ] `EMAIL_USER` = your@gmail.com
- [ ] `EMAIL_PASS` = your_app_password
- [ ] `NODE_ENV` = production
- [ ] `ALLOWED_ORIGINS` = https://your-project.vercel.app

**Tip:** Use `ENV_VARIABLES_TEMPLATE.txt` as reference

### Step 5: Deploy to Production

- [ ] Run: `vercel --prod`
- [ ] Wait for deployment to complete
- [ ] Copy production URL
- [ ] Save production URL

### Step 6: Update ALLOWED_ORIGINS

- [ ] Go to Vercel Dashboard
- [ ] Settings → Environment Variables
- [ ] Edit `ALLOWED_ORIGINS`
- [ ] Add your production URL
- [ ] Save changes
- [ ] Run: `vercel --prod --force` to redeploy

## 🧪 TESTING

Test on your live site:

### Basic Functionality

- [ ] Homepage loads correctly
- [ ] Profile images visible (Hero section)
- [ ] Profile images visible (About section)
- [ ] Navigation menu works
- [ ] Smooth scrolling works
- [ ] Dark/light theme toggle works

### Features

- [ ] Contact form submits
- [ ] Email received (check your inbox)
- [ ] Auto-reply received (check sender's inbox)
- [ ] Chatbot opens
- [ ] Chatbot responds to questions
- [ ] Admin panel accessible (/#/admin)
- [ ] Admin login works
- [ ] Resume page loads (/#/resume)

### Mobile Testing

- [ ] Test on mobile phone
- [ ] Test on tablet
- [ ] Responsive design works
- [ ] Touch interactions work

### Performance

- [ ] Page loads in < 3 seconds
- [ ] Images load properly
- [ ] No console errors (F12 → Console)
- [ ] No 404 errors

## 🔄 OPTIONAL: Auto-Deploy Setup

- [ ] Push code to GitHub
  ```bash
  git add .
  git commit -m "Production deployment"
  git push origin main
  ```
- [ ] Go to Vercel Dashboard
- [ ] Settings → Git
- [ ] Click "Connect Git Repository"
- [ ] Select your GitHub repo
- [ ] Click "Connect"
- [ ] Test: Push a change and verify auto-deploy

## 🌐 OPTIONAL: Custom Domain

- [ ] Go to: Settings → Domains
- [ ] Click "Add Domain"
- [ ] Enter your domain
- [ ] Follow DNS configuration steps
- [ ] Wait for DNS propagation (up to 48 hours)
- [ ] Update `ALLOWED_ORIGINS` with custom domain
- [ ] Redeploy

## 📊 POST-DEPLOYMENT

### Monitoring

- [ ] Check Analytics tab in Vercel
- [ ] Set up error tracking (optional)
- [ ] Monitor deployment logs
- [ ] Check email delivery

### Documentation

- [ ] Update README.md with live URL
- [ ] Update portfolio links
- [ ] Add to LinkedIn profile
- [ ] Add to resume
- [ ] Share on social media

### Security

- [ ] Verify HTTPS is enabled
- [ ] Test rate limiting (try 6 form submissions)
- [ ] Verify CORS protection
- [ ] Check no secrets in browser console

## 🎉 SUCCESS CRITERIA

Your deployment is successful when:

- [ ] ✅ Production URL is live
- [ ] ✅ All pages load without errors
- [ ] ✅ Contact form sends emails
- [ ] ✅ Chatbot responds
- [ ] ✅ Images display correctly
- [ ] ✅ Mobile responsive
- [ ] ✅ No console errors
- [ ] ✅ Performance is good (Lighthouse 90+)

## 📞 NEED HELP?

If you encounter issues:

1. **Check logs:** `vercel logs`
2. **Read full guide:** `VERCEL_DEPLOYMENT_GUIDE.md`
3. **Troubleshooting:** See troubleshooting section in guide
4. **Vercel Support:** https://vercel.com/support

## 🎊 CONGRATULATIONS!

Once all boxes are checked, your portfolio is live! 🚀

**Share your success:**

- [ ] Tweet your portfolio URL
- [ ] Post on LinkedIn
- [ ] Share with friends
- [ ] Add to job applications

---

**Deployment Date:** ******\_\_\_******  
**Production URL:** ******\_\_\_******  
**Custom Domain:** ******\_\_\_******

**Time Taken:** **\_** minutes  
**Issues Encountered:** **********\_**********  
**Notes:** **********\_**********
