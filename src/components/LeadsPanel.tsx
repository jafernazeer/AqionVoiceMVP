import { useState } from 'react'
import { leads as mockLeads } from '../data/mock'
import { useColors, useTheme } from '../theme'
import type { Lead } from '../types'

export default function LeadsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const [leadsList, setLeadsList] = useState<Lead[]>(mockLeads)
  const [search, setSearch] = useState('')
  const [qualityFilter, setQualityFilter] = useState('all')
  const [selectedLead, setSelectedLead] = useState<Lead | null>(mockLeads[0])

  // Date & Time Filter state for Excel Download
  const [startDate, setStartDate] = useState('2026-03-01')
  const [endDate, setEndDate] = useState('2026-03-07')
  const [downloadQuality, setDownloadQuality] = useState('all')
  const [downloadSuccess, setDownloadSuccess] = useState(false)

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  const filteredLeads = leadsList.filter(l => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) ||
                        l.company.toLowerCase().includes(search.toLowerCase()) ||
                        l.phone.includes(search) ||
                        l.email.toLowerCase().includes(search.toLowerCase())
    const matchQuality = qualityFilter === 'all' || l.quality.toLowerCase() === qualityFilter.toLowerCase()
    return matchSearch && matchQuality
  })

  const handleDownloadExcel = () => {
    // Generate CSV content simulating Excel export
    const headers = ['Lead ID', 'Name', 'Phone', 'Email', 'Company', 'Quality', 'Status', 'Language', 'Country', 'Score', 'Created Date', 'Extracted Notes']
    const rows = filteredLeads
      .filter(l => downloadQuality === 'all' || l.quality.toLowerCase() === downloadQuality.toLowerCase())
      .map(l => [
        l.uid,
        `"${l.name}"`,
        `"${l.phone}"`,
        `"${l.email}"`,
        `"${l.company}"`,
        l.quality,
        l.status,
        l.language,
        l.country,
        l.score,
        l.createdAt,
        `"${l.notes.replace(/"/g, '""')}"`,
      ])

    const csvString = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Aqion_Voice_Leads_Report_${startDate}_to_${endDate}.csv`
    link.click()
    URL.revokeObjectURL(url)

    setDownloadSuccess(true)
    setTimeout(() => setDownloadSuccess(false), 3000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Search & Quality Filter */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search leads by name, company, or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '9px 12px 9px 36px',
              borderRadius: 9, border: `1px solid ${C.bdr}`,
              background: C.card, color: C.txt, fontSize: 13,
              outline: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'hot', 'warm', 'cold'].map(q => (
            <button
              key={q}
              onClick={() => setQualityFilter(q)}
              style={{
                padding: '7px 14px', borderRadius: 8, border: `1px solid ${C.bdr}`,
                background: qualityFilter === q ? (theme === 'light' ? C.acc : C.accD) : C.card,
                color: qualityFilter === q ? (theme === 'light' ? '#fff' : C.acc) : C.txt2,
                fontSize: 12, fontWeight: qualityFilter === q ? 600 : 400,
                cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.15s',
              }}
            >
              {q === 'all' ? 'All Leads' : q === 'hot' ? '🔥 Hot' : q === 'warm' ? '⚡ Warm' : '❄️ Cold'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Leads Table & Detail View */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        {/* Leads Table */}
        <div style={{ ...cardStyle, padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bdr}`, background: C.cardH, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>Captured Leads ({filteredLeads.length})</span>
            <span style={{ fontSize: 11, color: C.txt3 }}>Auto-extracted from live call transcripts</span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ background: C.card, borderBottom: `1px solid ${C.bdr}`, color: C.txt3, fontSize: 11, fontWeight: 600 }}>
                  <th style={{ padding: '12px 16px' }}>Lead Profile</th>
                  <th style={{ padding: '12px 16px' }}>Company</th>
                  <th style={{ padding: '12px 16px' }}>Quality</th>
                  <th style={{ padding: '12px 16px' }}>Language</th>
                  <th style={{ padding: '12px 16px' }}>Captured</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map(lead => {
                  const isSelected = selectedLead?.id === lead.id
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      style={{
                        borderBottom: `1px solid ${C.bdr}`, cursor: 'pointer',
                        background: isSelected ? (theme === 'light' ? 'rgba(0,168,122,0.06)' : C.cardH) : 'transparent',
                        transition: 'background 0.15s',
                      }}
                    >
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ fontWeight: 600, color: C.txt }}>{lead.name}</div>
                        <div style={{ fontSize: 11, color: C.txt3 }}>{lead.phone}</div>
                      </td>
                      <td style={{ padding: '12px 16px', color: C.txt2 }}>{lead.company}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{
                          fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 10,
                          background: lead.quality === 'Hot' ? 'rgba(239,68,68,0.15)' : lead.quality === 'Warm' ? `${C.org}20` : `${C.blu}20`,
                          color: lead.quality === 'Hot' ? C.red : lead.quality === 'Warm' ? C.org : C.blu,
                        }}>
                          {lead.quality === 'Hot' ? '🔥 Hot' : lead.quality === 'Warm' ? '⚡ Warm' : '❄️ Cold'} ({lead.score})
                        </span>
                      </td>
                      <td style={{ padding: '12px 16px', color: C.txt2, fontSize: 12 }}>{lead.language}</td>
                      <td style={{ padding: '12px 16px', color: C.txt3, fontSize: 11 }}>{lead.createdAt}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Detail Panel */}
        {selectedLead && (
          <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ borderBottom: `1px solid ${C.bdr}`, paddingBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.acc, textTransform: 'uppercase' }}>{selectedLead.uid}</span>
                <span style={{
                  fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 10,
                  background: selectedLead.quality === 'Hot' ? 'rgba(239,68,68,0.15)' : `${C.org}20`,
                  color: selectedLead.quality === 'Hot' ? C.red : C.org,
                }}>
                  {selectedLead.quality} Quality · Score {selectedLead.score}/100
                </span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: C.txt, margin: 0 }}>{selectedLead.name}</h3>
              <p style={{ fontSize: 13, color: C.txt2, margin: '2px 0 0 0' }}>{selectedLead.company} · {selectedLead.country}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: C.txt3 }}>Phone Number:</span>
                <span style={{ fontWeight: 600, color: C.txt }}>{selectedLead.phone}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: C.txt3 }}>Email Address:</span>
                <span style={{ fontWeight: 600, color: C.txt }}>{selectedLead.email}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: C.txt3 }}>Spoken Language:</span>
                <span style={{ fontWeight: 600, color: C.txt }}>{selectedLead.language}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: C.txt3 }}>Lead Status:</span>
                <span style={{ fontWeight: 600, color: C.acc }}>{selectedLead.status}</span>
              </div>
            </div>

            <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: C.txt3, textTransform: 'uppercase' }}>Extracted Transcript Notes</span>
              <p style={{ fontSize: 13, color: C.txt, margin: '6px 0 0 0', lineHeight: 1.4 }}>{selectedLead.notes || 'No extra notes recorded.'}</p>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM SECTION: Download Leads as Excel File with Date & Time Filter */}
      <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: C.txt, margin: 0 }}>Export Leads to Excel / CSV</h4>
            <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Download captured call leads filtered by date, time, and lead quality score</p>
          </div>
          {downloadSuccess && (
            <span style={{ fontSize: 12, color: C.acc, fontWeight: 600, background: `${C.acc}18`, padding: '4px 12px', borderRadius: 20 }}>
              ✓ Excel / CSV file downloaded!
            </span>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr) auto', gap: 12, alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: C.txt3, display: 'block', marginBottom: 4 }}>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: C.txt3, display: 'block', marginBottom: 4 }}>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
            />
          </div>

          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: C.txt3, display: 'block', marginBottom: 4 }}>Lead Quality Filter</label>
            <select
              value={downloadQuality}
              onChange={e => setDownloadQuality(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
            >
              <option value="all">All Lead Qualities</option>
              <option value="hot">🔥 Hot Leads Only</option>
              <option value="warm">⚡ Warm Leads Only</option>
              <option value="cold">❄️ Cold Leads Only</option>
            </select>
          </div>

          <button
            onClick={handleDownloadExcel}
            style={{
              padding: '9px 20px', borderRadius: 9, border: 'none',
              background: C.acc, color: 'white', fontWeight: 600, fontSize: 13,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '0 2px 8px rgba(0,168,122,0.25)', transition: 'all 0.15s',
            }}
          >
            📊 Download Excel (.csv)
          </button>
        </div>
      </div>
    </div>
  )
}
