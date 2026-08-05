import { useState } from 'react'
import { useColors, useTheme } from '../theme'

type SettingTab = 'account' | 'api' | 'integrations' | 'voice' | 'notifications' | 'billing'

const tabs: { id: SettingTab; label: string; icon: string }[] = [
  { id: 'account',       label: 'Account',       icon: '👤' },
  { id: 'api',           label: 'API Keys',       icon: '🔑' },
  { id: 'integrations',  label: 'Integrations',   icon: '🔌' },
  { id: 'voice',         label: 'Voice AI',       icon: '🎙️' },
  { id: 'notifications', label: 'Notifications',  icon: '🔔' },
  { id: 'billing',       label: 'Billing',        icon: '💳' },
]

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  const C = useColors()
  return (
    <div onClick={() => onChange(!on)} style={{ width: 40, height: 22, borderRadius: 11, background: on ? C.acc : C.bdr, cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
      <div style={{ width: 16, height: 16, borderRadius: '50%', background: on ? 'white' : C.txt3, position: 'absolute', top: 3, left: on ? 21 : 3, transition: 'left 0.2s' }} />
    </div>
  )
}

function Row({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
  const C = useColors()
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: `1px solid ${C.bdr}` }}>
      <div>
        <div style={{ fontSize: 13, color: C.txt }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>{sub}</div>}
      </div>
      <div style={{ flexShrink: 0, marginLeft: 16 }}>{children}</div>
    </div>
  )
}

function Field({ label, value, type = 'text' }: { label: string; value: string; type?: string }) {
  const C = useColors()
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 11, color: C.txt3, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
      <input defaultValue={value} type={type} style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '9px 12px', color: C.txt, fontSize: 13, outline: 'none' }} />
    </div>
  )
}

