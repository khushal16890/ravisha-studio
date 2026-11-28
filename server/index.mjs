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
      message: 'Enquiry saved and delivered to Rivisha Studio via email.',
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
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(port, '127.0.0.1', () => {
  console.log(`Rivisha Studio API listening on http://127.0.0.1:${port}`);
  console.log(`SQLite database ready at ${dbPath}`);
});
