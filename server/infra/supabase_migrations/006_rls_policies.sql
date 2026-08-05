-- 006_rls_policies.sql
-- AqionVox CRM: Row-Level Security for multi-tenant isolation
-- Each customer (company) can only see their own data.

-- Enable RLS on all tables
ALTER TABLE contacts          ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations     ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_events       ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads             ENABLE ROW LEVEL SECURITY;

-- ─── Contacts ─────────────────────────────────────────────────────────────────
CREATE POLICY contacts_tenant_isolation ON contacts
    USING (company_id = (auth.jwt() ->> 'company_id')::UUID);

CREATE POLICY contacts_insert ON contacts
    FOR INSERT WITH CHECK (company_id = (auth.jwt() ->> 'company_id')::UUID);

-- ─── Conversations ────────────────────────────────────────────────────────────
CREATE POLICY conversations_tenant_isolation ON conversations
    USING (company_id = (auth.jwt() ->> 'company_id')::UUID);

CREATE POLICY conversations_insert ON conversations
    FOR INSERT WITH CHECK (company_id = (auth.jwt() ->> 'company_id')::UUID);

-- ─── Call Events ──────────────────────────────────────────────────────────────
CREATE POLICY call_events_tenant_isolation ON call_events
    USING (company_id = (auth.jwt() ->> 'company_id')::UUID);

CREATE POLICY call_events_insert ON call_events
    FOR INSERT WITH CHECK (company_id = (auth.jwt() ->> 'company_id')::UUID);

-- ─── WhatsApp Messages ───────────────────────────────────────────────────────
CREATE POLICY wa_messages_tenant_isolation ON whatsapp_messages
    USING (company_id = (auth.jwt() ->> 'company_id')::UUID);

CREATE POLICY wa_messages_insert ON whatsapp_messages
    FOR INSERT WITH CHECK (company_id = (auth.jwt() ->> 'company_id')::UUID);

-- ─── Leads ────────────────────────────────────────────────────────────────────
CREATE POLICY leads_tenant_isolation ON leads
    USING (company_id = (auth.jwt() ->> 'company_id')::UUID);

CREATE POLICY leads_insert ON leads
    FOR INSERT WITH CHECK (company_id = (auth.jwt() ->> 'company_id')::UUID);

-- ─── Service role bypass (for webhooks and server-side operations) ─────────────
-- The service_role key bypasses RLS by default in Supabase.
-- Webhook ingestion endpoints use service_role to insert across tenants.
