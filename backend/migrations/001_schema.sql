-- BioLinks Platform Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "citext";

-- ─────────────────────────────────────────
-- USERS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         CITEXT UNIQUE NOT NULL,
  handle        CITEXT UNIQUE,
  display_name  TEXT,
  plan          TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free','standard','creator','pro')),
  plan_expires_at TIMESTAMPTZ,
  trial_ends_at   TIMESTAMPTZ,
  stripe_customer_id TEXT,
  is_admin      BOOLEAN NOT NULL DEFAULT FALSE,
  is_verified   BOOLEAN NOT NULL DEFAULT FALSE,
  is_banned     BOOLEAN NOT NULL DEFAULT FALSE,
  avatar_url    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- OTP TOKENS  (one-time passwords for magic-link / email login)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS otps (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email      CITEXT NOT NULL,
  code       TEXT NOT NULL,
  purpose    TEXT NOT NULL DEFAULT 'login' CHECK (purpose IN ('login','admin')),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '10 minutes'),
  used_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS otps_email_idx ON otps (email);

-- ─────────────────────────────────────────
-- PROFILES  (public-facing bio page config)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  handle       CITEXT UNIQUE NOT NULL,
  display_name TEXT,
  bio          TEXT,
  avatar_url   TEXT,
  theme        JSONB NOT NULL DEFAULT '{"id":"default","bg":"#1a1a2e","accent":"#5865F2","font":"Inter","buttonStyle":"rounded"}',
  seo_title    TEXT,
  seo_desc     TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  category     TEXT,
  verified     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS profiles_handle_idx ON profiles (handle);
CREATE INDEX IF NOT EXISTS profiles_user_id_idx ON profiles (user_id);

-- ─────────────────────────────────────────
-- LINKS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS links (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id  UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type        TEXT NOT NULL DEFAULT 'link' CHECK (type IN (
                'link','header','social','email_capture','youtube',
                'spotify','product','countdown','tip_jar','embed'
              )),
  title       TEXT,
  url         TEXT,
  icon        TEXT,
  thumbnail   TEXT,
  config      JSONB NOT NULL DEFAULT '{}',
  position    INTEGER NOT NULL DEFAULT 0,
  enabled     BOOLEAN NOT NULL DEFAULT TRUE,
  click_count BIGINT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS links_profile_id_idx ON links (profile_id, position);

-- ─────────────────────────────────────────
-- ANALYTICS EVENTS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS events (
  id         BIGSERIAL PRIMARY KEY,
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  link_id    UUID REFERENCES links(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('view','click','email_capture')),
  referrer   TEXT,
  device     TEXT CHECK (device IN ('mobile','tablet','desktop','unknown')),
  country    TEXT,
  city       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS events_profile_created_idx ON events (profile_id, created_at DESC);
CREATE INDEX IF NOT EXISTS events_link_idx ON events (link_id) WHERE link_id IS NOT NULL;

-- Partition hint: for very large deployments, partition events by month.

-- ─────────────────────────────────────────
-- EMAIL CAPTURES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS email_captures (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  link_id    UUID REFERENCES links(id) ON DELETE SET NULL,
  email      CITEXT NOT NULL,
  name       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS email_captures_profile_idx ON email_captures (profile_id);

-- ─────────────────────────────────────────
-- REFERRALS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS referrals (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  referrer_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  referred_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  referred_email CITEXT,
  status         TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','converted','credited')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- UPDATED_AT trigger
-- ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

DO $$ BEGIN
  CREATE TRIGGER users_updated_at    BEFORE UPDATE ON users    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION set_updated_at();
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE TRIGGER links_updated_at    BEFORE UPDATE ON links    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
