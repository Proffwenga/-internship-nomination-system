-- Internship Nomination System — PostgreSQL schema
-- Safe to re-run: every statement uses IF NOT EXISTS, so running this again
-- against an already-set-up database only adds what's missing (e.g. the
-- users table added when account-based login was introduced).

CREATE TABLE IF NOT EXISTS institutions (
  id                        SERIAL PRIMARY KEY,
  name                      TEXT NOT NULL UNIQUE,
  officer_name              TEXT NOT NULL,
  officer_email             TEXT,
  officer_phone             TEXT,
  declaration_final_year    BOOLEAN NOT NULL DEFAULT false,
  declaration_availability  BOOLEAN NOT NULL DEFAULT false,
  declaration_unpaid        BOOLEAN NOT NULL DEFAULT false,
  interview_status          TEXT NOT NULL DEFAULT 'Not Started',
  notes                     TEXT,
  submitted_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at                TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS students (
  id                 SERIAL PRIMARY KEY,
  institution_id     INTEGER NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  full_name          TEXT NOT NULL,
  gender             TEXT,
  national_id        TEXT,
  phone              TEXT,
  email              TEXT,
  year_of_study      TEXT,
  department         TEXT,
  area_of_interest   TEXT,
  vernacular         BOOLEAN NOT NULL DEFAULT false,
  cv_filename        TEXT,
  cv_mimetype        TEXT,
  cv_data            BYTEA,
  cv_size_bytes      INTEGER,
  interview_outcome  TEXT NOT NULL DEFAULT 'Pending',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_students_institution ON students(institution_id);
CREATE INDEX IF NOT EXISTS idx_institutions_name_lower ON institutions (lower(name));

-- Individual login accounts. 'facilitator' = placement officer at a partner
-- institution (self-registers); 'hr' and 'admin' are created by an existing
-- admin. 'admin' can additionally manage other accounts.
CREATE TABLE IF NOT EXISTS users (
  id                           SERIAL PRIMARY KEY,
  email                        TEXT NOT NULL UNIQUE,
  password_hash                TEXT NOT NULL,
  role                         TEXT NOT NULL CHECK (role IN ('admin','hr','facilitator')),
  full_name                    TEXT NOT NULL,
  institution_name             TEXT,
  phone                        TEXT,
  is_active                    BOOLEAN NOT NULL DEFAULT true,
  email_verified               BOOLEAN NOT NULL DEFAULT false,
  verification_token           TEXT,
  verification_token_expires   TIMESTAMPTZ,
  reset_token                  TEXT,
  reset_token_expires          TIMESTAMPTZ,
  created_at                   TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_login_at                TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_users_email_lower ON users (lower(email));

-- Dean / Head of Department contact for the institution, and the fourth
-- declaration (code of conduct). Added via ALTER so this is safe to re-run
-- against a database that already has the institutions table.
ALTER TABLE institutions ADD COLUMN IF NOT EXISTS hod_name TEXT;
ALTER TABLE institutions ADD COLUMN IF NOT EXISTS hod_title TEXT;
ALTER TABLE institutions ADD COLUMN IF NOT EXISTS hod_phone TEXT;
ALTER TABLE institutions ADD COLUMN IF NOT EXISTS hod_email TEXT;
ALTER TABLE institutions ADD COLUMN IF NOT EXISTS declaration_code_of_conduct BOOLEAN NOT NULL DEFAULT false;

-- Course undertaken by the student, and the specific vernacular language
-- (when applicable), added the same way.
ALTER TABLE students ADD COLUMN IF NOT EXISTS course TEXT;
ALTER TABLE students ADD COLUMN IF NOT EXISTS vernacular_language TEXT;

-- ============================================================================
-- Phase 1: cohorts + status pipeline
-- ============================================================================
-- Each intake (Sep-Dec 2026, Jan-Apr 2027, ...) is now its own row instead of
-- the old behaviour where a new submission from the same institution silently
-- deleted the previous one. Exactly one cohort is "active" at a time — that's
-- the one facilitators submit into and HR sees by default.
CREATE TABLE IF NOT EXISTS cohorts (
  id                  SERIAL PRIMARY KEY,
  name                TEXT NOT NULL UNIQUE,
  nomination_deadline DATE NOT NULL,
  interview_date      DATE NOT NULL,
  is_active           BOOLEAN NOT NULL DEFAULT false,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed the cohort that was previously hardcoded, so existing data has
-- somewhere to attach to. Safe to re-run — only inserts if it's missing.
INSERT INTO cohorts (name, nomination_deadline, interview_date, is_active)
SELECT 'September–December 2026', '2026-07-25'::date, '2026-08-07'::date, true
WHERE NOT EXISTS (SELECT 1 FROM cohorts WHERE name = 'September–December 2026');

ALTER TABLE institutions ADD COLUMN IF NOT EXISTS cohort_id INTEGER REFERENCES cohorts(id);

-- Backfill any institution rows that predate cohorts onto the active one.
UPDATE institutions SET cohort_id = (SELECT id FROM cohorts WHERE is_active = true LIMIT 1)
WHERE cohort_id IS NULL;

-- An institution name only needs to be unique *within* a cohort now, not
-- globally — that's what lets the same institution take part in every intake
-- without colliding with its own history.
ALTER TABLE institutions DROP CONSTRAINT IF EXISTS institutions_name_key;

-- DROP + ADD (rather than a conditional PL/pgSQL block) keeps this file plain
-- SQL, safe to re-run every time: dropping a constraint that isn't there is
-- a harmless no-op.
ALTER TABLE institutions DROP CONSTRAINT IF EXISTS institutions_name_cohort_key;
ALTER TABLE institutions ADD CONSTRAINT institutions_name_cohort_key UNIQUE (name, cohort_id);

-- Student status pipeline: the old free-text interview_outcome only ever held
-- 'Pending', 'Shortlisted', or 'Not Shortlisted' in practice (that's all the
-- dashboard dropdown offered). Map those onto the new pipeline, then lock the
-- column down to a fixed set of stages.
UPDATE students SET interview_outcome = 'Applied' WHERE interview_outcome = 'Pending';
UPDATE students SET interview_outcome = 'Declined' WHERE interview_outcome = 'Not Shortlisted';

ALTER TABLE students ALTER COLUMN interview_outcome SET DEFAULT 'Applied';

ALTER TABLE students DROP CONSTRAINT IF EXISTS students_interview_outcome_check;
ALTER TABLE students ADD CONSTRAINT students_interview_outcome_check
  CHECK (interview_outcome IN
    ('Applied','Shortlisted','Interviewed','Offered','Accepted','Declined','Placed'));

-- ============================================================================
-- Phase 2: interview scheduling, offer letters, status emails
-- ============================================================================
-- Interview details per student (date/time, venue, panel members) and a
-- timestamp for when an offer letter was last generated, so HR can see who's
-- already been sent one.
ALTER TABLE students ADD COLUMN IF NOT EXISTS interview_datetime TIMESTAMPTZ;
ALTER TABLE students ADD COLUMN IF NOT EXISTS interview_venue TEXT;
ALTER TABLE students ADD COLUMN IF NOT EXISTS interview_panel TEXT;
ALTER TABLE students ADD COLUMN IF NOT EXISTS offer_sent_at TIMESTAMPTZ;