export default function SettingsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const [tab, setTab] = useState<SettingTab>('account')
  const [showKey, setShowKey] = useState<Record<string, boolean>>({})
  const [notifs, setNotifs] = useState({ newLead: true, meetingBooked: true, callEscalated: true, callMissed: false, campaignComplete: true, dailyDigest: false })
  const [voiceSettings, setVoiceSettings] = useState({ silentMode: false, callRecording: true, transcription: true, autoFollowup: true })

  const apiKeys = [
    { name: 'Production API Key', key: 'aqv_prod_sk_9f3a2b1c...8e7d', created: 'Jan 15, 2026', lastUsed: '2h ago', scope: 'Full Access' },
    { name: 'Webhook Secret', key: 'aqv_whsec_4d5e6f7a...1b2c', created: 'Jan 15, 2026', lastUsed: 'Never', scope: 'Webhooks' },
    { name: 'Read-Only Key', key: 'aqv_ro_7h8i9j0k...3d4e', created: 'Feb 10, 2026', lastUsed: '1d ago', scope: 'Read Only' },
  ]

  const integrations = [
    { name: 'Aqion Voice Runtime', desc: 'Voice AI call orchestration', icon: '🎙️', status: 'connected', color: C.acc },
    { name: 'WhatsApp Business API', desc: 'Meta Cloud API — UAE number', icon: '💬', status: 'connected', color: C.acc },
    { name: 'Cal.com', desc: 'Appointment scheduling', icon: '📅', status: 'connected', color: C.acc },
    { name: 'Twilio SIP', desc: 'SIP trunk for PSTN bridging', icon: '📞', status: 'connected', color: C.acc },
    { name: 'OpenAI / GPT-4', desc: 'Language model for AI responses', icon: '🤖', status: 'connected', color: C.acc },
    { name: 'Deepgram', desc: 'Speech-to-text transcription', icon: '📝', status: 'connected', color: C.acc },
    { name: 'ElevenLabs', desc: 'Text-to-speech synthesis', icon: '🔊', status: 'connected', color: C.acc },
    { name: 'GoHighLevel', desc: 'CRM sync integration', icon: '🔗', status: 'disconnected', color: C.txt3 },
    { name: 'Shopify', desc: 'E-commerce order notifications', icon: '🛍️', status: 'disconnected', color: C.txt3 },
    { name: 'n8n.io', desc: 'Workflow automation engine', icon: '⚙️', status: 'connected', color: C.acc },
  ]

  return (
    <div style={{ display: 'flex', gap: 20, height: 'calc(100vh - 108px)' }}>
      {/* Tabs */}
      <div style={{ width: 180, display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', background: tab === t.id ? C.accD : 'transparent', color: tab === t.id ? C.acc : C.txt2, fontSize: 13, fontWeight: tab === t.id ? 600 : 400, textAlign: 'left', transition: 'all 0.15s' }}>
            <span>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* ACCOUNT */}
        {tab === 'account' && (
          <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '20px 24px', maxWidth: 620, boxShadow: C.shadowMd }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, marginBottom: 20 }}>Account Settings</div>
            <Field label="Business Name" value="AqionLabs Demo Account" />
            <Field label="Email" value="admin@aqionlabs.com" type="email" />
            <Field label="Phone" value="+971 4 XXX XXXX" />
            <Field label="Country" value="United Arab Emirates" />
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Timezone</div>
              <select style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '9px 12px', color: C.txt, fontSize: 13, outline: 'none', cursor: 'pointer' }}>
                <option>Asia/Dubai (UTC+4)</option>
                <option>Asia/Riyadh (UTC+3)</option>
                <option>Asia/Kuwait (UTC+3)</option>
              </select>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Default Language</div>
              <select style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '9px 12px', color: C.txt, fontSize: 13, outline: 'none', cursor: 'pointer' }}>
                <option>Arabic (Gulf / Emirati)</option>
                <option>English (British)</option>
                <option>English (Indian)</option>
                <option>Hindi</option>
                <option>Malayalam</option>
                <option>Tamil</option>
              </select>
            </div>
            <button style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 4 }}>Save Changes</button>
          </div>
        )}

        {/* API KEYS */}
        {tab === 'api' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.txt }}>API Keys</div>
              <button style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ Generate New Key</button>
            </div>
            <div style={{ background: C.orgD, border: `1px solid ${C.org}40`, borderRadius: 8, padding: '10px 14px', fontSize: 12, color: C.org, display: 'flex', gap: 8 }}>
              ⚠️ Keep your API keys secret. Do not expose them in client-side code or public repositories.
            </div>
            {apiKeys.map(k => (
              <div key={k.name} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '16px 18px', boxShadow: C.shadow }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{k.name}</div>
                    <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Created: {k.created} · Last used: {k.lastUsed}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ padding: '2px 8px', borderRadius: 5, fontSize: 10, fontWeight: 600, background: C.bluD, color: C.blu }}>{k.scope}</span>
                    <button onClick={() => setShowKey(p => ({ ...p, [k.name]: !p[k.name] }))} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>
                      {showKey[k.name] ? 'Hide' : 'Reveal'}
                    </button>
                    <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Copy</button>
                    <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: C.redD, color: C.red, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Revoke</button>
                  </div>
                </div>
                <div style={{ background: C.cardH, borderRadius: 7, padding: '8px 12px', fontFamily: 'monospace', fontSize: 12, color: showKey[k.name] ? C.acc : C.txt3, letterSpacing: showKey[k.name] ? '0' : '2px' }}>
                  {showKey[k.name] ? k.key.replace('...', '_xxxxxxxxxxxxxxxxxxxxxxxx') : '••••••••••••••••••••••••••••••••'}
                </div>
              </div>
            ))}
            <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '16px 18px', boxShadow: C.shadow }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.txt, marginBottom: 10 }}>Webhook Endpoint</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input defaultValue="https://yourapp.com/webhooks/aqionvox" style={{ flex: 1, background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 12px', color: C.txt, fontSize: 12, outline: 'none' }} />
                <button style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Save</button>
              </div>
              <div style={{ fontSize: 11, color: C.txt3, marginTop: 6 }}>Events: lead.created · lead.qualified · meeting.booked · call.completed · call.escalated</div>
            </div>
          </div>
        )}

        {/* INTEGRATIONS */}
        {tab === 'integrations' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt }}>Integrations</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {integrations.map(intg => (
                <div key={intg.name} style={{ background: C.card, border: `1px solid ${intg.status === 'connected' ? C.acc + '40' : C.bdr}`, borderRadius: 10, padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center', boxShadow: C.shadow }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: intg.status === 'connected' ? C.accD : C.cardH, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{intg.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{intg.name}</div>
                    <div style={{ fontSize: 11, color: C.txt3 }}>{intg.desc}</div>
                    <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: intg.color }} />
                      <span style={{ fontSize: 10, color: intg.color, fontWeight: 600, textTransform: 'capitalize' }}>{intg.status}</span>
                    </div>
                  </div>
                  <button style={{ padding: '5px 10px', borderRadius: 7, border: `1px solid ${intg.status === 'connected' ? C.bdr : C.acc}`, background: intg.status === 'connected' ? 'transparent' : C.accD, color: intg.status === 'connected' ? C.txt2 : C.acc, fontSize: 11, cursor: 'pointer', fontWeight: intg.status === 'connected' ? 400 : 600, flexShrink: 0 }}>
                    {intg.status === 'connected' ? 'Configure' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VOICE AI */}
        {tab === 'voice' && (
          <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '20px 24px', maxWidth: 580, boxShadow: C.shadowMd }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, marginBottom: 20 }}>Voice AI Settings</div>
            <Row label="Call Recording" sub="Record all AI calls for quality and compliance"><Toggle on={voiceSettings.callRecording} onChange={v => setVoiceSettings(p => ({ ...p, callRecording: v }))} /></Row>
            <Row label="Transcription" sub="Generate text transcripts for every call"><Toggle on={voiceSettings.transcription} onChange={v => setVoiceSettings(p => ({ ...p, transcription: v }))} /></Row>
            <Row label="Auto Follow-up" sub="Send WhatsApp message after missed calls automatically"><Toggle on={voiceSettings.autoFollowup} onChange={v => setVoiceSettings(p => ({ ...p, autoFollowup: v }))} /></Row>
            <Row label="Silent Hours Mode" sub="No outbound calls between 10PM – 8AM UAE time"><Toggle on={voiceSettings.silentMode} onChange={v => setVoiceSettings(p => ({ ...p, silentMode: v }))} /></Row>
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Primary AI Voice Agent Language</div>
              <select style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '9px 12px', color: C.txt, fontSize: 13, outline: 'none', cursor: 'pointer' }}>
                <option>Arabic — Gulf / Emirati (Fatima 🇦🇪)</option>
                <option>Arabic — Saudi Najdi (Nour 🇸🇦)</option>
                <option>Arabic — Kuwaiti (Maryam 🇰🇼)</option>
                <option>Arabic — Lebanese (Layla 🇱🇧)</option>
                <option>Arabic — Egyptian (Mohamed 🇪🇬)</option>
                <option>English — British (James 🇬🇧)</option>
                <option>English — Indian (Raj 🇮🇳)</option>
              </select>
            </div>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Max Concurrent Calls</div>
              <select style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '9px 12px', color: C.txt, fontSize: 13, outline: 'none', cursor: 'pointer' }}>
                <option>10 — Starter</option>
                <option>50 — Professional</option>
                <option>500 — Enterprise</option>
              </select>
            </div>
            <button style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 16 }}>Save Voice Settings</button>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {tab === 'notifications' && (
          <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '20px 24px', maxWidth: 580, boxShadow: C.shadowMd }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, marginBottom: 20 }}>Notification Preferences</div>
            <Row label="New Lead Captured" sub="Alert when AI captures a new lead"><Toggle on={notifs.newLead} onChange={v => setNotifs(p => ({ ...p, newLead: v }))} /></Row>
            <Row label="Meeting Booked" sub="Alert when AI books an appointment"><Toggle on={notifs.meetingBooked} onChange={v => setNotifs(p => ({ ...p, meetingBooked: v }))} /></Row>
            <Row label="Call Escalated" sub="Alert when AI transfers call to human agent"><Toggle on={notifs.callEscalated} onChange={v => setNotifs(p => ({ ...p, callEscalated: v }))} /></Row>
            <Row label="Missed Call Alert" sub="Alert when customer call goes unanswered"><Toggle on={notifs.callMissed} onChange={v => setNotifs(p => ({ ...p, callMissed: v }))} /></Row>
            <Row label="Campaign Complete" sub="Alert when broadcast campaign finishes"><Toggle on={notifs.campaignComplete} onChange={v => setNotifs(p => ({ ...p, campaignComplete: v }))} /></Row>
            <Row label="Daily Digest Email" sub="Daily summary of all AI activity"><Toggle on={notifs.dailyDigest} onChange={v => setNotifs(p => ({ ...p, dailyDigest: v }))} /></Row>
          </div>
        )}

        {/* BILLING */}
        {tab === 'billing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 580 }}>
            <div style={{ background: C.card, border: `1px solid ${C.acc}40`, borderRadius: 12, padding: '20px 24px', boxShadow: C.shadowMd }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.txt }}>Professional Plan</div>
                  <div style={{ fontSize: 12, color: C.txt3, marginTop: 2 }}>Billed monthly · Next renewal: Apr 1, 2026</div>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.acc }}>AED 2,999<span style={{ fontSize: 13, color: C.txt3, fontWeight: 400 }}>/mo</span></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {[
                  { label: 'Concurrent Calls', value: '50', max: '50' },
                  { label: 'WhatsApp/Day', value: '8,450', max: '10,000' },
                  { label: 'API Requests/min', value: '312', max: '500' },
                ].map(u => (
                  <div key={u.label} style={{ background: C.cardH, borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ fontSize: 11, color: C.txt3, marginBottom: 4 }}>{u.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>{u.value}<span style={{ fontSize: 10, color: C.txt3 }}>/{u.max}</span></div>
                    <div style={{ height: 3, background: C.bdr, borderRadius: 2, marginTop: 6 }}>
                      <div style={{ height: '100%', width: `${(parseInt(u.value.replace(',', '')) / parseInt(u.max.replace(',', ''))) * 100}%`, background: C.acc, borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
              <button style={{ marginTop: 16, padding: '9px 18px', borderRadius: 8, border: `1px solid ${C.acc}`, background: C.accD, color: C.acc, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Upgrade to Enterprise</button>
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '16px 20px', boxShadow: C.shadow }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.txt, marginBottom: 12 }}>Voice AI Usage (This Month)</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                <span style={{ color: C.txt2 }}>Total call minutes</span>
                <span style={{ color: C.txt, fontWeight: 600 }}>1,847 min</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                <span style={{ color: C.txt2 }}>Cost per minute</span>
                <span style={{ color: C.txt, fontWeight: 600 }}>$0.21</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, paddingTop: 8, borderTop: `1px solid ${C.bdr}` }}>
                <span style={{ color: C.txt, fontWeight: 600 }}>Total Voice Cost</span>
                <span style={{ color: C.acc, fontWeight: 700 }}>$387.42</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
