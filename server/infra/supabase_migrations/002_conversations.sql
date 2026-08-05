-- 002_conversations.sql
-- AqionVox CRM: Conversation threads linking contacts to interactions

CREATE TABLE IF NOT EXISTS conversations (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL,
    contact_id      UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    channel         TEXT NOT NULL DEFAULT 'voice',          -- voice | whatsapp | web_chat
    status          TEXT NOT NULL DEFAULT 'active',         -- active | resolved | escalated | archived
    started_at      TIMESTAMPTZ DEFAULT now(),
    ended_at        TIMESTAMPTZ,
    summary         TEXT,                                    -- AI-generated conversation summary
    sentiment       TEXT,                                    -- positive | neutral | negative
    escalated_to    TEXT,                                    -- human agent name/ID if escalated
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_conversations_company ON conversations(company_id);
CREATE INDEX idx_conversations_contact ON conversations(contact_id);
CREATE INDEX idx_conversations_status  ON conversations(status);
