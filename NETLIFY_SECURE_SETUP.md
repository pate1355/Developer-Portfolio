# Secure Airtable Integration with Netlify Functions

Your contact form is now protected! 🔒

## ✅ What Changed

**Before (Insecure):**
- ❌ Airtable API key exposed in frontend bundle
- ❌ Visible in browser DevTools
- ❌ Anyone could steal and abuse your API key

**After (Secure):**
- ✅ API key stored only on server (Netlify)
- ✅ Never sent to browser
- ✅ Rate limiting (5 requests/minute per IP)
- ✅ Input validation on server
- ✅ Professional-grade security

---

## 🚀 How to Use

### Local Development:

1. **Install Netlify CLI** (if not already installed):
```bash
npm install -D netlify-cli
```

2. **Run with Netlify Dev** (instead of `npm run dev`):
```bash
npm run dev:netlify
```

This will:
- Start your Vite dev server
- Run Netlify Functions locally
- Your form will work at `http://localhost:8888`

### Testing Locally:

1. Run `npm run dev:netlify`
2. Open `http://localhost:8888`
3. Submit the contact form
4. Check your Airtable base for the new submission

---

## 🌐 Deploy to Netlify

### Option 1: Deploy via Netlify CLI

```bash
# Login to Netlify
npx netlify login

# Initialize (first time only)
npx netlify init

# Deploy
npx netlify deploy --prod
```

### Option 2: Deploy via Git (Recommended)

1. **Push to GitHub:**
```bash
git add .
git commit -m "Add secure Airtable integration with Netlify Functions"
git push
```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Netlify will auto-detect settings from `netlify.toml`

3. **Add Environment Variables:**
   - In Netlify dashboard, go to: **Site settings** → **Environment variables**
   - Add these variables:
     - `AIRTABLE_API_KEY` = `your_token_here`
     - `AIRTABLE_BASE_ID` = `appBjFdmr6alhSTpo`
     - `AIRTABLE_TABLE_NAME` = `Submissions`

4. **Deploy:**
   - Click "Deploy site"
   - Your form will be live and secure!

---

## 🔒 Security Features

### 1. **API Key Protection**
- API key stored as environment variable on Netlify
- Never included in frontend bundle
- Cannot be seen in browser DevTools

### 2. **Rate Limiting**
- 5 requests per minute per IP address
- Prevents spam and abuse
- Automatic reset after 1 minute

### 3. **Input Validation**
- Server-side validation (can't be bypassed)
- Email format validation
- Message length limits (10-1000 characters)
- Required fields check

### 4. **Error Handling**
- No sensitive error messages exposed
- Graceful degradation
- User-friendly error messages

---

## 📁 File Structure

```
developer-portfolio/
├── netlify/
│   └── functions/
│       └── contact.ts          # Serverless function (API key here)
├── netlify.toml                # Netlify configuration
├── components/
│   └── Contact.tsx             # Frontend form (no API key)
└── .env                        # Local env vars (not deployed)
```

---

## 🧪 Test the Security

### Before (Insecure):
1. Open browser DevTools → Sources
2. Search for "AIRTABLE_API_KEY"
3. ❌ API key would be visible in bundle

### After (Secure):
1. Open browser DevTools → Sources
2. Search for "AIRTABLE_API_KEY"
3. ✅ Not found! Only in serverless function on Netlify servers

---

## Alternative: Vercel Deployment

If you prefer Vercel over Netlify:

<details>
<summary>Click to see Vercel setup</summary>

1. **Create `api/contact.ts` in root:**
```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import Airtable from 'airtable';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // ... same validation logic ...

  const base = new Airtable({ 
    apiKey: process.env.AIRTABLE_API_KEY 
  }).base(process.env.AIRTABLE_BASE_ID!);

  await base('Submissions').create([
    { fields: { Name: name, Email: email, Message: message, Status: 'New' } }
  ]);

  res.status(200).json({ success: true });
}
```

2. **Update Contact.tsx fetch URL:**
```typescript
const response = await fetch('/api/contact', {
  method: 'POST',
  // ... rest same
});
```

3. **Deploy to Vercel:**
```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard.
</details>

---

## 🎯 Production Checklist

Before deploying to production:

- [ ] Environment variables set in Netlify dashboard
- [ ] `.env` added to `.gitignore` (should already be there)
- [ ] Tested form submission locally with `npm run dev:netlify`
- [ ] Airtable base has correct field names
- [ ] API token has correct permissions
- [ ] Form validation works
- [ ] Error messages are user-friendly

---

## 🆘 Troubleshooting

### Issue: "Cannot find module '@netlify/functions'"
**Solution:** Already fixed! Package installed.

### Issue: Functions not working locally
**Solution:** Use `npm run dev:netlify` instead of `npm run dev`

### Issue: 403 error on Netlify
**Solution:** 
- Check environment variables are set in Netlify dashboard
- Verify Airtable token has `data.records:write` permission

### Issue: 404 on function endpoint
**Solution:**
- Functions should be at `/.netlify/functions/contact`
- Check `netlify.toml` is in root directory

---

## 🎉 Summary

Your API key is now **completely secure**:

✅ Hidden from browser  
✅ Rate limited  
✅ Server-side validation  
✅ Production-ready  
✅ Free to host on Netlify  

**Next Steps:**
1. Run `npm run dev:netlify` to test locally
2. Deploy to Netlify
3. Add environment variables in Netlify dashboard
4. Your secure contact form is live! 🚀
