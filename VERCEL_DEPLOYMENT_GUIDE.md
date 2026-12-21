# 🚀 Vercel Deployment Guide

Complete step-by-step guide to deploy your portfolio on Vercel.

## 📋 Pre-Deployment Checklist

### 1. ⚠️ CRITICAL: Regenerate All Credentials

Your `.env.local` file was previously committed with exposed credentials. You MUST regenerate:

- [ ] **New Gemini API Key**

  - Go to: https://aistudio.google.com/app/apikey
  - Create new API key
  - Save it securely

- [ ] **New Gmail App Password**

  - Go to: https://myaccount.google.com/apppasswords
  - Generate new app password
  - Save it securely

- [ ] **New Admin Password**
  - Choose a strong password
  - Save it securely

### 2. Test Build Locally

```bash
# Clean install
npm install

# Test production build
npm run build

# Preview the build
npm run preview
```

Visit http://localhost:4173 and verify everything works.

## 🔧 Step-by-Step Deployment

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Choose your preferred login method (GitHub, GitLab, Bitbucket, or Email).

### Step 3: Initial Deployment (Development)

From your project root directory:

```bash
vercel
```

You'll be asked:

1. **Set up and deploy?** → Yes
2. **Which scope?** → Select your account
3. **Link to existing project?** → No
4. **Project name?** → `my-portfolio` (or your preferred name)
5. **Directory?** → `.` (current directory)
6. **Override settings?** → No

This creates a preview deployment. You'll get a URL like: `https://my-portfolio-xxx.vercel.app`

### Step 4: Configure Environment Variables

#### Option A: Via Vercel Dashboard (Recommended)

1. Go to https://vercel.com/dashboard
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add these variables for **Production**, **Preview**, and **Development**:

```
GEMINI_API_KEY=your_new_gemini_api_key_here
API_KEY=your_new_gemini_api_key_here
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your_secure_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your_16_character_app_password
NODE_ENV=production
ALLOWED_ORIGINS=https://your-domain.vercel.app,https://www.your-custom-domain.com
```

**Important:**

- Use your NEW regenerated credentials
- Add your actual Vercel domain to `ALLOWED_ORIGINS`
- Click "Add" after each variable

#### Option B: Via CLI

```bash
# Add environment variables
vercel env add GEMINI_API_KEY
# Paste your API key when prompted
# Select: Production, Preview, Development

vercel env add API_KEY
# Paste the same API key

vercel env add ADMIN_EMAIL
# Enter your email

vercel env add ADMIN_PASSWORD
# Enter your password

vercel env add EMAIL_HOST
# Enter: smtp.gmail.com

vercel env add EMAIL_PORT
# Enter: 587

vercel env add EMAIL_USER
# Enter your Gmail address

vercel env add EMAIL_PASS
# Enter your Gmail App Password

vercel env add NODE_ENV
# Enter: production

vercel env add ALLOWED_ORIGINS
# Enter: https://your-domain.vercel.app
```

### Step 5: Deploy to Production

```bash
vercel --prod
```

This deploys to production. You'll get your production URL.

### Step 6: Configure Custom Domain (Optional)

1. Go to **Project Settings** → **Domains**
2. Click **Add Domain**
3. Enter your domain (e.g., `yourdomain.com`)
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)

### Step 7: Update ALLOWED_ORIGINS

After deployment, update the `ALLOWED_ORIGINS` environment variable:

1. Go to **Settings** → **Environment Variables**
2. Edit `ALLOWED_ORIGINS`
3. Add your production domain:
   ```
   https://your-project.vercel.app,https://www.your-custom-domain.com
   ```
4. **Redeploy** for changes to take effect

### Step 8: Verify Deployment

Test these features on your live site:

