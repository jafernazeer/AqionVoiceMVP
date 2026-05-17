# AqionVox — Production Implementation Plan
**Version 2.0 | May 2026**  
**Target: 500 AI Voice Calls/month + 500 WhatsApp Conversations/month**  
**Currency: USD · INR (₹84/$1) · AED (AED 3.67/$1)**

---

## 1. Executive Summary

AqionVox is a multi-channel AI conversational platform combining voice calling (Arabic/English/Hindi/Malayalam/Tamil), WhatsApp automation, lead capture, appointment booking, and a unified CRM. This document covers every integration required to move from MVP dashboard to a production-ready customer deployment, with per-integration pricing in USD, INR, and AED at 500 calls + 500 WhatsApp conversations per month — plus a per-call cost model for usage-based customer billing.

**Estimated Total Infrastructure Cost: ~$389/month | ₹32,659/month | AED 1,427/month**

---

## 2. TTS Provider Decision: Azure over ElevenLabs

ElevenLabs is the industry standard for voice cloning quality but is **62× more expensive** than Azure Neural TTS for the language set required (Arabic, Hindi, Malayalam, Tamil, Indian English). Azure Neural TTS has native Microsoft voices for all five languages at production quality — sufficient for business AI agents without custom voice cloning.

| Provider | Price/1M chars | 300K chars/month | Arabic Gulf | Hindi | Malayalam | Tamil | Indian English |
|----------|---------------|-----------------|-------------|-------|-----------|-------|----------------|
| **ElevenLabs** | $300 | **$82** | ✅ Custom | ✅ | ✅ | ✅ | ✅ |
| **Azure Neural TTS** ✅ | $16 | **$4.80** | ✅ FatimaNeural | ✅ SwaraNeural | ✅ SobhanaNeural | ✅ PallaviNeural | ✅ NeerjaNeural |
| Google Cloud TTS | $16 | $4.80 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Amazon Polly | $16 | $4.80 | ⚠️ Standard only | ✅ | ❌ | ⚠️ | ✅ |

**Recommendation: Azure Cognitive Services Neural TTS**
- Saves **$77.20/month | ₹6,485/month | AED 283/month**
- All 5 languages with neural quality voices
- Native VAPI.ai integration
- Microsoft SLA (99.9% uptime)

**Azure Voice Roster:**
| Language | Voice Name | Style |
|----------|-----------|-------|
| Arabic (UAE Gulf) | `ar-AE-FatimaNeural` | Warm, professional |
| Arabic (Saudi) | `ar-SA-ZariyahNeural` | Formal |
| Hindi | `hi-IN-SwaraNeural` | Friendly |
| Malayalam | `ml-IN-SobhanaNeural` | Clear |
| Tamil | `ta-IN-PallaviNeural` | Natural |
| Indian English | `en-IN-NeerjaNeural` | Professional |
| British English | `en-GB-SoniaNeural` | Premium |

---

## 3. Integration Stack — Full Detail

---

### 3.1 VAPI.ai — Voice AI Infrastructure

**What it does:** Orchestrates the entire AI voice call lifecycle. Manages call routing, turn-taking, LLM connection, STT/TTS pipeline, WebSocket audio streaming, and call recording.

**Setup required:**
- Create VAPI account, generate API keys
- Configure AI assistants per language/dialect using Azure TTS voices
- Set system prompts per business use case (support, lead qualification, booking)
- Connect Twilio phone numbers to VAPI
- Configure call recording + webhook events
- Set up escalation flows to human agent

| Component | USD/month | INR/month | AED/month |
|-----------|-----------|-----------|-----------|
| VAPI platform (2,000 min × $0.05) | $100 | ₹8,400 | AED 367 |
| Recording storage (2,000 min × $0.002) | $4 | ₹336 | AED 15 |
| **VAPI Total** | **$104** | **₹8,736** | **AED 382** |

---

### 3.2 Twilio — Telephony / SIP Trunk

**What it does:** Phone numbers, PSTN bridging, SIP trunking. All physical calls go through Twilio. UAE DID numbers (+971) provisioned here.

