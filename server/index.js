const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// 1. Middleware (Secured for Production)
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'https://cordova-portfolio.vercel.app',
  ],
  methods: ['POST', 'GET'],
}));
app.use(express.json({ limit: '10kb' }));

// 2. The Specific Route (Contact Form)
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  const isValidEmail = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (
    !name || !subject || !message || !isValidEmail ||
    String(name).length > 100 ||
    String(subject).length > 200 ||
    String(message).length > 5000
  ) {
    return res.status(400).json({ status: "Error", message: "Invalid contact form submission." });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Contact form is not configured: EMAIL_USER/EMAIL_PASS missing.");
    return res.status(503).json({ status: "Error", message: "Contact form is temporarily unavailable." });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    replyTo: email,
    to: process.env.EMAIL_USER,
    subject: `Portfolio: ${subject}`,
    text: `From: ${name} <${email}>\n\nMessage:\n${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email Sent!");
    res.status(200).json({ status: "Success" });
  } catch (error) {
    console.error("❌ Mail Error:", error);
    res.status(500).json({ status: "Error", message: "Failed to send message." });
  }
});

// 3. Fallback Route (To test if server is alive)
app.get('/', (req, res) => {
  res.send("Backend is Online and Ready.");
});

// 4. Start Server (Local) or Export (Vercel Serverless)
// Vercel automatically sets NODE_ENV to "production" when deployed.
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 System Online on port: ${PORT}`);
  });
}

// Export the Express API so Vercel can run it as a serverless function
module.exports = app;