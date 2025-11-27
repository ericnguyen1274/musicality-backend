const nodemailer = require("nodemailer");
const twilio = require('twilio');
const { makeTempPassword, hashPassword } = require('./password');

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  // Add connection timeout and retry options
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 10000,
});

// Twilio client for SMS
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendVerificationEmail(toEmail, name, token) {
  try {
    const verifyUrl = `${process.env.FRONTEND_BASE_URL || 'http://localhost:3000'}/?verified=1&token=${token}`;
    const html = `
      <h2>Hello ${name},</h2>
      <p>Thanks for signing up for Musicality!</p>
      <p>Click below to verify your email:</p>
      <a href="${verifyUrl}">Verify Email</a>
    `;

    const mailOptions = {
      from: `"Musicality" <Frommusicality@team.gmail.com>`,
      replyTo: 'Replyreply@musicality.com',
      to: toEmail,
      subject: "Verify your Musicality account",
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Email sending failed:', error.message);
    throw new Error(`Failed to send verification email: ${error.message}`);
  }
}

async function sendVerificationSMS(toPhone, name, token) {
  try {
    const verifyUrl = `${process.env.FRONTEND_BASE_URL || 'http://localhost:3000'}/?verified=1&token=${token}`;
    const message = `Hello ${name}, thanks for signing up for Musicality! Verify your account: ${verifyUrl}`;

    const result = await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: toPhone, // Format: +84xxxxxxxxx for Vietnam
    });

    console.log('SMS sent successfully:', result.sid);
    return result;
  } catch (error) {
    console.error('SMS sending failed:', error.message);
    throw new Error(`Failed to send verification SMS: ${error.message}`);
  }
}





async function sendSignupSms({ toPhone, message }) {
  try {
    const result = await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_FROM,
      to: toPhone,
    });
    return result;
  } catch (error) {
    console.error('SMS sending failed:', error.message);
    throw new Error(`Failed to send signup SMS: ${error.message}`);
  }
}

async function sendWelcomeEmail({ to, tempPassword, verifyUrl }) {
  const from = '"Musicality Team" <frommusicality@team.gmail.com>';
  const replyTo = 'replyreply@musicality.com';

  const subject = 'Welcome to Musicality — account created';
  const html = `
    <p>Hi,</p>
    <p>Welcome to <strong>Musicality</strong>! Your account has been created.</p>
    ${verifyUrl ? `<p>Please verify your email: <a href="${verifyUrl}">${verifyUrl}</a></p>` : ''}
    ${tempPassword ? `<p>Your temporary password: <strong>${tempPassword}</strong></p>
      <p><em>Please change this password on first login:</em> <a href="${process.env.FRONTEND_BASE_URL}/change-password">Change password</a></p>` : ''}
    <p>From: Musicality Team</p>
  `;

  try {
    const mailOptions = {
      from,
      replyTo,
      to,
      subject,
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Welcome email sending failed:', error.message);
    throw new Error(`Failed to send welcome email: ${error.message}`);
  }
}

module.exports = { sendVerificationEmail, sendVerificationSMS, sendSignupSms, sendWelcomeEmail };