**Setup required:**
- Twilio account + business identity verification
- Purchase UAE local number(s): +971 4 XXX XXXX
- SIP trunk → VAPI.ai connection
- Inbound/outbound call routing rules
- Elastic SIP trunk for concurrent capacity

| Component | USD/month | INR/month | AED/month |
|-----------|-----------|-----------|-----------|
| UAE DID number rental | $5 | ₹420 | AED 18 |
| Inbound (250 calls × 4 min × $0.013) | $13 | ₹1,092 | AED 48 |
| Outbound UAE (250 calls × 4 min × $0.022) | $22 | ₹1,848 | AED 81 |
| **Twilio Total** | **$40** | **₹3,360** | **AED 147** |

---

### 3.3 OpenAI GPT-4o — Language Model

**What it does:** AI reasoning — understanding intent, generating responses, extracting leads, triggering booking, escalation decisions. Powers both voice calls and WhatsApp AI.

**Setup required:**
- OpenAI API key (Tier 2+ for rate limits)
- System prompts per use case
- Function calling: `book_appointment()`, `qualify_lead()`, `escalate_to_human()`
- GPT-4o mini routing for simple FAQs (10× cheaper)

| Usage | Tokens | USD/month | INR/month | AED/month |
|-------|--------|-----------|-----------|-----------|
| Voice calls (800 tok/min × 2,000 min) | 1.6M | $20 | ₹1,680 | AED 73 |
| WhatsApp (500 tok/conv × 500 convs) | 250K | $4 | ₹336 | AED 15 |
| Embeddings / knowledge base | ~20M | $2 | ₹168 | AED 7 |
| **OpenAI Total** | | **$26** | **₹2,184** | **AED 95** |

---

### 3.4 Deepgram — Speech-to-Text (STT)

**What it does:** Real-time transcription of customer speech. Arabic dialects, English (Indian/British), Hindi, Malayalam, Tamil. Sub-300ms latency.

**Setup required:**
- Deepgram API key
- Language models: `ar`, `en-IN`, `hi`, `ml`, `ta` per call
- Confidence threshold fallback (retry <0.7)
- Streaming interim results for natural conversation

| Component | USD/month | INR/month | AED/month |
|-----------|-----------|-----------|-----------|
| Nova-2 (2,000 min × $0.0059) | $11.80 | ₹991 | AED 43 |
| **Deepgram Total** | **$12** | **₹1,008** | **AED 44** |

---

### 3.5 Azure Cognitive Services — Text-to-Speech (TTS)

**What it does:** Neural TTS for Arabic, Hindi, Malayalam, Tamil, and Indian English voices. Replaces ElevenLabs at 1/62nd the cost.

**Setup required:**
- Azure account, Cognitive Services resource (East US or Southeast Asia for low latency)
- Configure SSML per voice: prosody, speaking rate, emphasis for natural delivery
- Cache common phrases (greetings, holds, confirmations) → reduce API calls 30%
- VAPI.ai TTS provider → set to Azure endpoint
- Phrase caching strategy: top-50 responses stored locally

| Component | USD/month | INR/month | AED/month |
|-----------|-----------|-----------|-----------|
| Neural TTS (300K chars × $0.016/1K) | $4.80 | ₹403 | AED 18 |
| **Azure TTS Total** | **$4.80** | **₹403** | **AED 18** |

**Savings vs ElevenLabs: $77.20/month | ₹6,485/month | AED 283/month**

---

### 3.6 Meta WhatsApp Business API

**What it does:** Send/receive WhatsApp messages, templates, interactive buttons, campaigns, bot replies.

**Setup required:**
- Meta Business Manager + WABA approval (UAE trade license required)
- Phone number verification (+971)
- Message templates approved (24–72h per template)
- Webhook: incoming → AqionVox backend → AI → reply
- Opt-in/opt-out compliance flow

| Category | Rate/conv | 500 convs | INR | AED |
|----------|-----------|-----------|-----|-----|
| Service (user-initiated, 200) | $0.005 | $1.00 | ₹84 | AED 3.7 |
| Utility (business, 200) | $0.0079 | $1.58 | ₹133 | AED 5.8 |
| Marketing (100) | $0.0279 | $2.79 | ₹234 | AED 10.2 |
| **WhatsApp API Total** | | **$5.37** | **₹451** | **AED 19.7** |

