-- 004_whatsapp_logs.sql
-- AqionVox CRM: WhatsApp message logs with delivery tracking

CREATE TABLE IF NOT EXISTS whatsapp_messages (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id          UUID NOT NULL,
    conversation_id     UUID REFERENCES conversations(id) ON DELETE SET NULL,
    contact_id          UUID REFERENCES contacts(id) ON DELETE SET NULL,

    -- Message metadata
    direction           TEXT NOT NULL DEFAULT 'inbound',     -- inbound | outbound
    message_type        TEXT NOT NULL DEFAULT 'text',        -- text | template | image | document | audio
    content             TEXT,
    template_name       TEXT,                                -- if sent via template
    template_params     JSONB DEFAULT '{}',

    -- Provider tracking
    provider            TEXT DEFAULT 'unifonic',             -- unifonic | 360dialog | meta_direct
    provider_message_id TEXT,                                -- vendor's message ID
    sender_phone        TEXT,
    recipient_phone     TEXT,

    -- Delivery status
    status              TEXT DEFAULT 'sent',                 -- sent | delivered | read | failed | pending
    status_updated_at   TIMESTAMPTZ,
    error_code          TEXT,
    error_message       TEXT,

    -- Automation
    triggered_by        TEXT,                                -- workflow_id | manual | ai_agent
    idempotency_key     TEXT UNIQUE,                         -- prevent duplicate sends

    metadata            JSONB DEFAULT '{}',
    created_at          TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_wa_company     ON whatsapp_messages(company_id);
CREATE INDEX idx_wa_contact     ON whatsapp_messages(contact_id);
CREATE INDEX idx_wa_status      ON whatsapp_messages(status);
CREATE INDEX idx_wa_provider_id ON whatsapp_messages(provider_message_id);
CREATE INDEX idx_wa_idempotency ON whatsapp_messages(idempotency_key);
