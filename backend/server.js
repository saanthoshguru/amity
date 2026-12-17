import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

const {
  PORT = 5001,
  EMAIL_USER,
  EMAIL_PASS,
  OWNER_EMAIL,
  CLIENT_ORIGIN = 'http://localhost:5173',
} = process.env;

// Stop early with a clear message if .env is incomplete
for (const [key, value] of Object.entries({ EMAIL_USER, EMAIL_PASS, OWNER_EMAIL })) {
  if (!value) {
    console.error(`❌ Missing ${key} in .env file`);
    process.exit(1);
  }
}

const app = express();
app.set('trust proxy', 1); // needed on Render/Railway etc. so rate-limit sees real IPs

/* ---------- middleware ---------- */
app.use(express.json({ limit: '10kb' }));
app.use(
  cors({
    origin: CLIENT_ORIGIN.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST'],
  }),
);

// Max 5 enquiries per IP every 15 minutes (anti-spam)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many requests. Please try again later.' },
});

/* ---------- email transport (Gmail SMTP) ---------- */
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
});

transporter.verify((err) => {
  if (err) console.error('❌ Email login failed:', err.message);
  else console.log('✅ Email server ready');
});

/* ---------- helpers ---------- */
const escapeHtml = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const PLANNING_OPTIONS = ['New home', 'Villa', 'Renovation', 'Interiors'];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[\d\s-]{8,18}$/;

/* ---------- routes ---------- */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Amity backend is running' });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, phone, email, message, planning, website } = req.body ?? {};

  // Honeypot: real users never fill this hidden field, bots do.
  // Pretend success so bots don't retry.
  if (website) return res.json({ ok: true });

  // Validation
  const cleanName = String(name ?? '').trim();
  const cleanPhone = String(phone ?? '').trim();
  const cleanEmail = String(email ?? '').trim();
  const cleanMessage = String(message ?? '').trim();
  const cleanPlanning = PLANNING_OPTIONS.includes(planning) ? planning : 'Not specified';

  if (cleanName.length < 2 || cleanName.length > 80)
    return res.status(400).json({ ok: false, error: 'Please enter a valid name.' });
  if (!phoneRegex.test(cleanPhone))
    return res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' });
  if (!emailRegex.test(cleanEmail))
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  if (cleanMessage.length > 2000)
    return res.status(400).json({ ok: false, error: 'Message is too long.' });

  const time = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
    <div style="background:#0b1d36;color:#fff;padding:18px 24px">
      <h2 style="margin:0;font-size:18px">New website enquiry</h2>
      <p style="margin:4px 0 0;font-size:12px;color:#d9b95b">SKC Homes &amp; Amity Homes</p>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr><td style="padding:12px 24px;color:#6b7280;width:130px">Name</td><td style="padding:12px 24px"><b>${escapeHtml(cleanName)}</b></td></tr>
      <tr style="background:#f9fafb"><td style="padding:12px 24px;color:#6b7280">Phone</td><td style="padding:12px 24px"><a href="tel:${escapeHtml(cleanPhone)}">${escapeHtml(cleanPhone)}</a></td></tr>
      <tr><td style="padding:12px 24px;color:#6b7280">Email</td><td style="padding:12px 24px"><a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></td></tr>
      <tr style="background:#f9fafb"><td style="padding:12px 24px;color:#6b7280">Planning</td><td style="padding:12px 24px">${escapeHtml(cleanPlanning)}</td></tr>
      <tr><td style="padding:12px 24px;color:#6b7280;vertical-align:top">Project details</td><td style="padding:12px 24px;white-space:pre-wrap">${escapeHtml(cleanMessage) || '—'}</td></tr>
    </table>
    <p style="margin:0;padding:12px 24px;font-size:11px;color:#9ca3af;background:#f9fafb">Received: ${time} (IST)</p>
  </div>`;

  const text = [
    'New website enquiry',
    `Name: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Email: ${cleanEmail}`,
    `Planning: ${cleanPlanning}`,
    `Project details: ${cleanMessage || '-'}`,
    `Received: ${time} (IST)`,
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `"Amity Website" <${EMAIL_USER}>`,
      to: OWNER_EMAIL,
      replyTo: cleanEmail, // owner can hit "Reply" and write straight to the client
      subject: `New enquiry: ${cleanName} (${cleanPlanning})`,
      text,
      html,
    });
    return res.json({ ok: true });
  } catch (err) {
    console.error('❌ sendMail error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not send your message. Please try again.' });
  }
});

app.use((_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));