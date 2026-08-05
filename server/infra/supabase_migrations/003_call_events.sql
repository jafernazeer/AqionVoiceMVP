-- 003_call_events.sql
-- AqionVox CRM: Call lifecycle events (ring → answer → transcript → recording → summary)

CREATE TABLE IF NOT EXISTS call_events (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id          UUID NOT NULL,
    conversation_id     UUID REFERENCES conversations(id) ON DELETE SET NULL,
    contact_id          UUID REFERENCES contacts(id) ON DELETE SET NULL,

    -- Call metadata
    direction           TEXT NOT NULL DEFAULT 'inbound',     -- inbound | outbound
    status              TEXT NOT NULL DEFAULT 'ringing',     -- ringing | in-progress | completed | missed | failed
    caller_phone        TEXT,                                -- E.164 format
    agent_id            TEXT,                                -- Retell/Vapi agent ID
    sip_trunk           TEXT,                                -- SIP trunk identifier

    -- Timing
    started_at          TIMESTAMPTZ DEFAULT now(),
    answered_at         TIMESTAMPTZ,
    ended_at            TIMESTAMPTZ,
    duration_seconds    INTEGER DEFAULT 0,

    -- AI outputs
    transcript          TEXT,
    transcript_segments JSONB DEFAULT '[]',                  -- [{speaker, text, start, end}]
    summary             TEXT,                                -- AI-generated call summary
    intent              TEXT,                                -- booking | inquiry | complaint | escalation
    sentiment           TEXT,                                -- positive | neutral | negative
    confidence_score    REAL,                                -- 0.0 – 1.0

    -- Recording
    recording_url       TEXT,                                -- Signed S3 URL
    recording_bucket    TEXT,
    recording_key       TEXT,

    -- Retell-specific
    retell_call_id      TEXT,
    retell_end_report   JSONB DEFAULT '{}',

    -- Escalation
    escalated           BOOLEAN DEFAULT FALSE,
    escalation_reason   TEXT,

    metadata            JSONB DEFAULT '{}',
    created_at          TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_call_events_company    ON call_events(company_id);
CREATE INDEX idx_call_events_contact    ON call_events(contact_id);
CREATE INDEX idx_call_events_status     ON call_events(status);
CREATE INDEX idx_call_events_started    ON call_events(started_at DESC);
CREATE INDEX idx_call_events_retell     ON call_events(retell_call_id);