- [ ] Homepage loads correctly
- [ ] Profile images visible (Hero & About sections)
- [ ] Navigation works
- [ ] Contact form sends emails
- [ ] Chatbot responds
- [ ] Dark/light theme toggle
- [ ] Admin panel login (/#/admin)
- [ ] Resume page (/#/resume)
- [ ] Mobile responsiveness

## 🔄 Continuous Deployment

### Connect to GitHub (Recommended)

1. Push your code to GitHub:

   ```bash
   git add .
   git commit -m "Production ready deployment"
   git push origin main
   ```

2. In Vercel Dashboard:
   - Go to **Project Settings** → **Git**
   - Click **Connect Git Repository**
   - Select your GitHub repository
   - Click **Connect**

Now every push to `main` branch automatically deploys to production!

### Deployment Branches

- **main/master** → Production
- **develop** → Preview
- **feature branches** → Preview deployments

## 🐛 Troubleshooting

### Issue: Build Fails

**Solution:**

```bash
# Check build logs in Vercel dashboard
# Common fixes:
vercel logs
```

Ensure:

- All dependencies in `package.json`
- Node.js version compatible (v16+)
- No TypeScript errors

### Issue: Environment Variables Not Working

**Solution:**

1. Verify variables are set for correct environment (Production/Preview/Development)
2. Redeploy after adding variables:
   ```bash
   vercel --prod --force
   ```

### Issue: API Routes Not Working

**Solution:**

1. Check `vercel.json` configuration
2. Verify server routes in `server/index.cjs`
3. Check CORS settings in environment variables

### Issue: Images Not Loading

**Solution:**

1. Ensure images are in `public/` folder
2. Use absolute paths: `/assets/image.jpg`
3. Check browser console for 404 errors

### Issue: Contact Form Not Sending Emails

**Solution:**

1. Verify Gmail App Password (not regular password)
2. Check `EMAIL_*` environment variables
3. Test SMTP connection
4. Check Vercel function logs

### Issue: "Too Many Requests" Error

**Solution:**

- Rate limiting is working correctly
- Wait 1 minute between contact form submissions
- This is a security feature

## 📊 Monitoring & Analytics

### View Deployment Logs

```bash
# View latest logs
vercel logs

# View specific deployment
vercel logs [deployment-url]
```

### Analytics Dashboard

1. Go to **Analytics** tab in Vercel dashboard
2. View:
   - Page views
   - Top pages
   - Visitor locations
   - Performance metrics

### Error Tracking (Optional)

Add Sentry for error tracking:

1. Sign up at https://sentry.io
2. Install Sentry:
   ```bash
   npm install @sentry/react
   ```
3. Configure in your app
4. Monitor errors in Sentry dashboard

## 🔐 Security Best Practices

### After Deployment

- [ ] Verify HTTPS is enabled (automatic on Vercel)
- [ ] Test CORS protection
- [ ] Verify rate limiting works
- [ ] Check no secrets in client-side code
- [ ] Enable Vercel's DDoS protection
- [ ] Set up custom error pages

### Regular Maintenance

- [ ] Update dependencies monthly: `npm update`
- [ ] Run security audit: `npm audit`
- [ ] Rotate credentials every 90 days
- [ ] Monitor deployment logs
- [ ] Check analytics for unusual activity

## 🎯 Performance Optimization

### Enable Vercel Features

1. **Edge Functions** (if needed)

   - Faster response times
   - Global distribution

2. **Image Optimization**

   - Automatic image optimization
   - WebP conversion
   - Lazy loading

3. **Analytics**
   - Real User Monitoring
   - Web Vitals tracking

### Optimize Build

```bash
# Analyze bundle size
npm run build

# Check for large dependencies
npx vite-bundle-visualizer
```

## 📱 Testing Checklist

After deployment, test on:

- [ ] Desktop Chrome
- [ ] Desktop Firefox
- [ ] Desktop Safari
- [ ] Mobile iOS Safari
- [ ] Mobile Android Chrome
- [ ] Tablet devices

## 🔄 Redeployment

### Redeploy Latest Version

```bash
vercel --prod
```

### Rollback to Previous Deployment

1. Go to **Deployments** tab
2. Find previous working deployment
3. Click **⋯** → **Promote to Production**

### Force Rebuild

```bash
vercel --prod --force
```

## 📞 Support

### Vercel Support

- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/vercel/discussions
- Support: https://vercel.com/support

### Project Issues

- Check `DEPLOYMENT.md` for general deployment issues
- Check `SECURITY.md` for security questions
- Check `PRODUCTION_CHECKLIST.md` for verification steps

## ✅ Post-Deployment Checklist

- [ ] Production URL works
- [ ] Custom domain configured (if applicable)
- [ ] All environment variables set
- [ ] HTTPS enabled
- [ ] Contact form tested
- [ ] Chatbot tested
- [ ] Admin panel accessible
- [ ] Mobile responsive
- [ ] Performance acceptable (Lighthouse score 90+)
- [ ] No console errors
- [ ] Analytics configured
- [ ] Monitoring set up

## 🎉 Success!

Your portfolio is now live on Vercel! 🚀

**Next Steps:**

1. Share your portfolio URL
2. Update your resume with the link
3. Add to LinkedIn profile
4. Share on social media
5. Monitor analytics and feedback

---

**Deployment Date:** [Add date after deployment]  
**Production URL:** [Add your Vercel URL]  
**Custom Domain:** [Add if configured]

**Need help?** Check the troubleshooting section or contact Vercel support.
