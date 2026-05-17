import { useState } from 'react'
import { meetings as initialMeetings } from '../data/mock'
import type { Meeting } from '../types'
import { useColors, useTheme } from '../theme'

export default function MeetingsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const statusConfig: Record<string, { color: string; icon: string }> = {
    Pending:   { color: C.org,  icon: '⏳' },
    Confirmed: { color: C.acc,  icon: '✅' },
    Completed: { color: C.blu,  icon: '☑️' },
    Cancelled: { color: C.red,  icon: '❌' },
  }

  const sourceConfig: Record<string, { color: string; icon: string }> = {
    'Voice AI':     { color: C.blu,  icon: '📞' },
    'WhatsApp AI':  { color: C.acc,  icon: '💬' },
    'Manual':       { color: C.pur,  icon: '✏️' },
  }

  const [meetings] = useState<Meeting[]>(initialMeetings)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sourceFilter, setSourceFilter] = useState<string>('all')
  const [selected, setSelected] = useState<Meeting | null>(null)

  const filtered = meetings.filter(m => {
    const matchS = statusFilter === 'all' || m.status === statusFilter
    const matchSrc = sourceFilter === 'all' || m.source === sourceFilter
    return matchS && matchSrc
  })

  const counts = {
    Pending: meetings.filter(m => m.status === 'Pending').length,
    Confirmed: meetings.filter(m => m.status === 'Confirmed').length,
    Completed: meetings.filter(m => m.status === 'Completed').length,
    Cancelled: meetings.filter(m => m.status === 'Cancelled').length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: 'calc(100vh - 108px)' }}>
      {/* Status summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {(Object.entries(counts) as [string, number][]).map(([status, count]) => {
          const cfg = statusConfig[status]
          return (
            <div key={status} onClick={() => setStatusFilter(statusFilter === status ? 'all' : status)} style={{ background: statusFilter === status ? `${cfg.color}12` : C.card, border: `1px solid ${statusFilter === status ? cfg.color : C.bdr}`, borderRadius: 10, padding: '14px 16px', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', gap: 12, alignItems: 'center', boxShadow: C.shadow }}>
              <div style={{ fontSize: 22 }}>{cfg.icon}</div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: cfg.color }}>{count}</div>
                <div style={{ fontSize: 11, color: C.txt3 }}>{status}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Source filter */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: C.txt3 }}>Source:</span>
        {(['all', 'Voice AI', 'WhatsApp AI', 'Manual'] as const).map(s => {
          const cfg = s !== 'all' ? sourceConfig[s] : null
          return (
            <button key={s} onClick={() => setSourceFilter(s)} style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${sourceFilter === s ? (cfg?.color || C.acc) : C.bdr}`, background: sourceFilter === s ? `${cfg?.color || C.acc}15` : C.card, color: sourceFilter === s ? (cfg?.color || C.acc) : C.txt2, fontSize: 12, cursor: 'pointer', fontWeight: sourceFilter === s ? 600 : 400 }}>
              {s === 'all' ? 'All Sources' : `${cfg?.icon} ${s}`}
            </button>
          )
        })}
        <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Schedule Meeting
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', gap: 14, overflow: 'hidden' }}>
        {/* Table */}
        <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: C.shadowMd }}>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.bdr}` }}>
                  {['Lead', 'Company', 'Scheduled', 'Duration', 'Source', 'Status', 'Cal.com', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 600, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(m => {
                  const sCfg = statusConfig[m.status]
                  const srcCfg = sourceConfig[m.source]
                  return (
                    <tr key={m.id} onClick={() => setSelected(m)}
                      style={{ borderBottom: `1px solid ${C.bdr}`, cursor: 'pointer', background: selected?.id === m.id ? `${C.acc}08` : 'transparent' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = C.navHover }}
                      onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = selected?.id === m.id ? `${C.acc}08` : 'transparent' }}>
                      <td style={{ padding: '10px 14px' }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{m.leadName}</div>
                        <div style={{ fontSize: 10, color: C.txt3, marginTop: 1 }}>{m.phone}</div>
                      </td>
                      <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{m.company}</td>
                      <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2, whiteSpace: 'nowrap' }}>{m.startTime}</td>
                      <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{m.duration} min</td>
                      <td style={{ padding: '10px 14px' }}>
                        <span style={{ fontSize: 12, color: srcCfg.color }}>{srcCfg.icon} {m.source}</span>
                      </td>
                      <td style={{ padding: '10px 14px' }}>
                        <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: `${sCfg.color}18`, color: sCfg.color }}>{sCfg.icon} {m.status}</span>
                      </td>
                      <td style={{ padding: '10px 14px' }}>
                        <a href={m.calLink} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: C.blu, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }} onClick={e => e.stopPropagation()}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                          Open
                        </a>
                      </td>
                      <td style={{ padding: '10px 14px' }}>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {m.status === 'Pending' && <button onClick={e => { e.stopPropagation() }} style={{ padding: '3px 8px', borderRadius: 6, border: 'none', background: C.accD, color: C.acc, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Confirm</button>}
                          {m.status !== 'Cancelled' && m.status !== 'Completed' && <button onClick={e => { e.stopPropagation() }} style={{ padding: '3px 8px', borderRadius: 6, border: 'none', background: C.redD, color: C.red, fontSize: 11, cursor: 'pointer', fontWeight: 600 }}>Cancel</button>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '10px 14px', borderTop: `1px solid ${C.bdr}`, fontSize: 11, color: C.txt3 }}>
            {filtered.length} meetings · AI auto-booked: {meetings.filter(m => m.source !== 'Manual').length}
          </div>
        </div>

        {/* Detail */}
        {selected && (
          <div style={{ width: 260, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto', flexShrink: 0, boxShadow: C.shadowMd }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Meeting Details</div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: C.txt3, cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{statusConfig[selected.status].icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>{selected.leadName}</div>
              <div style={{ fontSize: 12, color: C.txt3 }}>{selected.company}</div>
              <div style={{ marginTop: 8 }}>
                <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: `${statusConfig[selected.status].color}18`, color: statusConfig[selected.status].color }}>{selected.status}</span>
              </div>
            </div>
            {[
              { label: 'When', value: selected.startTime },
              { label: 'Duration', value: `${selected.duration} minutes` },
              { label: 'Source', value: `${sourceConfig[selected.source].icon} ${selected.source}` },
              { label: 'Phone', value: selected.phone },
            ].map(r => (
              <div key={r.label} style={{ fontSize: 12 }}>
                <div style={{ color: C.txt3, marginBottom: 2 }}>{r.label}</div>
                <div style={{ color: C.txt }}>{r.value}</div>
              </div>
            ))}
            {selected.notes && (
              <div style={{ background: C.cardH, borderRadius: 8, padding: 10, fontSize: 12, color: C.txt2 }}>{selected.notes}</div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <a href={selected.calLink} target="_blank" rel="noreferrer" style={{ padding: '8px 14px', borderRadius: 8, background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, textAlign: 'center', textDecoration: 'none' }}>Open in Cal.com</a>
              <button style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 12, cursor: 'pointer' }}>Send Reminder</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
