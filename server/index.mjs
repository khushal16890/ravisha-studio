import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { insertEnquiry, updateEnquiryEmailStatus, dbPath } from './db.mjs';
import { sendEnquiryEmail } from './mailer.mjs';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '.env.local'), override: true });

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(express.json({ limit: '100kb' }));

app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
  }
  return next(err);
});

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  });
  next();
});

const requestBuckets = new Map();
app.use('/api/', (req, res, next) => {
  if (req.method !== 'POST') return next();
  const key = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const bucket = requestBuckets.get(key) || { count: 0, resetAt: now + 15 * 60 * 1000 };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + 15 * 60 * 1000;
  }
  bucket.count += 1;
  requestBuckets.set(key, bucket);
  if (bucket.count > 20) {
    res.set('Retry-After', '900');
    return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
  }
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    database: 'sqlite',
    smtpConfigured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
  });
});

app.post('/api/enquiries', async (req, res) => {
  const {
    name = '',
    businessName = '',
    email = '',
    phone = '',
    service = '',
    budget = '',
    description = '',
    website = '',
  } = req.body ?? {};

  // Silently reject honeypot spam
  if (typeof website === 'string' && website.trim() !== '') {
    return res.status(400).json({ ok: false, error: 'Invalid submission.' });
  }

  const trimmed = {
    name: String(name).trim(),
    businessName: String(businessName).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    service: String(service).trim(),
    budget: String(budget).trim(),
    description: String(description).trim(),
  };

  const fieldLimits = [
    ['name', 120],
    ['businessName', 160],
    ['email', 254],
    ['phone', 40],
    ['service', 120],
    ['budget', 120],
    ['description', 5000],
  ];
  if (fieldLimits.some(([key, limit]) => trimmed[key].length > limit)) {
    return res.status(400).json({ ok: false, error: 'One or more fields are too long.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = trimmed.phone.replace(/\D/g, '');

  if (
    !trimmed.name ||
    !trimmed.businessName ||
    !emailRegex.test(trimmed.email) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    !trimmed.service ||
    !trimmed.budget ||
    trimmed.description.length < 20
  ) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all required fields with valid contact and project details.',
    });
  }

  let enquiryId;
  try {
    enquiryId = insertEnquiry(trimmed);
  } catch (dbErr) {
    console.error('SQLite insert failed:', dbErr);
    return res.status(500).json({
      ok: false,
      savedToDatabase: false,
      emailDelivered: false,
      error: 'Could not save your enquiry to the database.',
    });
  }

  const emailResult = await sendEnquiryEmail(trimmed, enquiryId);

  if (emailResult.delivered) {
    updateEnquiryEmailStatus(enquiryId, 'sent', null);
    return res.status(201).json({
      ok: true,
      savedToDatabase: true,
      emailDelivered: true,
      id: enquiryId,
      message: 'Enquiry saved and delivered to Ravisha Studios via email.',
    });
  }

  const statusLabel = emailResult.configured ? 'failed' : 'pending_smtp_config';
  updateEnquiryEmailStatus(enquiryId, statusLabel, emailResult.error || null);

  return res.status(502).json({
    ok: false,
    savedToDatabase: true,
    emailDelivered: false,
    smtpConfigured: emailResult.configured,
    id: enquiryId,
    error: emailResult.configured
      ? `Your enquiry (#${enquiryId}) was saved in our SQL database, but email delivery failed.`
      : `Your enquiry (#${enquiryId}) was saved in our SQL database, but email forwarding is awaiting SMTP configuration (SMTP_USER / SMTP_PASS).`,
  });
});

// Serve built production frontend when dist/ exists
const distDir = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, {
    setHeaders(res, filePath) {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  }));
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Ravisha Studios API listening on port ${port}`);
  console.log(`SQLite database ready at ${dbPath}`);
});
