# NZ Essentials - Node.js Backend Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Gmail:**
   - Go to https://myaccount.google.com/apppasswords
   - Generate an App Password
   - Create `.env` file with:
     ```
     EMAIL_USER=your-gmail@gmail.com
     EMAIL_PASSWORD=your-16-char-app-password
     ```

3. **Start server:**
   ```bash
   npm start
   ```

4. **Open form:**
   - Go to http://localhost:3000/form.html

## How It Works

1. User fills form → Clicks Submit
2. Frontend posts form data to http://localhost:3000/api/submit-form
3. Backend generates PDF using PDFKit
4. Backend sends email with PDF attachment via Nodemailer + Gmail
5. User receives email confirmation

## Files

- **server.js** - Express backend, email & PDF handling
- **package.json** - Node.js dependencies
- **.env** - Email credentials (create this, use .env.example as template)
- **formHandler.js** - Frontend form submission
- **form.html** - Form UI

## Troubleshooting

- **"Cannot find module 'express'"** → Run `npm install`
- **"Server won't start"** → Check port 3000 is free
- **"Emails not sending"** → Verify Email/Password in .env, use App Password not main password
- **"Form won't submit"** → Make sure server is running on port 3000

## Next: Deploy

For production (Heroku, Railway, Render):
1. Push code to Git repo
2. Set environment variables on hosting platform
3. Update API_URL in formHandler.js to production domain
4. Enable HTTPS
