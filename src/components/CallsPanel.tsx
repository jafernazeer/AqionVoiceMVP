import { useState } from 'react'
import { callLogs } from '../data/mock'
import type { CallLog } from '../types'
import { useColors, useTheme } from '../theme'

export default function CallsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const resultColors: Record<string, string> = {
    'Meeting Booked': C.acc, 'Qualified Lead': C.blu, 'Escalated': C.org, 'No Answer': C.txt3, 'Completed': C.pur,
  }

  const [selected, setSelected] = useState<CallLog | null>(callLogs[0])
  const [playing, setPlaying] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')

  const filtered = callLogs.filter(c => {
    const s = searchTerm.toLowerCase()
    const matchS = !s || c.leadName.toLowerCase().includes(s) || c.phone.includes(s)
    const matchT = typeFilter === 'all' || c.callType === typeFilter
    return matchS && matchT
  })

  return (
    <div style={{ display: 'flex', gap: 16, height: 'calc(100vh - 108px)' }}>
      {/* Left: call list */}
      <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0 }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search..." style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '7px 10px 7px 26px', color: C.txt, fontSize: 12, outline: 'none' }} />
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '7px 10px', color: C.txt2, fontSize: 12, outline: 'none', cursor: 'pointer' }}>
            <option value="all">All Types</option>
            <option value="Inbound">Inbound</option>
            <option value="Outbound">Outbound</option>
          </select>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { label: 'Total', count: callLogs.length, color: C.txt },
            { label: 'Meetings', count: callLogs.filter(c => c.result === 'Meeting Booked').length, color: C.acc },
            { label: 'No Answer', count: callLogs.filter(c => c.result === 'No Answer').length, color: C.txt3 },
          ].map(s => (
            <div key={s.label} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 10px', textAlign: 'center', boxShadow: C.shadow }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.count}</div>
              <div style={{ fontSize: 10, color: C.txt3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* List */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
          {filtered.map(call => {
            const isSelected = selected?.id === call.id
            const resCol = resultColors[call.result] || C.txt2
            return (
              <div key={call.id} onClick={() => setSelected(call)} style={{ background: isSelected ? `${C.acc}08` : C.card, border: `1px solid ${isSelected ? C.acc : C.bdr}`, borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'all 0.15s', boxShadow: C.shadow }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{call.leadName}</div>
                  <div style={{ fontSize: 11, color: C.txt3 }}>{call.duration}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: call.callType === 'Inbound' ? C.bluD : C.purD, color: call.callType === 'Inbound' ? C.blu : C.pur, fontWeight: 600 }}>
                    {call.callType === 'Inbound' ? '↙' : '↗'} {call.callType}
                  </span>
                  <span style={{ fontSize: 10, color: C.txt3 }}>{call.agent.flag} {call.agent.dialect}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: resCol }}>{call.result}</span>
                  <span style={{ fontSize: 10, color: C.txt3 }}>{call.cost}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Right: detail */}
      {selected ? (
        <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: C.shadowMd }}>
          {/* Header */}
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bdr}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.txt }}>{selected.leadName}</div>
              <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>{selected.date} · {selected.phone}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600, background: `${resultColors[selected.result] || C.txt2}18`, color: resultColors[selected.result] || C.txt2 }}>{selected.result}</span>
              <span style={{ fontSize: 12, color: C.txt3 }}>⏱ {selected.duration}</span>
              <span style={{ fontSize: 12, color: C.txt3 }}>💲{selected.cost}</span>
            </div>
          </div>

          {/* Agent + Audio player */}
          <div style={{ padding: '14px 20px', borderBottom: `1px solid ${C.bdr}`, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg, ${C.accG} 0%, ${C.bluD} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{selected.agent.flag}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{selected.agent.name} <span style={{ fontWeight: 400, color: C.txt3 }}>AI Agent</span></div>
                <div style={{ fontSize: 11, color: C.txt3 }}>{selected.agent.language} · {selected.agent.dialect}</div>
              </div>
            </div>
            <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={() => setPlaying(p => !p)} style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', background: C.acc, color: accentTxt, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {playing
                  ? <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  : <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                }
              </button>
              <div style={{ flex: 1, height: 4, background: C.bdr, borderRadius: 2, position: 'relative', cursor: 'pointer' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: playing ? '35%' : '0%', background: C.acc, borderRadius: 2, transition: 'width 0.3s' }} />
              </div>
              <span style={{ fontSize: 11, color: C.txt3, flexShrink: 0 }}>{selected.duration}</span>
              <span style={{ fontSize: 10, color: C.txt3, padding: '2px 6px', background: C.cardH, borderRadius: 4 }}>Pre-signed URL · 1h</span>
            </div>
          </div>

          {/* Summary */}
          <div style={{ padding: '12px 20px', borderBottom: `1px solid ${C.bdr}`, background: C.accD }}>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>AI Call Summary</div>
            <div style={{ fontSize: 13, color: C.txt2, lineHeight: 1.6 }}>{selected.summary}</div>
          </div>

          {/* Transcript */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 11, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transcript</div>
            {selected.transcript.map((line, i) => {
              const isAgent = line.speaker === 'agent'
              const isSystem = line.speaker === 'system'
              if (isSystem) {
                return (
                  <div key={i} style={{ textAlign: 'center', fontSize: 11, color: C.txt3, padding: '4px 12px', background: C.cardH, borderRadius: 20, display: 'inline-block', margin: '0 auto' }}>
                    {line.text} · <span style={{ color: C.acc }}>{line.time}</span>
                  </div>
                )
              }
              return (
                <div key={i} style={{ display: 'flex', gap: 10, flexDirection: isAgent ? 'row' : 'row-reverse' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: isAgent ? C.accD : C.bluD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: isAgent ? C.acc : C.blu, flexShrink: 0 }}>
                    {isAgent ? 'AI' : 'C'}
                  </div>
                  <div style={{ maxWidth: '70%' }}>
                    <div style={{ background: isAgent ? C.accD : C.cardH, border: `1px solid ${isAgent ? C.acc + '40' : C.bdr2}`, borderRadius: isAgent ? '4px 12px 12px 12px' : '12px 4px 12px 12px', padding: '8px 12px', fontSize: 13, color: C.txt, lineHeight: 1.5, direction: /[؀-ۿ]/.test(line.text) ? 'rtl' : 'ltr' }}>
                      {line.text}
                    </div>
                    <div style={{ fontSize: 10, color: C.txt3, marginTop: 3, textAlign: isAgent ? 'left' : 'right' }}>{line.time}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.txt3} strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <p style={{ color: C.txt3, fontSize: 13 }}>Select a call to view transcript</p>
        </div>
      )}
    </div>
  )
}
