import { useState } from 'react'
import { emailRecipients as initialRecipients, defaultEmailSettings } from '../data/mock'
import { useColors, useTheme } from '../theme'
import type { EmailRecipient, EmailNotificationSettings } from '../types'

export default function EmailUpdatesPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const [recipients, setRecipients] = useState<EmailRecipient[]>(initialRecipients)
  const [settings, setSettings] = useState<EmailNotificationSettings>(defaultEmailSettings)

  // Add recipient form state
  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newRole, setNewRole] = useState('Sales Team')
  const [testSent, setTestSent] = useState(false)

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  const handleAddRecipient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim() || !newEmail.trim()) return

    const newRec: EmailRecipient = {
      id: Date.now().toString(),
      name: newName.trim(),
      email: newEmail.trim(),
      role: newRole,
      active: true,
      addedAt: new Date().toISOString().split('T')[0],
    }

    setRecipients([...recipients, newRec])
    setNewName('')
    setNewEmail('')
  }

  const handleRemoveRecipient = (id: string) => {
    setRecipients(recipients.filter(r => r.id !== id))
  }

  const handleSendTestEmail = () => {
    setTestSent(true)
    setTimeout(() => setTestSent(false), 3500)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0 }}>Email Updates & Call Notifications</h2>
          <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Configure automated email dispatch for lead details, call summaries, and daily analytics</p>
        </div>
        <button
          onClick={handleSendTestEmail}
          style={{
            padding: '9px 18px', borderRadius: 9, border: 'none',
            background: C.acc, color: 'white', fontWeight: 600, fontSize: 13,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: '0 2px 8px rgba(0,168,122,0.25)', transition: 'all 0.15s',
          }}
        >
          ✉️ Send Test Email Report
        </button>
      </div>

      {testSent && (
        <div style={{ background: `${C.acc}15`, border: `1px solid ${C.acc}30`, borderRadius: 10, padding: '12px 16px', color: C.acc, fontWeight: 600, fontSize: 13 }}>
          ✓ Test email report dispatched successfully to {recipients.length} registered recipient(s)!
        </div>
      )}

      {/* Recipient Management & Notification Settings Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
        {/* Recipient List & Form */}
        <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.txt, margin: 0 }}>Email Recipients ({recipients.length})</h3>
            <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Team members receiving live call summaries and daily performance reports</p>
          </div>

          {/* Add Recipient Form */}
          <form onSubmit={handleAddRecipient} style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.txt }}>Add New Recipient</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 8 }}>
              <input
                type="text"
                placeholder="Full Name"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: 7, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
                required
              />
              <input
                type="email"
                placeholder="email@company.com"
                value={newEmail}
                onChange={e => setNewEmail(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: 7, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
                required
              />
              <select
                value={newRole}
                onChange={e => setNewRole(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: 7, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
              >
                <option value="Executive">Executive</option>
                <option value="Sales Team">Sales Team</option>
                <option value="Support Desk">Support Desk</option>
                <option value="Engineering">Engineering</option>
              </select>
            </div>
            <button
              type="submit"
              style={{
                alignSelf: 'flex-end', padding: '7px 16px', borderRadius: 7, border: 'none',
                background: C.acc, color: 'white', fontWeight: 600, fontSize: 12, cursor: 'pointer',
              }}
            >
              + Add Recipient
            </button>
          </form>

          {/* Active Recipients List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recipients.map(rec => (
              <div
                key={rec.id}
                style={{
                  padding: '12px 14px', borderRadius: 10, border: `1px solid ${C.bdr}`,
                  background: C.card, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${C.acc}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.acc, fontWeight: 700, fontSize: 12 }}>
                    {rec.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>{rec.name}</div>
                    <div style={{ fontSize: 11, color: C.txt3 }}>{rec.email} · <span style={{ color: C.acc }}>{rec.role}</span></div>
                  </div>
                </div>

                <button
                  onClick={() => handleRemoveRecipient(rec.id)}
                  style={{
                    background: 'none', border: `1px solid ${C.red}30`, color: C.red,
                    padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Email Notification Toggles & Triggers */}
        <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.txt, margin: 0 }}>Notification Triggers</h3>
            <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Select when email updates should be sent to your team</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Toggle 1 */}
            <div style={{ padding: 14, borderRadius: 10, border: `1px solid ${C.bdr}`, background: C.cardH, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Instant Call Summary Emails</div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Send lead details & transcript summary immediately after each call</div>
              </div>
              <input
                type="checkbox"
                checked={settings.sendLeadSummaryPerCall}
                onChange={e => setSettings({ ...settings, sendLeadSummaryPerCall: e.target.checked })}
                style={{ width: 18, height: 18, accentColor: C.acc, cursor: 'pointer' }}
              />
            </div>

            {/* Toggle 2 */}
            <div style={{ padding: 14, borderRadius: 10, border: `1px solid ${C.bdr}`, background: C.cardH, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Daily Call Analytics Summary</div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Send daily report of call volume, leads captured & meetings booked</div>
              </div>
              <input
                type="checkbox"
                checked={settings.sendDailyAnalyticsReport}
                onChange={e => setSettings({ ...settings, sendDailyAnalyticsReport: e.target.checked })}
                style={{ width: 18, height: 18, accentColor: C.acc, cursor: 'pointer' }}
              />
            </div>

            {/* Toggle 3 */}
            <div style={{ padding: 14, borderRadius: 10, border: `1px solid ${C.bdr}`, background: C.cardH, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Hot Lead High-Priority Alerts</div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Urgent notification when a 🔥 Hot Lead is qualified by Voice AI</div>
              </div>
              <input
                type="checkbox"
                checked={settings.sendHotLeadInstantAlert}
                onChange={e => setSettings({ ...settings, sendHotLeadInstantAlert: e.target.checked })}
                style={{ width: 18, height: 18, accentColor: C.acc, cursor: 'pointer' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
