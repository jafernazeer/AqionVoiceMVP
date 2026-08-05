import { useState, useEffect } from 'react'
import { waContacts, waChatHistory, waCampaigns, waTemplates, waBotReplies } from '../data/mock'
import { subscribeToWhatsAppMessages } from '../lib/supabase'
import type { WAContact } from '../types'
import { useColors, useTheme } from '../theme'

type WASub = 'inbox' | 'contacts' | 'campaigns' | 'templates' | 'bots' | 'analytics'

const waSubs: { id: WASub; label: string; icon: string; badge?: number }[] = [
  { id: 'inbox', label: 'Inbox', icon: '💬', badge: 6 },
  { id: 'contacts', label: 'Contacts', icon: '👥' },
  { id: 'campaigns', label: 'Campaigns', icon: '📣', badge: 1 },
  { id: 'templates', label: 'Templates', icon: '📋' },
  { id: 'bots', label: 'Bot Replies', icon: '🤖' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
]

// ── INBOX ──────────────────────────────────────────────────────────────────
function WAInbox() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const [activeContact, setActiveContact] = useState<WAContact>(waContacts[0])
  const initialMsgs = waChatHistory[activeContact.id] || []
  const [messages, setMessages] = useState(initialMsgs)
  const [input, setInput] = useState('')

  useEffect(() => {
    setMessages(waChatHistory[activeContact.id] || [])
  }, [activeContact])

  useEffect(() => {
    const channel = subscribeToWhatsAppMessages((payload) => {
      // Create a mock message record from the payload
      const newMsg = {
        id: payload.new.id || `live-${Date.now()}`,
        direction: payload.new.direction === 'inbound' ? 'inbound' : 'outbound',
        content: payload.new.content || 'Live Message',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'delivered',
        type: 'text'
      } as any // Ignoring exact type safety for this mock
      setMessages((prev) => [...prev, newMsg])
    })
    return () => {
      channel.unsubscribe()
    }
  }, [])

  return (
    <div style={{ display: 'flex', height: '100%', borderRadius: 12, overflow: 'hidden', border: `1px solid ${C.bdr}`, boxShadow: C.shadowMd }}>
      {/* Contact list */}
      <div style={{ width: 280, borderRight: `1px solid ${C.bdr}`, background: C.sidebar, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '12px', borderBottom: `1px solid ${C.bdr}` }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input placeholder="Search contacts..." style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '7px 10px 7px 26px', color: C.txt, fontSize: 12, outline: 'none' }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {waContacts.map(contact => {
            const cMsgs = waChatHistory[contact.id] || []
            const lastMsg = cMsgs[cMsgs.length - 1]
            const unread = cMsgs.filter(m => m.direction === 'inbound' && m.status !== 'read').length
            const isActive = activeContact.id === contact.id
            return (
              <div key={contact.id} onClick={() => setActiveContact(contact)} style={{ padding: '12px 14px', borderBottom: `1px solid ${C.bdr}`, cursor: 'pointer', background: isActive ? `${C.acc}08` : 'transparent', borderLeft: isActive ? `3px solid ${C.acc}` : '3px solid transparent' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: C.accD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: C.wa, flexShrink: 0 }}>
                      {contact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: C.txt }}>{contact.name}</div>
                      <div style={{ fontSize: 10, color: C.txt3 }}>{contact.phone}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
                    {lastMsg && <div style={{ fontSize: 9, color: C.txt3 }}>{lastMsg.timestamp}</div>}
                    {unread > 0 && <div style={{ background: C.wa, color: 'white', fontSize: 9, fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unread}</div>}
                  </div>
                </div>
                {lastMsg && (
                  <div style={{ fontSize: 11, color: C.txt3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', direction: /[؀-ۿ]/.test(lastMsg.content) ? 'rtl' : 'ltr' }}>
                    {lastMsg.direction === 'outbound' ? '✓ ' : ''}{lastMsg.content}
                  </div>
                )}
                {contact.labels.length > 0 && (
                  <div style={{ display: 'flex', gap: 3, marginTop: 4, flexWrap: 'wrap' }}>
                    {contact.labels.slice(0, 2).map(l => (
                      <span key={l} style={{ fontSize: 9, padding: '1px 5px', borderRadius: 4, background: C.accD, color: C.acc }}>{l}</span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Chat window */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: C.bg }}>
        {/* Chat header */}
        <div style={{ padding: '10px 16px', borderBottom: `1px solid ${C.bdr}`, background: C.card, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.accD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: C.wa }}>
              {activeContact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{activeContact.name}</div>
              <div style={{ fontSize: 10, color: C.acc }}>● Online · {activeContact.phone}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['Notes', 'Labels', 'Assign', '···'].map(a => (
              <button key={a} style={{ padding: '5px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>{a}</button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ textAlign: 'center', fontSize: 11, color: C.txt3, padding: '4px 12px', background: C.card, borderRadius: 20, display: 'inline-block', margin: '0 auto', border: `1px solid ${C.bdr}` }}>
            Today — Mar 3, 2026
          </div>
          {messages.map(msg => {
            const isOut = msg.direction === 'outbound'
            return (
              <div key={msg.id} style={{ display: 'flex', justifyContent: isOut ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '70%' }}>
                  {isOut && msg.sender && <div style={{ fontSize: 10, color: C.txt3, marginBottom: 2, textAlign: 'right' }}>{msg.sender}</div>}
                  <div style={{
                    padding: '8px 12px', borderRadius: isOut ? '12px 4px 12px 12px' : '4px 12px 12px 12px',
                    background: isOut ? `${C.wa}18` : C.cardH,
                    border: `1px solid ${isOut ? C.wa + '40' : C.bdr2}`,
                    fontSize: 12, color: C.txt, lineHeight: 1.6,
                    direction: /[؀-ۿ]/.test(msg.content) ? 'rtl' : 'ltr',
                    whiteSpace: 'pre-wrap',
                  }}>
                    {msg.type === 'document' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.blu }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                        {msg.content}
                      </div>
                    ) : msg.content}
                  </div>
                  <div style={{ fontSize: 9, color: C.txt3, marginTop: 2, textAlign: isOut ? 'right' : 'left', display: 'flex', gap: 4, justifyContent: isOut ? 'flex-end' : 'flex-start', alignItems: 'center' }}>
                    {msg.timestamp}
                    {isOut && <span style={{ color: msg.status === 'read' ? C.blu : C.txt3 }}>
                      {msg.status === 'read' ? '✓✓' : msg.status === 'delivered' ? '✓✓' : '✓'}
                    </span>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Input */}
        <div style={{ padding: '10px 16px', borderTop: `1px solid ${C.bdr}`, background: C.card }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button style={{ background: 'none', border: 'none', color: C.txt3, cursor: 'pointer', padding: 4 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            </button>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." style={{ flex: 1, background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 20, padding: '8px 14px', color: C.txt, fontSize: 13, outline: 'none' }} />
            <button style={{ padding: '0 6px', background: 'none', border: 'none', color: C.txt3, cursor: 'pointer', fontSize: 12 }}>Template</button>
            <button style={{ width: 34, height: 34, borderRadius: '50%', border: 'none', background: C.wa, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {['Use Template', 'AI Suggest', 'Schedule'].map(a => (
              <button key={a} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt3, fontSize: 10, cursor: 'pointer' }}>{a}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Contact details */}
      <div style={{ width: 240, borderLeft: `1px solid ${C.bdr}`, background: C.sidebar, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto', flexShrink: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: C.accD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: C.wa, margin: '0 auto 8px' }}>
            {activeContact.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>{activeContact.name}</div>
          <div style={{ fontSize: 11, color: C.txt3 }}>{activeContact.phone}</div>
        </div>
        {activeContact.labels.length > 0 && (
          <div>
            <div style={{ fontSize: 10, color: C.txt3, marginBottom: 5 }}>LABELS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {activeContact.labels.map(l => (
                <span key={l} style={{ padding: '2px 7px', borderRadius: 5, fontSize: 10, background: C.accD, color: C.acc, border: `1px solid ${C.acc}40` }}>{l}</span>
              ))}
            </div>
          </div>
        )}
        {[
          { label: 'Country', value: activeContact.country },
          { label: 'Language', value: activeContact.language },
          { label: 'Last Seen', value: activeContact.lastSeen },
          { label: 'Group', value: activeContact.group || '—' },
        ].map(r => (
          <div key={r.label} style={{ fontSize: 11 }}>
            <div style={{ color: C.txt3, marginBottom: 1 }}>{r.label}</div>
            <div style={{ color: C.txt }}>{r.value}</div>
          </div>
        ))}
        {Object.keys(activeContact.customFields).length > 0 && (
          <div>
            <div style={{ fontSize: 10, color: C.txt3, marginBottom: 5 }}>CUSTOM FIELDS</div>
            {Object.entries(activeContact.customFields).map(([k, v]) => (
              <div key={k} style={{ fontSize: 11, display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ color: C.txt3, textTransform: 'capitalize' }}>{k.replace(/_/g, ' ')}</span>
                <span style={{ color: C.txt }}>{v}</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 'auto' }}>
          <button style={{ padding: '7px 10px', borderRadius: 7, border: 'none', background: C.redD, color: C.red, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Block Contact</button>
        </div>
      </div>
    </div>
  )
}

// ── CONTACTS ──────────────────────────────────────────────────────────────
function WAContacts() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'
  const [selected, setSelected] = useState<WAContact | null>(null)

  return (
    <div style={{ display: 'flex', gap: 14, height: '100%' }}>
      <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: C.shadowMd }}>
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.bdr}`, display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input placeholder="Search contacts..." style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '7px 10px 7px 26px', color: C.txt, fontSize: 12, outline: 'none' }} />
          </div>
          <button style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Import CSV</button>
          <button style={{ padding: '7px 12px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>+ Add Contact</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.bdr}` }}>
                {['Name', 'Phone', 'Labels', 'Group', 'Country', 'Last Seen', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 600, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {waContacts.map(c => (
                <tr key={c.id} onClick={() => setSelected(c)}
                  style={{ borderBottom: `1px solid ${C.bdr}`, cursor: 'pointer', background: selected?.id === c.id ? `${C.acc}08` : 'transparent' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = C.navHover }}
                  onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = selected?.id === c.id ? `${C.acc}08` : 'transparent' }}>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: C.accD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: C.wa }}>{c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{c.phone}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                      {c.labels.slice(0, 2).map(l => <span key={l} style={{ padding: '1px 5px', borderRadius: 4, fontSize: 10, background: C.accD, color: C.acc }}>{l}</span>)}
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{c.group || '—'}</td>
                  <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{c.country}</td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: C.txt3 }}>{c.lastSeen}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button style={{ padding: '3px 8px', borderRadius: 5, border: 'none', background: `${C.wa}25`, color: C.wa, fontSize: 10, cursor: 'pointer', fontWeight: 600 }}>Chat</button>
                      <button style={{ padding: '3px 8px', borderRadius: 5, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 10, cursor: 'pointer' }}>Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '10px 14px', borderTop: `1px solid ${C.bdr}`, fontSize: 11, color: C.txt3 }}>{waContacts.length} contacts · 3 groups · 7 labels</div>
      </div>
    </div>
  )
}

// ── CAMPAIGNS ──────────────────────────────────────────────────────────────
function WACampaigns() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const statusConfig: Record<string, { color: string; icon: string }> = {
    draft:     { color: C.txt3, icon: '📝' },
    scheduled: { color: C.org,  icon: '⏰' },
    running:   { color: C.blu,  icon: '▶️' },
    completed: { color: C.acc,  icon: '✅' },
    paused:    { color: C.pur,  icon: '⏸️' },
    failed:    { color: C.red,  icon: '❌' },
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { label: 'Total', count: waCampaigns.length, color: C.txt2 },
            { label: 'Running', count: waCampaigns.filter(c => c.status === 'running').length, color: C.blu },
            { label: 'Completed', count: waCampaigns.filter(c => c.status === 'completed').length, color: C.acc },
            { label: 'Scheduled', count: waCampaigns.filter(c => c.status === 'scheduled').length, color: C.org },
          ].map(s => (
            <div key={s.label} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: C.shadow }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.count}</span>
              <span style={{ fontSize: 11, color: C.txt3 }}>{s.label}</span>
            </div>
          ))}
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
          + New Campaign
        </button>
      </div>

      <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: C.shadowMd }}>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {waCampaigns.map(camp => {
            const cfg = statusConfig[camp.status]
            const deliveryRate = camp.sent > 0 ? ((camp.delivered / camp.sent) * 100).toFixed(0) : '—'
            const readRate = camp.delivered > 0 ? ((camp.read / camp.delivered) * 100).toFixed(0) : '—'
            return (
              <div key={camp.id} style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bdr}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: C.txt }}>{camp.name}</span>
                      <span style={{ padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600, background: `${cfg.color}18`, color: cfg.color }}>{cfg.icon} {camp.status}</span>
                    </div>
                    <div style={{ fontSize: 11, color: C.txt3, marginTop: 3 }}>Template: <span style={{ color: C.txt2 }}>{camp.template}</span> · Created: {camp.createdAt}</div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 11 }}>
                    <div style={{ color: C.txt2 }}>Recipients: <span style={{ color: C.txt, fontWeight: 600 }}>{camp.recipientCount.toLocaleString()}</span></div>
                    {camp.scheduledAt && <div style={{ color: C.txt3 }}>Scheduled: {camp.scheduledAt}</div>}
                  </div>
                </div>
                {camp.sent > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                    {[
                      { label: 'Sent', value: camp.sent, sub: '', color: C.txt2 },
                      { label: 'Delivered', value: camp.delivered, sub: `${deliveryRate}%`, color: C.blu },
                      { label: 'Read', value: camp.read, sub: `${readRate}%`, color: C.acc },
                      { label: 'Failed', value: camp.failed, sub: '', color: C.red },
                    ].map(stat => (
                      <div key={stat.label} style={{ background: C.cardH, borderRadius: 8, padding: '8px 12px' }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: stat.color }}>{stat.value.toLocaleString()}</div>
                        <div style={{ fontSize: 10, color: C.txt3 }}>{stat.label} {stat.sub && <span style={{ color: stat.color }}>· {stat.sub}</span>}</div>
                      </div>
                    ))}
                  </div>
                )}
                {camp.sent > 0 && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ height: 4, background: C.bdr, borderRadius: 2, display: 'flex', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${(camp.delivered / camp.recipientCount) * 100}%`, background: C.blu }} />
                      <div style={{ height: '100%', width: `${(camp.read / camp.recipientCount) * 100}%`, background: C.acc }} />
                    </div>
                  </div>
                )}
                <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                  {camp.status === 'draft' && <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: C.accD, color: C.acc, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>▶ Launch</button>}
                  {camp.status === 'running' && <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: C.purD, color: C.pur, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>⏸ Pause</button>}
                  <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Report</button>
                  <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Duplicate</button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── TEMPLATES ──────────────────────────────────────────────────────────────
function WATemplates() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const statusColors: Record<string, string> = { APPROVED: C.acc, PENDING: C.org, REJECTED: C.red }
  const catColors: Record<string, string> = { MARKETING: C.pur, UTILITY: C.blu, AUTHENTICATION: C.org }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ New Template</button>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        {waTemplates.map(t => (
          <div key={t.id} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '16px 18px', boxShadow: C.shadow }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.txt, fontFamily: 'monospace' }}>{t.name}</span>
                  <span style={{ padding: '2px 7px', borderRadius: 5, fontSize: 10, fontWeight: 600, background: `${catColors[t.category]}18`, color: catColors[t.category] }}>{t.category}</span>
                  <span style={{ padding: '2px 7px', borderRadius: 5, fontSize: 10, fontWeight: 600, background: `${statusColors[t.status]}18`, color: statusColors[t.status] }}>● {t.status}</span>
                </div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 3 }}>Language: {t.language} {t.lastUsed && `· Last used: ${t.lastUsed}`}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: `${C.wa}25`, color: C.wa, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Use</button>
                <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Edit</button>
                <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.red, fontSize: 11, cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
            <div style={{ background: C.cardH, border: `1px solid ${C.bdr2}`, borderRadius: 8, padding: '10px 12px' }}>
              {t.header && <div style={{ fontSize: 12, fontWeight: 700, color: C.txt, marginBottom: 6 }}>{t.header}</div>}
              <div style={{ fontSize: 12, color: C.txt2, whiteSpace: 'pre-wrap', lineHeight: 1.6, direction: /[؀-ۿ]/.test(t.body) ? 'rtl' : 'ltr' }}>{t.body}</div>
              {t.footer && <div style={{ fontSize: 11, color: C.txt3, marginTop: 6, fontStyle: 'italic' }}>{t.footer}</div>}
              {t.buttons && (
                <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {t.buttons.map(b => (
                    <div key={b} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr2}`, fontSize: 11, color: C.blu, background: C.bluD, direction: /[؀-ۿ]/.test(b) ? 'rtl' : 'ltr' }}>{b}</div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── BOT REPLIES ──────────────────────────────────────────────────────────────
function WABots() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const typeColors: Record<string, string> = { simple: C.txt2, media: C.blu, interactive: C.pur, template: C.org }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: C.shadow }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: C.acc }}>{waBotReplies.filter(b => b.isActive).length}</span>
            <span style={{ fontSize: 11, color: C.txt3 }}>Active Bots</span>
          </div>
          <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: C.shadow }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: C.txt2 }}>{waBotReplies.reduce((s, b) => s + b.matchCount, 0).toLocaleString()}</span>
            <span style={{ fontSize: 11, color: C.txt3 }}>Total Matches</span>
          </div>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ New Bot Reply</button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
        {waBotReplies.map(bot => (
          <div key={bot.id} style={{ background: C.card, border: `1px solid ${bot.isActive ? C.acc + '50' : C.bdr}`, borderRadius: 10, padding: '14px 16px', boxShadow: C.shadow }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{bot.name}</span>
                  <span style={{ padding: '2px 7px', borderRadius: 5, fontSize: 10, fontWeight: 600, background: `${typeColors[bot.type]}18`, color: typeColors[bot.type] }}>{bot.type}</span>
                  <span style={{ padding: '2px 7px', borderRadius: 5, fontSize: 10, fontWeight: 600, background: bot.isActive ? C.accD : C.redD, color: bot.isActive ? C.acc : C.red }}>● {bot.isActive ? 'Active' : 'Inactive'}</span>
                </div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 3 }}>
                  Trigger: <span style={{ color: C.org, fontFamily: 'monospace', background: C.orgD, padding: '1px 5px', borderRadius: 3 }}>{bot.trigger}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: C.txt3 }}>{bot.matchCount.toLocaleString()} matches</span>
                <button style={{ padding: '4px 8px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: bot.isActive ? C.red : C.acc, fontSize: 10, cursor: 'pointer' }}>{bot.isActive ? 'Disable' : 'Enable'}</button>
                <button style={{ padding: '4px 8px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 10, cursor: 'pointer' }}>Edit</button>
              </div>
            </div>
            <div style={{ background: C.cardH, borderRadius: 7, padding: '8px 10px', fontSize: 12, color: C.txt2, whiteSpace: 'pre-wrap', direction: /[؀-ۿ]/.test(bot.response) ? 'rtl' : 'ltr', lineHeight: 1.5 }}>
              💬 {bot.response}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── ANALYTICS ──────────────────────────────────────────────────────────────
function WAAnalytics() {
  const C = useColors()

  const stats = [
    { label: 'Total Sent (7d)', value: '12,450', trend: '+18%', color: C.acc },
    { label: 'Delivery Rate', value: '97.2%', trend: '+1.2%', color: C.blu },
    { label: 'Read Rate', value: '68.4%', trend: '+5.3%', color: C.pur },
    { label: 'Bot Reply Rate', value: '94.1%', trend: '+3.7%', color: C.org },
    { label: 'Avg Response Time', value: '1.2s', trend: '-0.3s', color: C.acc },
    { label: 'Contacts Added (7d)', value: '234', trend: '+42%', color: C.pur },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '16px 18px', boxShadow: C.shadow }}>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</span>
              <span style={{ fontSize: 11, color: s.trend.startsWith('+') || s.trend.startsWith('-0') ? C.acc : C.red, fontWeight: 600 }}>{s.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: '18px 20px', boxShadow: C.shadowMd }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.txt, marginBottom: 14 }}>Message Status Breakdown (Last 7 days)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {[
            { status: 'Sent', count: 12450, col: C.txt2 },
            { status: 'Delivered', count: 12109, col: C.blu },
            { status: 'Read', count: 8282, col: C.acc },
            { status: 'Failed', count: 341, col: C.red },
            { status: 'Pending', count: 124, col: C.org },
          ].map(s => (
            <div key={s.status} style={{ textAlign: 'center', padding: '12px', background: C.cardH, borderRadius: 8 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: s.col }}>{s.count.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>{s.status}</div>
              <div style={{ height: 3, background: C.bdr, borderRadius: 2, marginTop: 8 }}>
                <div style={{ height: '100%', width: `${(s.count / 12450) * 100}%`, background: s.col, borderRadius: 2 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function WhatsAppPanel() {
  const C = useColors()
  const [sub, setSub] = useState<WASub>('inbox')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, height: 'calc(100vh - 108px)' }}>
      {/* Sub-nav */}
      <div style={{ display: 'flex', gap: 2, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: 4, boxShadow: C.shadow }}>
        {waSubs.map(s => (
          <button key={s.id} onClick={() => setSub(s.id)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 10px', borderRadius: 7, border: 'none', cursor: 'pointer', background: sub === s.id ? C.accD : 'transparent', color: sub === s.id ? C.acc : C.txt2, fontSize: 12, fontWeight: sub === s.id ? 600 : 400, transition: 'all 0.15s', position: 'relative' }}>
            <span>{s.icon}</span>
            <span>{s.label}</span>
            {s.badge && <span style={{ background: sub === s.id ? C.acc : C.red, color: 'white', fontSize: 9, fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.badge}</span>}
          </button>
        ))}
        {/* Connected status */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: `${C.wa}18`, border: `1px solid ${C.wa}40`, borderRadius: 7, flexShrink: 0 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.wa, boxShadow: `0 0 6px ${C.wa}99` }} />
          <span style={{ fontSize: 11, color: C.wa, fontWeight: 600 }}>Connected</span>
          <span style={{ fontSize: 10, color: C.txt3 }}>+971 4 XXX XXXX</span>
        </div>
      </div>

      {/* Sub-panel */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {sub === 'inbox'     && <WAInbox />}
        {sub === 'contacts'  && <WAContacts />}
        {sub === 'campaigns' && <WACampaigns />}
        {sub === 'templates' && <WATemplates />}
        {sub === 'bots'      && <WABots />}
        {sub === 'analytics' && <WAAnalytics />}
      </div>
    </div>
  )
}
