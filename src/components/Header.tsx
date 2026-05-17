import type { Panel } from '../types'
import { useColors, useTheme } from '../theme'

const panelLabels: Record<Panel, { title: string; subtitle: string }> = {
  overview:      { title: 'Overview',          subtitle: 'AI performance at a glance' },
  leads:         { title: 'Lead Management',   subtitle: 'Capture, qualify, and convert' },
  conversations: { title: 'Conversations',     subtitle: 'Unified customer journey timeline' },
  calls:         { title: 'Call Logs',          subtitle: 'AI voice call records and transcripts' },
  meetings:      { title: 'Meetings',           subtitle: 'Scheduled appointments and demos' },
  whatsapp:      { title: 'WhatsApp Panel',     subtitle: 'Messaging, campaigns, bots, and contacts' },
  settings:      { title: 'Settings',           subtitle: 'Account, integrations, and API keys' },
}

interface Props { panel: Panel }

export default function Header({ panel }: Props) {
  const C = useColors()
  const { theme, toggle } = useTheme()
  const { title, subtitle } = panelLabels[panel]

  const isDark = theme === 'dark'

  return (
    <header style={{
      background: C.sidebar,
      borderBottom: `1px solid ${C.bdr}`,
      padding: '0 24px', height: 60,
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
      boxShadow: isDark ? 'none' : '0 1px 0 0 #e4eaf4',
    }}>
      <div>
        <h1 style={{ fontSize: 15, fontWeight: 700, color: C.txt, margin: 0, letterSpacing: '-0.2px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h1>
        <p style={{ fontSize: 11, color: C.txt3, margin: 0, marginTop: 1 }}>{subtitle}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* AI Live badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '5px 11px',
          background: isDark ? 'rgba(0,229,160,0.08)' : 'rgba(0,168,122,0.08)',
          border: `1px solid ${isDark ? 'rgba(0,229,160,0.22)' : 'rgba(0,168,122,0.22)'}`,
          borderRadius: 20,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.acc, boxShadow: `0 0 6px ${C.acc}88` }}>
            <style>{`@keyframes avpulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
          </div>
          <span style={{ fontSize: 11, color: C.acc, fontWeight: 600 }}>AI Live</span>
        </div>

        {/* Latency */}
        <div style={{ padding: '5px 10px', background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 20, fontSize: 11, color: C.txt2, boxShadow: C.shadow }}>
          ⚡ 342ms
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          style={{
            width: 36, height: 36, borderRadius: 8,
            background: C.card, border: `1px solid ${C.bdr}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: C.txt2,
            boxShadow: C.shadow, transition: 'all 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = C.cardH; (e.currentTarget as HTMLButtonElement).style.color = C.txt }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = C.card; (e.currentTarget as HTMLButtonElement).style.color = C.txt2 }}
        >
          {isDark ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          style={{ width: 36, height: 36, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: C.txt2, position: 'relative', boxShadow: C.shadow, transition: 'all 0.15s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = C.cardH }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = C.card }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: '#f87171', border: `2px solid ${C.sidebar}` }} />
        </button>

        {/* Avatar */}
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'white', cursor: 'pointer', flexShrink: 0 }}>
          AQ
        </div>
      </div>
    </header>
  )
}