---

### 3.7 Cal.com — Appointment Scheduling

**What it does:** AI-triggered appointment booking, calendar sync, video links, reminders.

| Plan | USD/month | INR/month | AED/month |
|------|-----------|-----------|-----------|
| Teams (3 users) | $36 | ₹3,024 | AED 132 |

---

### 3.8 n8n.io — Workflow Automation

**What it does:** Post-call WhatsApp follow-up, missed call recovery, daily digests, CRM sync, reminder sequences.

| Plan | USD/month | INR/month | AED/month |
|------|-----------|-----------|-----------|
| Starter (5K executions) | $20 | ₹1,680 | AED 73 |

---

### 3.9 Infrastructure (DigitalOcean)

| Component | USD/month | INR/month | AED/month |
|-----------|-----------|-----------|-----------|
| App server (4 vCPU / 8GB) | $48 | ₹4,032 | AED 176 |
| Managed PostgreSQL | $15 | ₹1,260 | AED 55 |
| Managed Redis | $15 | ₹1,260 | AED 55 |
| Spaces storage + CDN | $6 | ₹504 | AED 22 |
| **Infrastructure Total** | **$84** | **₹7,056** | **AED 308** |

---

## 4. Complete Cost Summary

### Monthly Cost at 500 Calls + 500 WhatsApp Conversations

| Integration | USD/month | INR/month | AED/month |
|-------------|-----------|-----------|-----------|
| VAPI.ai | $104 | ₹8,736 | AED 382 |
| Twilio | $40 | ₹3,360 | AED 147 |
| OpenAI GPT-4o | $26 | ₹2,184 | AED 95 |
| Deepgram STT | $12 | ₹1,008 | AED 44 |
| **Azure TTS** (was ElevenLabs $82) | **$4.80** | **₹403** | **AED 18** |
| Meta WhatsApp API | $5.37 | ₹451 | AED 20 |
| Cal.com | $36 | ₹3,024 | AED 132 |
| n8n.io | $20 | ₹1,680 | AED 73 |
| Pusher (real-time) | $0 | ₹0 | AED 0 |
| DigitalOcean | $84 | ₹7,056 | AED 308 |
| Email (Resend) | $0 | ₹0 | AED 0 |
| **TOTAL** | **$332** | **₹27,902** | **AED 1,219** |

> **ElevenLabs savings:** $77.20/month | ₹6,485/month | AED 283/month

---

### Cost Scaling Projection

| Volume | Calls | WA Convs | USD/month | INR/month | AED/month |
|--------|-------|---------|-----------|-----------|-----------|
| Starter | 200 | 200 | ~$220 | ~₹18,480 | ~AED 807 |
| **Current MVP** | **500** | **500** | **~$332** | **~₹27,900** | **~AED 1,219** |
| Growth | 1,000 | 1,000 | ~$580 | ~₹48,720 | ~AED 2,129 |
| Professional | 2,500 | 2,500 | ~$1,280 | ~₹1,07,520 | ~AED 4,698 |

---

## 5. Per-Call Voice Pipeline Pricing

### Cost Breakdown Per Call (4 min average)

| Component | Rate | Per Call (USD) | Per Call (INR) | Per Call (AED) |
|-----------|------|----------------|----------------|----------------|
| VAPI.ai platform | $0.05/min | $0.2000 | ₹16.80 | AED 0.734 |
| Twilio telephony | $0.018/min (blended) | $0.0720 | ₹6.05 | AED 0.264 |
| Deepgram STT | $0.0059/min | $0.0236 | ₹1.98 | AED 0.087 |
| Azure TTS | 600 chars/call × $0.016/1K | $0.0096 | ₹0.81 | AED 0.035 |
| OpenAI GPT-4o | 3,200 tokens × $0.009/1K (blended) | $0.0288 | ₹2.42 | AED 0.106 |
| **Total cost per call** | | **$0.334** | **₹28.06** | **AED 1.226** |

---

### Customer Billing Models

#### Option A — Per-Call Billing (Recommended)

