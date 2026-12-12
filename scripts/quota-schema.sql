-- طرح جدول‌های سهمیه‌ی پیام روزانه (D1 / SQLite)
-- اجرا در D1:
--   npx wrangler d1 execute nilvamoon-quota --remote --file=scripts/quota-schema.sql
-- یا از داشبورد کلادفلر → D1 → کنسول.

CREATE TABLE IF NOT EXISTS quota_usage (
  identity TEXT NOT NULL,
  message_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (identity, message_id)
);

CREATE INDEX IF NOT EXISTS quota_usage_identity_expiry
  ON quota_usage (identity, expires_at);

CREATE INDEX IF NOT EXISTS quota_usage_expiry
  ON quota_usage (expires_at);

CREATE TABLE IF NOT EXISTS quota_ip (
  ip_hash TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);
