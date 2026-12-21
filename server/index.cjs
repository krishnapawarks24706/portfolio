const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

// Load environment variables
if (process.env.NODE_ENV === 'production') {
  require("dotenv").config({ path: '.env.production' });
} else {
  require("dotenv").config({ path: '.env.local' });
  require("dotenv").config({ path: '.env' });
}

const app = express();
const PORT = process.env.PORT || 3001;
const isDev = process.env.NODE_ENV !== 'production';

// Security middleware
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',')
  : isDev 
    ? ['http://localhost:3000', 'http://localhost:5173']
    : [];

// CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json({ limit: '10kb' })); // Limit payload size

// Rate limiting helper (simple in-memory, use Redis in production)
const requestCounts = new Map();
const RATE_LIMIT = 5; // requests
const RATE_WINDOW = 60000; // 1 minute

const rateLimit = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const userRequests = requestCounts.get(ip) || [];
  
  // Clean old requests
  const recentRequests = userRequests.filter(time => now - time < RATE_WINDOW);
  
  if (recentRequests.length >= RATE_LIMIT) {
    return res.status(429).json({ 
      message: 'Too many requests. Please try again later.' 
    });
  }
  
  recentRequests.push(now);
  requestCounts.set(ip, recentRequests);
  next();
};

// Basic validation function
const validateData = (body) => {
  const { name, email, message } = body;
  if (!name || !email || !message) {
    return "Missing required fields.";
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    return "Invalid email address.";
  }
  if (message.length > 1000) {
    return "Message must be 1000 characters or less.";
  }
  return null;
};

// HTML Email Template for Admin
const createAdminEmailHtml = (name, email, subject, message) => `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; }
  .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }
  .header { background-color: #f8f9fa; padding: 15px; text-align: center; border-bottom: 1px solid #e0e0e0; }
  .content { padding: 25px; }
  .content p { margin: 0 0 12px; }
  .footer { margin-top: 25px; font-size: 12px; text-align: center; color: #888; }
  strong { color: #0ea5e9; font-weight: 600; }
  blockquote { border-left: 4px solid #0ea5e9; margin: 15px 0; padding: 10px 20px; background-color: #f8f9fa; }
</style>
</head>
<body>
  <div class="container">
    <div class="header"><h2>New Portfolio Contact Form Submission</h2></div>
    <div class="content">
      <p>You have a new message from your portfolio contact form:</p>
      <p><strong>From:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ""}
      <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
      <p><strong>Message:</strong></p>
      <blockquote>${message.replace(/\n/g, "<br>")}</blockquote>
    </div>
    <div class="footer"><p>This email was sent from your portfolio website.</p></div>
  </div>
</body>
</html>
`;

// HTML Email Template for Visitor Auto-Reply
const createVisitorEmailHtml = (name) => `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; }
  .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.05); }
  .header { padding: 20px; text-align: center; border-bottom: 1px solid #e0e0e0; font-size: 24px; color: #0ea5e9; font-weight: 600; }
  .content { padding: 25px; }
  .content p { margin: 0 0 12px; }
  .footer { margin-top: 25px; font-size: 12px; text-align: center; color: #888; }
</style>
</head>
<body>
  <div class="container">
    <div class="header">Thank You for Reaching Out!</div>
    <div class="content">
      <p>Hi ${name},</p>
      <p>Thank you for contacting me through my portfolio website. I've received your message and appreciate you taking the time to write.</p>
      <p>I'll review your message and get back to you as soon as possible.</p>
      <p>Best regards,<br><strong>Krishna Nitin Pawar</strong></p>
    </div>
    <div class="footer"><p>This is an automated reply. Please do not reply to this email.</p></div>
  </div>
</body>
</html>
`;

// Contact form endpoint with rate limiting
app.post("/api/contact", rateLimit, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate input
    const validationError = validateData(req.body);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    // Check if email configuration is available
    if (
      !process.env.EMAIL_HOST ||
      !process.env.EMAIL_USER ||
      !process.env.EMAIL_PASS
    ) {
      if (isDev) {
        console.error("Email configuration missing. Please check your environment variables.");
      }
      return res.status(500).json({
        message: "Email service is not configured. Please contact the administrator.",
      });
    }

    // Create nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || "587", 10),
      secure: process.env.EMAIL_PORT === "465",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Verify transporter configuration
    await transporter.verify();

    // Send email to admin
    const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
    await transporter.sendMail({
      from: `"Portfolio Bot" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `New Contact Form Submission from ${name}`,
      html: createAdminEmailHtml(name, email, subject, message),
    });

    // Send auto-reply to visitor
    await transporter.sendMail({
      from: `"Krishna Nitin Pawar" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting me!",
      html: createVisitorEmailHtml(name),
    });

    res.status(200).json({ message: "Message sent successfully!" });
  } catch (error) {
    if (isDev) {
      console.error("Contact form error:", error);
    }

    // Handle specific error types
    if (error.code === "EAUTH") {
      return res.status(500).json({
        message:
          "Email authentication failed. Please check your email credentials.",
      });
    }

    if (error.code === "ECONNECTION") {
      return res.status(500).json({
        message: "Could not connect to email server. Please try again later.",
      });
    }

    res.status(500).json({
      message: "Failed to send message. Please try again later.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.listen(PORT, () => {
  if (isDev) {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📧 Email service configured: ${!!process.env.EMAIL_HOST}`);
    
    if (!process.env.EMAIL_HOST) {
      console.log('⚠️  EMAIL_HOST not found');
    } else {
      console.log(`✅ Using SMTP: ${process.env.EMAIL_HOST}:${process.env.EMAIL_PORT}`);
    }
  }
});
