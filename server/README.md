# Email Server

This Express server handles the contact form email functionality for the portfolio website.

## Setup

1. Make sure your `.env.local` file has the following variables configured:
   ```
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ADMIN_EMAIL=your-email@gmail.com
   ```

2. For Gmail, you'll need to:
   - Enable 2-factor authentication
   - Generate an App Password (not your regular password)
   - Use the App Password in the `EMAIL_PASS` variable

## Running

The server runs automatically when you use `npm run dev`. It starts on port 3001 and the Vite dev server proxies `/api` requests to it.

## Endpoints

- `POST /api/contact` - Send contact form email
- `GET /api/health` - Health check endpoint