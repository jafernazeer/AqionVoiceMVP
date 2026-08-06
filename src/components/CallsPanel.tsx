import { useState, useEffect } from 'react'
import { useAppData } from '../store/AppData'
import { useColors, useTheme } from '../theme'
import type { CallLog } from '../types'

export default function CallsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const { callLogs } = useAppData()
  const [selectedCall, setSelectedCall] = useState<CallLog>(callLogs[0])

  useEffect(() => {
    setSelectedCall(prev => (callLogs.some(l => l.id === prev.id) ? prev : callLogs[0]))
  }, [callLogs])
  const [search, setSearch] = useState('')
  const [filterResult, setFilterResult] = useState<string>('all')

  // Date & Time Filter state for Report Download
  const [startDate, setStartDate] = useState('2026-03-01')
  const [endDate, setEndDate] = useState('2026-03-07')
  const [timeRange, setTimeRange] = useState('all')
  const [exportFormat, setExportFormat] = useState('CSV')
  const [downloadSuccess, setDownloadSuccess] = useState(false)

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  const filteredLogs = callLogs.filter(log => {
    const matchSearch = log.leadName.toLowerCase().includes(search.toLowerCase()) ||
                        log.phone.includes(search) ||
                        log.agent.name.toLowerCase().includes(search.toLowerCase())
    const matchResult = filterResult === 'all' || log.result === filterResult
    return matchSearch && matchResult
  })

  const handleDownloadReport = () => {
    const reportData = filteredLogs.map(l => ({
      ID: l.id,
      Date: l.date,
      Lead: l.leadName,
      Phone: l.phone,
      Agent: l.agent.name,
      Language: l.agent.language,
      Result: l.result,
      Duration: l.duration,
      Summary: l.summary,
    }))

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Aqion_Voice_Transcripts_Report_${startDate}_to_${endDate}.${exportFormat.toLowerCase()}`
    a.click()
    URL.revokeObjectURL(url)

    setDownloadSuccess(true)
    setTimeout(() => setDownloadSuccess(false), 3000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Search & Filter Bar */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: C.txt3 }}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search by caller, phone, or agent..."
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

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select
            value={filterResult}
            onChange={e => setFilterResult(e.target.value)}
            style={{
              padding: '9px 14px', borderRadius: 9, border: `1px solid ${C.bdr}`,
              background: C.card, color: C.txt, fontSize: 13, cursor: 'pointer',
              outline: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <option value="all">All Call Results</option>
            <option value="Meeting Booked">Meeting Booked</option>
            <option value="Qualified Lead">Qualified Lead</option>
            <option value="Escalated">Escalated</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Main Content: Left Past Calls List | Right Selected Call & Transcript Viewer */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 18 }}>
        {/* Past Calls List */}
        <div style={{ ...cardStyle, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bdr}`, background: C.cardH, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>Past Call Records</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: C.acc, background: `${C.acc}15`, padding: '2px 8px', borderRadius: 10 }}>
              {filteredLogs.length} Calls
            </span>
          </div>

          <div style={{ maxHeight: 520, overflowY: 'auto' }}>
            {filteredLogs.map(log => {
              const isSelected = selectedCall.id === log.id
              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedCall(log)}
                  style={{
                    padding: '14px 18px', borderBottom: `1px solid ${C.bdr}`,
                    cursor: 'pointer',
                    background: isSelected ? (theme === 'light' ? 'rgba(0,168,122,0.06)' : C.cardH) : 'transparent',
                    borderLeft: isSelected ? `4px solid ${C.acc}` : '4px solid transparent',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>{log.leadName}</span>
                    <span style={{ fontSize: 11, color: C.txt3 }}>{log.date}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: C.txt2 }}>{log.phone}</span>
                    <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 6, background: log.callType === 'Inbound' ? `${C.acc}18` : `${C.blu}18`, color: log.callType === 'Inbound' ? C.acc : C.blu, fontWeight: 600 }}>
                      {log.callType}
                    </span>
                    <span style={{ fontSize: 11, color: C.txt3, marginLeft: 'auto' }}>⏱ {log.duration}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 11, color: C.txt3 }}>Agent: {log.agent.name} {log.agent.flag}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10,
                      background: log.result === 'Meeting Booked' ? `${C.acc}20` : log.result === 'Qualified Lead' ? `${C.blu}20` : `${C.org}20`,
                      color: log.result === 'Meeting Booked' ? C.acc : log.result === 'Qualified Lead' ? C.blu : C.org,
                    }}>
                      {log.result}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected Call & Transcript Viewer */}
        <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Call Header info */}
          <div style={{ borderBottom: `1px solid ${C.bdr}`, paddingBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0 }}>{selectedCall.leadName}</h3>
                <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>{selectedCall.phone} · {selectedCall.date}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                <span style={{
                  fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 12,
                  background: selectedCall.result === 'Meeting Booked' ? `${C.acc}20` : `${C.blu}20`,
                  color: selectedCall.result === 'Meeting Booked' ? C.acc : C.blu,
                }}>
                  {selectedCall.result}
                </span>
                <span style={{ fontSize: 11, color: C.txt3 }}>Cost: {selectedCall.cost}</span>
              </div>
            </div>

            {/* AI Summary */}
            <div style={{ marginTop: 12, background: `${C.acc}10`, border: `1px solid ${C.acc}25`, borderRadius: 10, padding: '12px 14px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: C.acc, textTransform: 'uppercase', letterSpacing: '0.5px' }}>AI Call Summary</span>
              <p style={{ fontSize: 13, color: C.txt, margin: '4px 0 0 0', lineHeight: 1.4 }}>{selectedCall.summary}</p>
            </div>
          </div>

          {/* Turn-by-Turn Transcript */}
          <div>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.txt, display: 'block', marginBottom: 12 }}>
              Turn-by-Turn Dialogue Transcript ({selectedCall.transcript.length} turns)
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 280, overflowY: 'auto', paddingRight: 4 }}>
              {selectedCall.transcript.map((t, idx) => {
                const isAgent = t.speaker === 'agent'
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex', flexDirection: 'column',
                      alignItems: isAgent ? 'flex-start' : 'flex-end',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: isAgent ? C.acc : C.blu }}>
                        {isAgent ? `AI Agent (${selectedCall.agent.name})` : 'Customer'}
                      </span>
                      <span style={{ fontSize: 10, color: C.txt3 }}>{t.time}</span>
                    </div>
                    <div style={{
                      maxWidth: '85%', padding: '10px 14px', borderRadius: 12,
                      background: isAgent ? (theme === 'light' ? `${C.acc}12` : C.cardH) : (theme === 'light' ? '#f0f4fa' : '#1e293b'),
                      color: C.txt, fontSize: 13, lineHeight: 1.4,
                      border: `1px solid ${isAgent ? `${C.acc}25` : C.bdr}`,
                    }}>
                      {t.text}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: Download Transcription Report with Date & Time Filters */}
      <div style={{ ...cardStyle, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: C.txt, margin: 0 }}>Download Transcription Report</h4>
            <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Export full conversation logs & call metrics for specific timeframes</p>
          </div>
          {downloadSuccess && (
            <span style={{ fontSize: 12, color: C.acc, fontWeight: 600, background: `${C.acc}18`, padding: '4px 12px', borderRadius: 20 }}>
              ✓ Report downloaded successfully!
            </span>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) auto', gap: 12, alignItems: 'end' }}>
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
            <label style={{ fontSize: 11, fontWeight: 600, color: C.txt3, display: 'block', marginBottom: 4 }}>Time Period</label>
            <select
              value={timeRange}
              onChange={e => setTimeRange(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
            >
              <option value="all">Full Day (24 Hours)</option>
              <option value="morning">Morning (08:00 - 12:00 GST)</option>
              <option value="afternoon">Afternoon (12:00 - 17:00 GST)</option>
              <option value="evening">Evening (17:00 - 22:00 GST)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 11, fontWeight: 600, color: C.txt3, display: 'block', marginBottom: 4 }}>Format</label>
            <select
              value={exportFormat}
              onChange={e => setExportFormat(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: C.card, color: C.txt, fontSize: 12, outline: 'none' }}
            >
              <option value="CSV">CSV Spreadsheet (.csv)</option>
              <option value="JSON">JSON Data (.json)</option>
              <option value="PDF">PDF Report (.pdf)</option>
            </select>
          </div>

          <button
            onClick={handleDownloadReport}
            style={{
              padding: '9px 20px', borderRadius: 9, border: 'none',
              background: C.acc, color: 'white', fontWeight: 600, fontSize: 13,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '0 2px 8px rgba(0,168,122,0.25)', transition: 'all 0.15s',
            }}
          >
            📥 Download Report
          </button>
        </div>
      </div>
    </div>
  )
}
