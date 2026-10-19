-- Mümin Pusulası kalıcı uygulama ayarları ve yönetim paneli görselleri tablosu (Cloudflare D1)
CREATE TABLE IF NOT EXISTS app_config (
  key         TEXT    PRIMARY KEY,
  value       TEXT    NOT NULL,
  updated_at  INTEGER NOT NULL
);
