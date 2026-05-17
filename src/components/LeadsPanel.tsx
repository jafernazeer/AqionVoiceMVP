import { useState } from 'react'
import { leads as initialLeads } from '../data/mock'
import type { Lead } from '../types'
import { useColors, useTheme } from '../theme'

function ScoreBar({ score }: { score: number }) {
  const C = useColors()
  const col = score >= 80 ? C.red : score >= 50 ? C.org : C.blu
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 4, background: C.bdr, borderRadius: 2 }}>
        <div style={{ height: '100%', width: `${score}%`, background: col, borderRadius: 2 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: col, minWidth: 24 }}>{score}</span>
    </div>
  )
}

export default function LeadsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const qualityColor: Record<string, string> = { Hot: C.red, Warm: C.org, Cold: C.blu }
  const statusColor: Record<string, string> = { New: C.pur, Contacted: C.org, Qualified: C.acc }

  const [leads] = useState<Lead[]>(initialLeads)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [qualityFilter, setQualityFilter] = useState<string>('all')
  const [selected, setSelected] = useState<Lead | null>(null)
  const [page, setPage] = useState(1)
  const perPage = 8

  const filtered = leads.filter(l => {
    const s = search.toLowerCase()
    const matchSearch = !s || l.name.toLowerCase().includes(s) || l.phone.includes(s) || l.company.toLowerCase().includes(s) || l.email.toLowerCase().includes(s)
    const matchStatus = statusFilter === 'all' || l.status === statusFilter
    const matchQuality = qualityFilter === 'all' || l.quality === qualityFilter
    return matchSearch && matchStatus && matchQuality
  })

  const paginated = filtered.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(filtered.length / perPage)

  return (
    <div style={{ display: 'flex', gap: 16, height: 'calc(100vh - 108px)' }}>
      {/* Main table */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <input
              value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search leads by name, phone, company..."
              style={{ width: '100%', background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 12px 8px 32px', color: C.txt, fontSize: 13, outline: 'none' }}
            />
          </div>
          {(['all', 'New', 'Contacted', 'Qualified'] as const).map(v => (
            <button key={v} onClick={() => { setStatusFilter(v); setPage(1) }} style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${statusFilter === v ? C.acc : C.bdr}`, background: statusFilter === v ? C.accD : C.card, color: statusFilter === v ? C.acc : C.txt2, fontSize: 12, cursor: 'pointer', fontWeight: statusFilter === v ? 600 : 400 }}>
              {v === 'all' ? 'All Status' : v}
            </button>
          ))}
          {(['all', 'Hot', 'Warm', 'Cold'] as const).map(v => (
            <button key={v} onClick={() => { setQualityFilter(v); setPage(1) }} style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${qualityFilter === v ? C.org : C.bdr}`, background: qualityFilter === v ? C.orgD : C.card, color: qualityFilter === v ? C.org : C.txt2, fontSize: 12, cursor: 'pointer', fontWeight: qualityFilter === v ? 600 : 400 }}>
              {v === 'all' ? 'All Quality' : v}
            </button>
          ))}
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt2, fontSize: 12, cursor: 'pointer', boxShadow: C.shadow }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Import CSV
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Lead
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[
            { label: 'Total', count: leads.length, color: C.txt2 },
            { label: 'Hot', count: leads.filter(l => l.quality === 'Hot').length, color: C.red },
            { label: 'Warm', count: leads.filter(l => l.quality === 'Warm').length, color: C.org },
            { label: 'Cold', count: leads.filter(l => l.quality === 'Cold').length, color: C.blu },
            { label: 'Qualified', count: leads.filter(l => l.status === 'Qualified').length, color: C.acc },
          ].map(s => (
            <div key={s.label} style={{ background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: C.shadow }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.count}</span>
              <span style={{ fontSize: 11, color: C.txt3 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: C.shadowMd }}>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.bdr}` }}>
                  {['Name', 'Contact', 'Company', 'Status', 'Quality', 'Source', 'Score', 'Last Contact'].map(h => (
                    <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 600, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map(lead => (
                  <tr key={lead.id} onClick={() => setSelected(lead)}
                    style={{ borderBottom: `1px solid ${C.bdr}`, cursor: 'pointer', background: selected?.id === lead.id ? `${C.acc}08` : 'transparent', transition: 'background 0.1s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = C.navHover }}
                    onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = selected?.id === lead.id ? `${C.acc}08` : 'transparent' }}>
                    <td style={{ padding: '10px 14px' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{lead.name}</div>
                      <div style={{ fontSize: 10, color: C.txt3, marginTop: 1 }}>{lead.country} · {lead.language}</div>
                    </td>
                    <td style={{ padding: '10px 14px' }}>
                      <div style={{ fontSize: 12, color: C.txt2 }}>{lead.phone}</div>
                      <div style={{ fontSize: 10, color: C.txt3 }}>{lead.email}</div>
                    </td>
                    <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>{lead.company}</td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: `${statusColor[lead.status]}18`, color: statusColor[lead.status] }}>{lead.status}</span>
                    </td>
                    <td style={{ padding: '10px 14px' }}>
                      <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: `${qualityColor[lead.quality]}18`, color: qualityColor[lead.quality] }}>{lead.quality}</span>
                    </td>
                    <td style={{ padding: '10px 14px', fontSize: 12, color: C.txt2 }}>
                      {lead.source}
                    </td>
                    <td style={{ padding: '10px 14px', minWidth: 100 }}><ScoreBar score={lead.score} /></td>
                    <td style={{ padding: '10px 14px', fontSize: 11, color: C.txt3, whiteSpace: 'nowrap' }}>{lead.lastContact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div style={{ padding: '10px 14px', borderTop: `1px solid ${C.bdr}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: C.txt3 }}>Showing {paginated.length} of {filtered.length} leads</span>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: C.card, color: page === 1 ? C.txt3 : C.txt2, cursor: page === 1 ? 'not-allowed' : 'pointer', fontSize: 12 }}>←</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${p === page ? C.acc : C.bdr}`, background: p === page ? C.accD : C.card, color: p === page ? C.acc : C.txt2, cursor: 'pointer', fontSize: 12, fontWeight: p === page ? 700 : 400 }}>{p}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${C.bdr}`, background: C.card, color: page === totalPages ? C.txt3 : C.txt2, cursor: page === totalPages ? 'not-allowed' : 'pointer', fontSize: 12 }}>→</button>
            </div>
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{ width: 300, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto', flexShrink: 0, boxShadow: C.shadowMd }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>Lead Details</div>
            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: C.txt3, cursor: 'pointer' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          {/* Avatar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${C.accG} 0%, ${C.bluD} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: C.acc }}>
              {selected.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.txt, textAlign: 'center' }}>{selected.name}</div>
            <div style={{ fontSize: 12, color: C.txt3, textAlign: 'center' }}>{selected.company}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: `${statusColor[selected.status]}18`, color: statusColor[selected.status] }}>{selected.status}</span>
              <span style={{ padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: `${qualityColor[selected.quality]}18`, color: qualityColor[selected.quality] }}>{selected.quality}</span>
            </div>
          </div>

          {/* Score */}
          <div style={{ background: C.cardH, borderRadius: 8, padding: 12 }}>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>AI Lead Score</div>
            <ScoreBar score={selected.score} />
          </div>

          {/* Contact info */}
          {[
            { label: 'Phone', value: selected.phone },
            { label: 'Email', value: selected.email },
            { label: 'Country', value: `${selected.country} · ${selected.language}` },
            { label: 'Source', value: selected.source },
            { label: 'Created', value: selected.createdAt },
            { label: 'Last Contact', value: selected.lastContact },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', gap: 10, fontSize: 12 }}>
              <span style={{ width: 80, color: C.txt3, flexShrink: 0 }}>{row.label}</span>
              <span style={{ color: C.txt, wordBreak: 'break-all' }}>{row.value}</span>
            </div>
          ))}

          {selected.notes && (
            <div style={{ background: C.cardH, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 4 }}>Notes</div>
              <div style={{ fontSize: 12, color: C.txt2, lineHeight: 1.5 }}>{selected.notes}</div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Initiate AI Call</button>
            <button style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 12, cursor: 'pointer' }}>Send WhatsApp</button>
            <button style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 12, cursor: 'pointer' }}>Book Meeting</button>
          </div>
        </div>
      )}
    </div>
  )
}
