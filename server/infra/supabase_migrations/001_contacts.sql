-- 001_contacts.sql
-- AqionVox CRM: Contacts table with UAE phone format
-- Supports multi-tenant isolation via company_id

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS contacts (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL,                          -- tenant isolation
    full_name       TEXT NOT NULL,
    phone           TEXT,                                    -- E.164 format (+971...)
    email           TEXT,
    source          TEXT DEFAULT 'voice_ai',                -- voice_ai | whatsapp | web | manual
    language_pref   TEXT DEFAULT 'ar',                      -- ar | en | mixed
    vertical        TEXT,                                    -- clinic | realestate | concierge | support
    tags            TEXT[] DEFAULT '{}',
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ DEFAULT now(),
    updated_at      TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_contacts_company ON contacts(company_id);
CREATE INDEX idx_contacts_phone   ON contacts(phone);
