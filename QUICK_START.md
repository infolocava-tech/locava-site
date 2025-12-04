# 🚀 Quick Start - Contact Form Setup

## ⚡ 3-Minute Setup

### 1. Sign up for Resend (FREE)
```
https://resend.com
```
- Create account
- Verify email

### 2. Get API Key
```
https://resend.com/api-keys
```
- Click "Create API Key"
- Copy the key (starts with `re_`)

### 3. Add to Netlify
```
Netlify Dashboard → Your Site → Site Settings → Environment Variables
```
- Click "Add a variable"
- Name: `RESEND_API_KEY`
- Value: [paste your key]
- Save

### 4. Done! ✅
Netlify will auto-redeploy. Your contact form now sends emails to `info.locava@gmail.com`

---

## 📧 Email Flow

```
User fills form → /api/contact → Resend → info.locava@gmail.com
```

**From:** onboarding@resend.dev  
**To:** info.locava@gmail.com  
**Reply-To:** Customer's email

---

## 🧪 Test It

1. Go to your live site `/contact`
2. Fill out the form
3. Submit
4. Check `info.locava@gmail.com`

---

## 🆘 Troubleshooting

**No email received?**
- Check Netlify env variables
- Check Resend dashboard logs
- Check Gmail spam folder

**Form error?**
- Check browser console (F12)
- Check Netlify function logs

---

## 📚 Full Documentation

See `CONTACT_FORM_SETUP.md` for complete guide.

---

## 💰 Free Forever

- 3,000 emails/month
- 100 emails/day
- No credit card needed

Perfect for contact forms! 🎉