| Tier | Calls included | Charge/call | USD | INR | AED |
|------|---------------|-------------|-----|-----|-----|
| Pay-as-you-go | None (pure usage) | 67% margin | $1.00/call | ₹84/call | AED 3.67/call |
| Starter bundle | 100 calls | 55% margin | $0.75/call | ₹63/call | AED 2.75/call |
| Growth bundle | 500 calls | 50% margin | $0.67/call | ₹56/call | AED 2.46/call |
| Professional | 2,000 calls | 45% margin | $0.60/call | ₹50/call | AED 2.20/call |
| Enterprise | 5,000+ calls | 40% margin | $0.56/call | ₹47/call | AED 2.05/call |

*Overage calls billed at pay-as-you-go rate.*

#### Option B — Hybrid (Monthly Base + Per-Call Overage)

| Plan | Base Fee | Included Calls | Overage/call |
|------|----------|---------------|--------------|
| Starter | AED 499/month (₹11,400) | 100 calls | AED 3.00 |
| Professional | AED 1,499/month (₹34,300) | 500 calls | AED 2.50 |
| Enterprise | AED 3,499/month (₹80,100) | 2,000 calls | AED 2.00 |

#### Option C — All-Inclusive Monthly (Current Dashboard Model)

| Plan | AED/month | INR/month | Calls included | WA included |
|------|-----------|-----------|---------------|-------------|
| Starter | AED 999 | ₹22,900 | 200 | 200 |
| Professional | AED 2,999 | ₹68,700 | 500 | 500 |
| Enterprise | AED 7,999 | ₹1,83,200 | 2,000 | 2,000 |

---

### Per-Call P&L at Each Billing Option

**At 500 calls/month — Option A Growth Bundle (AED 2.46/call):**

| | AED | INR | USD |
|-|-----|-----|-----|
| Revenue (500 × AED 2.46) | AED 1,230 | ₹28,200 | $335 |
| Voice pipeline cost | AED 613 | ₹14,050 | $167 |
| Fixed infra share | AED 381 | ₹8,740 | $104 |
| **Gross profit** | **AED 236** | **₹5,410** | **$64** |
| **Margin** | **19%** | | |

**At 500 calls/month — Option B Professional (AED 1,499/month):**

| | AED | INR | USD |
|-|-----|-----|-----|
| Revenue | AED 1,499 | ₹34,300 | $408 |
| Voice pipeline cost | AED 613 | ₹14,050 | $167 |
| Fixed infra share | AED 381 | ₹8,740 | $104 |
| **Gross profit** | **AED 505** | **₹11,560** | **$137** |
| **Margin** | **34%** | | |

---

## 6. Implementation Phases

### Phase 1 — Core Infrastructure (Week 1–2)

- [ ] Provision DigitalOcean server, managed DB, Redis
- [ ] Deploy API backend (Laravel/Node)
- [ ] Deploy React dashboard (Vite build + CDN)
- [ ] Configure domain, SSL, CI/CD pipeline
- [ ] PostgreSQL schema: leads, calls, conversations, meetings, campaigns
- [ ] Redis queue workers for webhook processing

### Phase 2 — Voice AI Pipeline (Week 2–3)

- [ ] VAPI.ai account + API key setup
- [ ] Twilio: purchase UAE +971 number, configure SIP trunk → VAPI
- [ ] **Azure TTS:** provision Cognitive Services resource, configure all 7 voices
- [ ] Deepgram: configure language models (ar, en-IN, hi, ml, ta)
- [ ] OpenAI: system prompts, function calling schema, fallback to GPT-4o mini
- [ ] End-to-end test: dial → STT → GPT-4o → Azure TTS → audio response
- [ ] VAPI webhook → backend → lead creation, call logging

### Phase 3 — WhatsApp Automation (Week 3–4)

- [ ] Meta Business Manager verification (submit UAE trade license — do Week 1)
- [ ] WABA phone number registration and approval
- [ ] Message templates: submit 5–10 core templates for approval
- [ ] Webhook: incoming → AI response → send via Meta API
- [ ] Bot reply engine: keyword matching + GPT-4o fallback
- [ ] Campaign system: bulk send + delivery/read tracking
- [ ] Opt-in / opt-out compliance handler

### Phase 4 — Booking, CRM & Automation (Week 4–5)

