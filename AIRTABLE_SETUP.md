# Airtable Contact Form Setup Guide

## Step 1: Create Airtable Base

1. Go to [Airtable](https://airtable.com) and sign up/login
2. Click **"Add a base"** → **"Start from scratch"**
3. Name it: **"Portfolio Contacts"**
4. Rename the default table to **"Submissions"**

## Step 2: Create Fields (Columns)

Add these fields to your table:

1. **Name** - Single line text (already exists, just rename)
2. **Email** - Email field type
   - Click "+" to add field
   - Choose "Email" type
   - Name it "Email"
3. **Message** - Long text
   - Click "+" to add field
   - Choose "Long text" type
   - Name it "Message"
4. **Status** - Single select
   - Click "+" to add field
   - Choose "Single select" type
   - Name it "Status"
   - Add options: "New", "Read", "Replied"
   - Set default to "New"
5. **Created** - Created time (auto-generated)
   - Click "+" to add field
   - Choose "Created time" type
   - Name it "Created"

Your table should now have these columns:
- Name (Single line text)
- Email (Email)
- Message (Long text)
- Status (Single select)
- Created (Created time)

## Step 3: Get API Credentials

### Get Base ID:

1. Go to [Airtable API Documentation](https://airtable.com/api)
2. Select your **"Portfolio Contacts"** base
3. In the URL or documentation, you'll see the Base ID
   - It looks like: `appXXXXXXXXXXXXXX`
4. Copy this Base ID

### Get Personal Access Token:

1. Click your profile picture (top right)
2. Go to **"Developer hub"**
3. Click **"Create new token"**
4. Configure the token:
   - **Name**: "Portfolio Contact Form"
   - **Scopes**: 
     - ✅ `data.records:read`
     - ✅ `data.records:write`
   - **Access**: 
     - Click "Add a base"
     - Select your "Portfolio Contacts" base
5. Click **"Create token"**
6. **IMPORTANT**: Copy the token immediately (you won't be able to see it again)

## Step 4: Update Environment Variables

Update your `.env` file with your Airtable credentials:

```env
# Airtable Configuration
AIRTABLE_API_KEY=patXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
AIRTABLE_BASE_ID=appXXXXXXXXXXXXXX
AIRTABLE_TABLE_NAME=Submissions
```

Replace:
- `AIRTABLE_API_KEY` with your Personal Access Token (starts with `pat`)
- `AIRTABLE_BASE_ID` with your Base ID (starts with `app`)
- `AIRTABLE_TABLE_NAME` is already set to "Submissions"

## Step 5: Restart Development Server

```bash
npm run dev
```

## Step 6: Test the Form

1. Open your portfolio in the browser
2. Navigate to the Contact section
3. Fill out the form with test data
4. Submit the form
5. Check your Airtable base - you should see a new record!

## Troubleshooting

### Error: "Authentication failed"
**Solution:**
- Verify your Personal Access Token is correct
- Make sure the token has both `data.records:read` and `data.records:write` scopes
- Ensure your "Portfolio Contacts" base is selected in the token access settings

### Error: "Configuration error"
**Solution:**
- Verify your Base ID is correct (starts with `app`)
- Check that the table name is exactly "Submissions" (case-sensitive)

### Error: "Failed to submit form"
**Solution:**
- Check the browser console for detailed error messages
- Verify all environment variables are set correctly in `.env`
- Restart the dev server after changing `.env` file

### Rate Limiting
- Airtable free tier allows 5 requests per second
- If you're testing rapidly, wait a few seconds between submissions

## Optional: Set Up Email Notifications

### Using Airtable Automations (Free):

1. In your Airtable base, click **"Automations"** (top right)
2. Click **"Create automation"**
3. **Trigger**: "When record matches conditions"
   - Table: Submissions
   - Condition: Status is "New"
4. **Action**: "Send email"
   - To: your-email@example.com
   - Subject: `New contact from {Name}`
   - Body: Include `{Name}`, `{Email}`, `{Message}` fields
5. Click **"Turn on"**

Now you'll receive an email whenever someone submits the contact form!

## Security Best Practices

✅ **Current Setup (Good):**
- API key is in environment variables
- Not committed to Git (in `.gitignore`)
- Input validation on frontend

⚠️ **Limitations (Vite/React):**
- API key is included in the built bundle (visible in browser)
- For production, consider using a backend/serverless function

🔒 **For Production (Recommended):**
- Use Netlify Functions, Vercel Serverless, or AWS Lambda
- Keep API key server-side only
- Add rate limiting
- Add CAPTCHA (hCaptcha or reCAPTCHA)

## Migration from Google Sheets

If you had Google Sheets data:

1. Export your Google Sheet as CSV
2. In Airtable, click "..." menu → "Import data" → "CSV file"
3. Map columns to match field names
4. Review and confirm import

## Next Steps

✅ Test form submission
✅ Set up email notifications
✅ Add `.env` to `.gitignore` (should already be there)
✅ Never commit your API keys to Git

**Setup Complete!** 🎉

Your contact form now uses Airtable with:
- ✅ Professional data storage
- ✅ Better security than Google Sheets
- ✅ Input validation
- ✅ Email notifications (optional)
- ✅ Easy to manage submissions

For questions or issues, check the Airtable documentation: https://airtable.com/developers
