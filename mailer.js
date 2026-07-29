// Sends account emails (verification, password set/reset) via generic SMTP.
// If SMTP isn't configured (no SMTP_HOST set), emails are logged to the
// console instead of sent — this lets the app run and be tested without an
// email provider connected yet, rather than crashing on startup.
const nodemailer = require('nodemailer');

const APP_URL = (process.env.APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const FROM = process.env.SMTP_FROM || 'Internship Nomination System <no-reply@example.com>';

let transporter = null;
if (process.env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    } : undefined,
  });
}

async function sendMail({ to, subject, html }) {
  if (!transporter) {
    console.log('--- SMTP not configured; email would have been sent ---');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    console.log('--- end email ---');
    return { simulated: true };
  }
  return transporter.sendMail({ from: FROM, to, subject, html });
}

function sendVerificationEmail(to, token) {
  const link = `${APP_URL}/verify.html?token=${encodeURIComponent(token)}`;
  return sendMail({
    to,
    subject: 'Verify your Internship Nomination System account',
    html: `
      <p>Hello,</p>
      <p>Thanks for registering as a placement officer on the Royal Media Services
      Internship Nomination System. Confirm your email address to activate your account:</p>
      <p><a href="${link}">${link}</a></p>
      <p>This link expires in 24 hours. If you didn't request this, you can ignore this email.</p>
    `,
  });
}

function sendSetPasswordEmail(to, token, { isNewAccount = true } = {}) {
  const link = `${APP_URL}/reset-password.html?token=${encodeURIComponent(token)}`;
  return sendMail({
    to,
    subject: isNewAccount
      ? 'Set your password — Internship Nomination System'
      : 'Reset your password — Internship Nomination System',
    html: `
      <p>Hello,</p>
      <p>${isNewAccount
        ? 'An account has been created for you on the Royal Media Services Internship Nomination System.'
        : 'A password reset was requested for your Internship Nomination System account.'}</p>
      <p>Click below to set your password:</p>
      <p><a href="${link}">${link}</a></p>
      <p>This link expires in 1 hour. If you didn't request this, you can ignore this email.</p>
    `,
  });
}

function fmtDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

// Sent when a student's interview is scheduled (date/time/venue/panel set).
function sendInterviewInviteEmail(student) {
  if (!student.email) return Promise.resolve({ skipped: 'no email on file' });
  return sendMail({
    to: student.email,
    subject: 'Interview invitation — Royal Media Services Internship',
    html: `
      <p>Dear ${student.full_name},</p>
      <p>Your placement officer has nominated you for the Royal Media Services internship
      programme, and you have been shortlisted for interview.</p>
      <p><b>Date and time:</b> ${fmtDateTime(student.interview_datetime)}<br>
      <b>Venue:</b> ${student.interview_venue || 'To be confirmed'}<br>
      ${student.interview_panel ? `<b>Panel:</b> ${student.interview_panel}<br>` : ''}</p>
      <p>Please arrive at least 15 minutes early with a valid ID. If you are unable to attend,
      contact your placement officer as soon as possible.</p>
      <p>Royal Media Services — HR &amp; Administration</p>
    `,
  });
}

// Sent when a student's status is set to "Offered".
function sendOfferEmail(student) {
  if (!student.email) return Promise.resolve({ skipped: 'no email on file' });
  return sendMail({
    to: student.email,
    subject: 'Internship offer — Royal Media Services',
    html: `
      <p>Dear ${student.full_name},</p>
      <p>Congratulations — following your interview, Royal Media Services is pleased to offer
      you a place on our internship programme
      ${student.department ? ` in ${student.department}` : ''}${student.area_of_interest ? ` (${student.area_of_interest})` : ''}.</p>
      <p>A formal offer letter with full details will follow separately from HR. Please respond
      to confirm your acceptance as soon as possible.</p>
      <p>Royal Media Services — HR &amp; Administration</p>
    `,
  });
}

// Sent when a student's status is set to "Declined".
function sendDeclinedEmail(student) {
  if (!student.email) return Promise.resolve({ skipped: 'no email on file' });
  return sendMail({
    to: student.email,
    subject: 'Internship application update — Royal Media Services',
    html: `
      <p>Dear ${student.full_name},</p>
      <p>Thank you for your interest in the Royal Media Services internship programme, and
      for attending the interview process. On this occasion, we will not be progressing
      your application further.</p>
      <p>We appreciate the time you invested and encourage you to apply again in a future
      intake.</p>
      <p>Royal Media Services — HR &amp; Administration</p>
    `,
  });
}

module.exports = {
  sendMail, sendVerificationEmail, sendSetPasswordEmail,
  sendInterviewInviteEmail, sendOfferEmail, sendDeclinedEmail,
};