- [ ] Cal.com: event types, calendar sync, API key
- [ ] AI booking: intent detection in call/WA → `book_appointment()` call
- [ ] Booking confirmation → automatic WhatsApp message
- [ ] n8n: missed-call recovery flow (call.ended with no answer → WA within 5 min)
- [ ] n8n: daily digest email to account owner
- [ ] n8n: meeting reminder (24h + 1h before)

### Phase 5 — Dashboard Live Data (Week 5–6)

- [ ] Connect React dashboard to live API endpoints
- [ ] Pusher: real-time events (call status, new lead, WA message)
- [ ] Lead scoring: intent + engagement + profile weighted model
- [ ] Conversation timeline: unified voice + WA + meeting per lead
- [ ] Analytics: call transcripts, delivery rates, campaign performance
- [ ] Billing usage tracking: per-call counter for invoicing

### Phase 6 — QA & Launch (Week 7–8)

- [ ] Load test: 50 concurrent calls
- [ ] Arabic voice quality review (native Gulf Arabic speaker)
- [ ] WhatsApp compliance audit
- [ ] Security: API key rotation policy, webhook signature verification
- [ ] Monitoring: uptime alerts, Sentry error tracking, cost alerts per service
- [ ] Customer onboarding: training, SOPs, demo walkthrough
- [ ] Go-live: soft launch 10% traffic → full cutover

---

## 7. Azure TTS Setup Guide

```bash
# 1. Create Azure resource
az cognitiveservices account create \
  --name aqionvox-tts \
  --resource-group aqionvox-prod \
  --kind SpeechServices \
  --sku S0 \
  --location eastus

# 2. Get API key
az cognitiveservices account keys list \
  --name aqionvox-tts \
  --resource-group aqionvox-prod

# 3. SSML example for Gulf Arabic
# <speak version="1.0" xml:lang="ar-AE">
#   <voice name="ar-AE-FatimaNeural">
#     <prosody rate="0.95" pitch="+2Hz">
#       مرحباً، كيف يمكنني مساعدتك اليوم؟
#     </prosody>
#   </voice>
# </speak>
```

**VAPI.ai Azure TTS config:**
```json
{
  "provider": "azure",
  "voice": "ar-AE-FatimaNeural",
  "region": "eastus",
  "apiKey": "{{AZURE_TTS_KEY}}"
}
```

---

## 8. Regulatory & Compliance (UAE)

| Requirement | Action |
|-------------|--------|
| UAE TDRA call disclosure | 5-sec audio before AI call begins |
| WhatsApp opt-in mandate | Consent before first outbound message |
| PDPL data residency | UAE region servers (DO AMS3 or Azure UAE North) |
| Meta WABA verification | UAE trade license + utility bill |
| Twilio number verification | Business registration documents |
| Call recording retention | 90-day default, configurable per client |

---

## 9. Key Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Meta WABA approval delay (2–10 days) | Submit Week 1 — blocks all WA features |
| Arabic STT accuracy <85% | Deepgram confidence fallback → human escalation |
| Azure TTS Arabic quality vs ElevenLabs | A/B test; upgrade specific voices to ElevenLabs selectively |
| VAPI rate limits | Pre-provision Twilio SIP: 50 concurrent channels |
| OpenAI latency spikes | GPT-4o mini for intent routing; GPT-4o for complex responses |
| Cost overrun at scale | Set hard spending caps in VAPI + Azure + OpenAI consoles |

---

## 10. Vendor Contacts

| Service | URL | Support |
|---------|-----|---------|
| VAPI.ai | vapi.ai | Discord + email |
| Twilio | twilio.com | 24/7 (paid plans) |
| Azure TTS | azure.microsoft.com/en-us/products/ai-services/text-to-speech | Portal + tickets |
| Meta WhatsApp | business.whatsapp.com | Portal |
| Deepgram | deepgram.com | Discord + Slack |
| Cal.com | cal.com | Community + email |
| n8n.io | n8n.io | Community forum |
| DigitalOcean | digitalocean.com | 24/7 chat + tickets |

---

*AqionVox Implementation Plan v2.0 — AqionLabs. Exchange rates: ₹84/$1 · AED 3.67/$1. Pricing current May 2026.*
