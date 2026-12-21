# ⚡ Quick Deploy to Vercel (5 Minutes)

Fast track deployment guide for experienced users.

## 🚨 CRITICAL FIRST STEP

**Regenerate ALL credentials** (your old ones were exposed):
- New Gemini API key: https://aistudio.google.com/app/apikey
- New Gmail App Password: https://myaccount.google.com/apppasswords
- New admin password

## 🚀 Deploy in 5 Steps

### 1. Install & Login
```bash
npm install -g vercel
vercel login
```

### 2. Deploy
```bash
vercel
```
Answer prompts, get preview URL.

### 3. Add Environment Variables

Go to https://vercel.com/dashboard → Your Project → Settings → Environment Variables

Add these (use your NEW credentials):

```
GEMINI_API_KEY=your_new_key
API_KEY=your_new_key
ADMIN_EMAIL=your@email.com
ADMIN_PASSWORD=your_password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password
NODE_ENV=production
ALLOWED_ORIGINS=https://your-project.vercel.app
```

Select: **Production**, **Preview**, **Development** for each.

### 4. Deploy to Production
```bash
vercel --prod
```

### 5. Update ALLOWED_ORIGINS

After deployment:
1. Copy your production URL
2. Update `ALLOWED_ORIGINS` in Vercel dashboard
3. Redeploy: `vercel --prod --force`

## ✅ Verify

Test on your live URL:
- [ ] Homepage loads
- [ ] Images visible
- [ ] Contact form works
- [ ] Chatbot responds
- [ ] Admin panel (/#/admin)

## 🔄 Auto-Deploy (Optional)

Connect to GitHub:
1. Push code to GitHub
2. Vercel Dashboard → Settings → Git
3. Connect repository
4. Every push = auto-deploy

## 🐛 Issues?

**Build fails:** Check `vercel logs`  
**Env vars not working:** Redeploy with `vercel --prod --force`  
**API not working:** Check CORS in `ALLOWED_ORIGINS`  
**Email not sending:** Use Gmail App Password, not regular password

## 📚 Full Guide

See `VERCEL_DEPLOYMENT_GUIDE.md` for detailed instructions.

---

**Time to deploy:** ~5 minutes  
**Difficulty:** Easy  
**Cost:** Free (Hobby plan)
