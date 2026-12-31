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

function open(): Database.Database {
  const dir = path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const file = process.env.DATABASE_PATH || path.join(dir, "weldatlas.db");
  const db = new Database(file);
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
      plan TEXT NOT NULL DEFAULT 'monthly',
      status TEXT NOT NULL DEFAULT 'inactive',
      polar_subscription_id TEXT,
      polar_customer_id TEXT,
      current_period_end TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_tips_status ON tips(status);
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_memberships_polar_sub ON memberships(polar_subscription_id);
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
