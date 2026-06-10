import initSqlJs from 'sql.js';
import type { Database } from 'sql.js';

const DB_KEY = 'treasure_game_db';

function uint8ToBase64(arr: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
  return btoa(binary);
}

function base64ToUint8(str: string): Uint8Array {
  const binary = atob(str);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return arr;
}

function persistDb(db: Database): void {
  localStorage.setItem(DB_KEY, uint8ToBase64(db.export()));
}

async function hashPassword(password: string): Promise<string> {
  const buf = new TextEncoder().encode(password);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function initDb(): Promise<Database> {
  const SQL = await initSqlJs({ locateFile: (file) => `${import.meta.env.BASE_URL}${file}` });
  const saved = localStorage.getItem(DB_KEY);
  const db = saved ? new SQL.Database(base64ToUint8(saved)) : new SQL.Database();

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      username      TEXT    NOT NULL UNIQUE,
      password_hash TEXT    NOT NULL
    );
    CREATE TABLE IF NOT EXISTS scores (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      score     INTEGER NOT NULL,
      played_at TEXT    NOT NULL
    );
  `);
  persistDb(db);
  return db;
}

export async function createUser(
  db: Database,
  username: string,
  password: string
): Promise<{ id: number; username: string }> {
  const hash = await hashPassword(password);
  db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hash]);
  persistDb(db);
  const result = db.exec('SELECT id FROM users WHERE username = ?', [username]);
  return { id: result[0].values[0][0] as number, username };
}

export async function verifyUser(
  db: Database,
  username: string,
  password: string
): Promise<{ id: number; username: string } | null> {
  const hash = await hashPassword(password);
  const result = db.exec(
    'SELECT id, username FROM users WHERE username = ? AND password_hash = ?',
    [username, hash]
  );
  if (!result.length || !result[0].values.length) return null;
  const [id, uname] = result[0].values[0];
  return { id: id as number, username: uname as string };
}

export function saveScore(db: Database, userId: number, score: number): void {
  db.run('INSERT INTO scores (user_id, score, played_at) VALUES (?, ?, ?)', [
    userId,
    score,
    new Date().toISOString(),
  ]);
  persistDb(db);
}

export function getScoreHistory(
  db: Database,
  userId: number
): Array<{ score: number; played_at: string }> {
  const result = db.exec(
    'SELECT score, played_at FROM scores WHERE user_id = ? ORDER BY played_at DESC LIMIT 10',
    [userId]
  );
  if (!result.length) return [];
  return result[0].values.map(([score, played_at]) => ({
    score: score as number,
    played_at: played_at as string,
  }));
}
