B2B RECEIPT PRINT - CLOUDFLARE LOGIN FIX

YOUR EXISTING WORKER AND DATABASE
Worker name: b2breceipt
D1 database name: b2breceipt
D1 database ID: 3507b25a-7a12-41b6-90b4-184acb76ed8c
D1 binding variable: DB
Worker secret name: SESSION_SECRET

IMPORTANT:
SESSION_SECRET is NOT the website shared login password. It is a separate Worker secret used to sign login sessions. Keep it private and use a long random value (at least 32 random bytes). The shared login password is created on the website login page after the D1 tables exist.

FIRST-TIME D1 SETUP (NO COMPUTER SOFTWARE INSTALLATION):
1. Cloudflare Dashboard > D1 > b2breceipt > Console.
2. Run the SQL in migrations/0001_initial.sql (or copy the SQL below).
3. Confirm both app_auth and app_state appear in Tables.
4. Worker > b2breceipt > Settings > Bindings: D1 binding must be named DB and point to database b2breceipt with the ID above.
5. Worker > Settings > Variables and Secrets: SESSION_SECRET must exist as a Secret. If it was set to your website password or a guessable value, replace it with a newly generated random secret and redeploy.
6. Redeploy the Worker after changing Worker settings.
7. Open the HTTPS workers.dev URL. If this is the first setup, enter a new shared login password in both password fields. If an account already exists, enter the existing password only.

SQL:
CREATE TABLE IF NOT EXISTS app_auth (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS app_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  payload TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

Do not delete either table after data has been saved. Do not create a second D1 database. Back up existing data before importing/restoring.

This package does not prove a live deployment, cross-device sync, or physical printer alignment. Those require testing on the user's Cloudflare account and actual devices/printer.
