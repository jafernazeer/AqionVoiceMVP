-- 005_lead_status.sql
-- AqionVox CRM: Lead pipeline with status transitions and booking state

CREATE TABLE IF NOT EXISTS leads (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id          UUID NOT NULL,
    contact_id          UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,

    -- Pipeline state
    status              TEXT NOT NULL DEFAULT 'new',         -- new | contacted | qualified | meeting_booked | converted | lost
    score               INTEGER DEFAULT 0,                   -- 0-100 lead score
    priority            TEXT DEFAULT 'medium',               -- low | medium | high | urgent

    -- Source tracking
    source_channel      TEXT,                                -- voice_ai | whatsapp | web
    source_campaign     TEXT,
    first_interaction   TIMESTAMPTZ DEFAULT now(),
    last_interaction    TIMESTAMPTZ DEFAULT now(),

    -- Booking state
    booking_status      TEXT,                                -- pending | confirmed | completed | cancelled | rescheduled
    booking_datetime    TIMESTAMPTZ,
    booking_type        TEXT,                                -- demo | consultation | follow_up
    booking_notes       TEXT,

    -- Assignment
    assigned_agent      TEXT,                                -- AI agent or human
    assigned_human      TEXT,                                -- human rep if escalated

    -- AI insights
    intent_summary      TEXT,
    next_action         TEXT,
    ai_recommendation   TEXT,

    metadata            JSONB DEFAULT '{}',
    created_at          TIMESTAMPTZ DEFAULT now(),
    updated_at          TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_leads_company  ON leads(company_id);
CREATE INDEX idx_leads_contact  ON leads(contact_id);
CREATE INDEX idx_leads_status   ON leads(status);
CREATE INDEX idx_leads_priority ON leads(priority);
