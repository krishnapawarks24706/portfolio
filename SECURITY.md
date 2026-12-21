# Security Policy

## 🚨 IMMEDIATE ACTION REQUIRED

If you've cloned this repository and found exposed credentials in `.env.local`:

1. **DO NOT use those credentials**
2. **Regenerate all API keys and passwords**
3. **Remove `.env.local` from git history** (see DEPLOYMENT.md)

## 🔐 Security Measures Implemented

### Server Security

- **Rate Limiting**: Contact form limited to 5 requests per minute per IP
- **CORS Protection**: Configurable allowed origins
- **Input Validation**: Email format and message length validation
- **Payload Size Limit**: JSON payloads limited to 10KB
- **Environment-based Logging**: Console logs only in development

### Client Security

- **No Exposed Secrets**: API keys loaded via environment variables
- **XSS Protection**: React's built-in escaping
- **HTTPS Only**: Recommended for production
- **Secure Headers**: Should be configured at server/CDN level

## 🛡️ Recommended Additional Security

### For Production Deployment

1. **Add Helmet.js** to Express server:
   ```bash
   npm install helmet
   ```
   
   In `server/index.cjs`:
   ```javascript
   const helmet = require('helmet');
   app.use(helmet());
   ```

2. **Implement Redis-based Rate Limiting** (for multi-instance deployments)

3. **Add Request Logging** with Winston or similar

4. **Set up Error Monitoring** (Sentry, Rollbar)

5. **Configure Security Headers** in Nginx/CDN:
   ```
   X-Frame-Options: DENY
   X-Content-Type-Options: nosniff
   X-XSS-Protection: 1; mode=block
   Strict-Transport-Security: max-age=31536000
   Content-Security-Policy: default-src 'self'
   ```

## 🔑 Environment Variables Security

### Never Commit These Files:
- `.env`
- `.env.local`
- `.env.production`
- Any file containing real credentials

### Always Use:
- `.env.example` with placeholder values
- Environment variable management in hosting platform
- Separate credentials for dev/staging/production

## 📧 Email Security

### Gmail App Passwords
- Use App Passwords, not your main password
- Revoke and regenerate if exposed
- Enable 2FA on your Google account

### SMTP Best Practices
- Use dedicated email account for sending
- Monitor sending limits
- Implement email verification for contact form (optional)

## 🐛 Reporting Security Issues

If you discover a security vulnerability:

1. **DO NOT** open a public issue
2. Email: krishnapawarks24706@gmail.com
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

## 📋 Security Checklist for Deployment

- [ ] All credentials regenerated
- [ ] `.env.local` removed from git history
- [ ] `.gitignore` properly configured
- [ ] CORS origins set to production domains only
- [ ] HTTPS enabled
- [ ] Rate limiting tested
- [ ] Error messages don't expose sensitive info
- [ ] Dependencies updated (`npm audit`)
- [ ] Security headers configured
- [ ] Monitoring/alerting set up

## 🔄 Regular Maintenance

- Update dependencies monthly: `npm update`
- Run security audit: `npm audit`
- Review access logs for suspicious activity
- Rotate credentials every 90 days
- Keep Node.js version updated

## 📚 Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

Last Updated: 2025-10-19
