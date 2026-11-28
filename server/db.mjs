import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const defaultDbPath = path.resolve(process.cwd(), 'data', 'rivisha_enquiries.db');
const dbPath = process.env.DATABASE_PATH
  ? path.resolve(process.cwd(), process.env.DATABASE_PATH)
  : defaultDbPath;

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service TEXT NOT NULL,
    budget TEXT NOT NULL,
    description TEXT NOT NULL,
    email_status TEXT NOT NULL DEFAULT 'pending',
    email_error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO enquiries (name, business_name, email, phone, service, budget, description, email_status)
  VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
`);

const updateStatusStmt = db.prepare(`
  UPDATE enquiries
  SET email_status = ?, email_error = ?
  WHERE id = ?
`);

const listStmt = db.prepare(`
  SELECT id, name, business_name, email, phone, service, budget, description, email_status, email_error, created_at
  FROM enquiries
  ORDER BY id DESC
  LIMIT ?
`);

export function insertEnquiry(enquiry) {
  const result = insertStmt.run(
    enquiry.name,
    enquiry.businessName,
    enquiry.email,
    enquiry.phone,
    enquiry.service,
    enquiry.budget,
    enquiry.description
  );
  return Number(result.lastInsertRowid);
}

export function updateEnquiryEmailStatus(id, status, errorMessage = null) {
  updateStatusStmt.run(status, errorMessage, id);
}

export function listEnquiries(limit = 50) {
  return listStmt.all(limit);
}

export { dbPath };
