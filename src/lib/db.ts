import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { SEED_TIPS } from "@/data/tips";
import { hashPassword } from "./password";

export interface UserRow {
  id: number;
  email: string;
  name: string;
  password_hash: string;
  role: "user" | "admin";
  created_at: string;
}

export type TipStatus = "pending" | "approved" | "rejected";
export interface TipRow {
  id: number;
  user_id: number | null;
  author_name: string;
  title: string;
  body: string;
  alloy_slug: string | null;
  process: string | null;
  status: TipStatus;
  created_at: string;
  reviewed_at: string | null;
}

declare global {
  // eslint-disable-next-line no-var
  var __weldatlasDb: Database.Database | undefined;
}

function seed(db: Database.Database) {
  const adminEmail = (process.env.ADMIN_EMAIL || "saltsalt8791@gmail.com").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "WeldAtlas-Salt-2026";
  const existingAdmin = db.prepare("SELECT id FROM users WHERE email = ?").get(adminEmail);
  if (!existingAdmin) {
    db.prepare(
      "INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'admin')",
    ).run(adminEmail, "Salt", hashPassword(adminPassword));
  }

  const tipCount = (db.prepare("SELECT COUNT(*) AS n FROM tips").get() as { n: number }).n;
  if (tipCount === 0) {
    const insert = db.prepare(
      `INSERT INTO tips (user_id, author_name, title, body, alloy_slug, process, status, reviewed_at)
       VALUES (NULL, ?, ?, ?, ?, ?, 'approved', datetime('now'))`,
    );
    const tx = db.transaction(() => {
      for (const tip of SEED_TIPS) {
        insert.run(tip.authorName, tip.title, tip.body, tip.alloySlug, tip.process);
      }
    });
    tx();
  }
}

function resolveDbFile(): string {
  const dir = path.join(process.cwd(), "data");
  const fallback = path.join(dir, "weldatlas.db");
  const wanted = process.env.DATABASE_PATH || fallback;
  if (wanted === fallback) {
    fs.mkdirSync(dir, { recursive: true });
    return fallback;
  }
  try {
    fs.mkdirSync(path.dirname(wanted), { recursive: true });
    // Check that the folder is writable before we use it.
    fs.accessSync(path.dirname(wanted), fs.constants.W_OK);
    return wanted;
  } catch {
    // The disk is not ready yet (for example, during the build).
    fs.mkdirSync(dir, { recursive: true });
    return fallback;
  }
}

function open(): Database.Database {
  const db = new Database(resolveDbFile());
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      author_name TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      alloy_slug TEXT,
      process TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      reviewed_at TEXT
    );
    CREATE TABLE IF NOT EXISTS memberships (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      plan TEXT NOT NULL,
      status TEXT NOT NULL,
      polar_subscription_id TEXT,
      polar_customer_id TEXT,
      current_period_end TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS pending_memberships (
      email TEXT PRIMARY KEY,
      plan TEXT NOT NULL,
      status TEXT NOT NULL,
      polar_subscription_id TEXT,
      polar_customer_id TEXT,
      current_period_end TEXT,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS certifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      cert_number TEXT,
      issuing_body TEXT,
      process TEXT NOT NULL,
      positions TEXT,
      issue_date TEXT,
      expires_at TEXT,
      continuity_months INTEGER NOT NULL DEFAULT 6,
      notes TEXT,
      file_name TEXT,
      file_mime TEXT,
      file_size INTEGER,
      file_data BLOB,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS weld_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      cert_id INTEGER REFERENCES certifications(id) ON DELETE SET NULL,
      performed_on TEXT NOT NULL,
      company TEXT,
      project TEXT,
      wps_number TEXT,
      process TEXT NOT NULL,
      position TEXT,
      filler TEXT,
      base_metal TEXT,
      thickness TEXT,
      joint_type TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS continuity_shares (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      token TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_tips_status ON tips(status);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_certs_user ON certifications(user_id);
    CREATE INDEX IF NOT EXISTS idx_weld_logs_user ON weld_logs(user_id, performed_on);
  `);
  seed(db);
  return db;
}

export function getDb(): Database.Database {
  if (!globalThis.__weldatlasDb) {
    globalThis.__weldatlasDb = open();
  }
  return globalThis.__weldatlasDb;
}
