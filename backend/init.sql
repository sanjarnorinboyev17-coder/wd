CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  password_hash TEXT,
  telegram_id TEXT,
  telegram_username TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Existing installs used email/password authentication. Keep old rows intact while
-- allowing Telegram-authenticated users to be added after applying this migration.
ALTER TABLE users ADD COLUMN IF NOT EXISTS telegram_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS telegram_username TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS first_name TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_name TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone_number TEXT;
ALTER TABLE users ALTER COLUMN email DROP NOT NULL;
ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS users_telegram_id_unique ON users(telegram_id);

CREATE TABLE IF NOT EXISTS telegram_logins (
  nonce TEXT PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS telegram_registration_states (
  nonce TEXT PRIMARY KEY,
  telegram_id TEXT UNIQUE,
  first_name TEXT,
  last_name TEXT,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS attempts (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  test_name TEXT NOT NULL,
  score INT NOT NULL CHECK (score >= 0),
  total INT NOT NULL CHECK (total > 0 AND score <= total),
  answers JSONB,
  finished_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
