import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from 'recharts'
import { metrics, analyticsData, funnelData } from '../data/mock'
import { useColors, useTheme } from '../theme'
import type { Period } from '../types'

export default function Overview() {
  const C = useColors()
  const { theme } = useTheme()
  const [period, setPeriod] = useState<Period>('week')
  const periods: Period[] = ['today', 'week', 'month', 'quarter', 'year']

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null
    return (
      <div style={{ background: C.cardH, border: `1px solid ${C.bdr2}`, borderRadius: 8, padding: '10px 14px', fontSize: 12, boxShadow: C.shadowMd }}>
        <p style={{ color: C.txt2, marginBottom: 6, fontWeight: 600 }}>{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: p.color }} />
            <span style={{ color: C.txt2 }}>{p.name}:</span>
            <span style={{ color: C.txt, fontWeight: 600 }}>{p.value}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="dashboard-panel overview-panel" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header bar & Period Filter */}
      <div className="panel-heading overview-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0, letterSpacing: '-0.3px' }}>Voice Call Overview</h2>
          <p style={{ fontSize: 12, color: C.txt3, margin: '3px 0 0 0' }}>Real-time voice AI performance metrics for UAE & Gulf operations</p>
        </div>
        <div className="period-filter" style={{ display: 'flex', gap: 4, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: 3, boxShadow: C.shadow }}>
          {periods.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: '6px 14px', borderRadius: 7, border: 'none', cursor: 'pointer',
                fontSize: 12, fontWeight: period === p ? 600 : 400,
                background: period === p ? (theme === 'light' ? C.acc : C.accD) : 'transparent',
                color: period === p ? (theme === 'light' ? '#fff' : C.acc) : C.txt2,
                transition: 'all 0.15s', textTransform: 'capitalize',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* TOP 3 METRICS CARDS ONLY */}
      <div className="metric-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {/* Metric 1: Total AI Calls */}
        <div style={{ ...cardStyle, padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: C.txt3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total AI Calls</span>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `${C.acc}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.acc }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.txt, lineHeight: 1, letterSpacing: '-0.8px' }}>
            {metrics.totalCalls.toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: C.txt3 }}>{metrics.answeredCalls.toLocaleString()} answered ({((metrics.answeredCalls / metrics.totalCalls) * 100).toFixed(1)}%)</span>
            <span style={{ fontWeight: 600, color: C.acc, display: 'flex', alignItems: 'center', gap: 2 }}>
              ↑ {metrics.callsTrend}%
            </span>
          </div>
        </div>

        {/* Metric 2: Total Lead Captured */}
        <div style={{ ...cardStyle, padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: C.txt3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Lead Captured</span>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `${C.blu}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blu }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.txt, lineHeight: 1, letterSpacing: '-0.8px' }}>
            {metrics.totalLeadsCaptured.toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: C.txt3 }}>Live transcription extraction</span>
            <span style={{ fontWeight: 600, color: C.acc, display: 'flex', alignItems: 'center', gap: 2 }}>
              ↑ {metrics.leadsTrend}%
            </span>
          </div>
        </div>

        {/* Metric 3: Total Meetings Booked */}
        <div style={{ ...cardStyle, padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: C.txt3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Meetings Booked</span>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `${C.pur}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.pur }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, color: C.txt, lineHeight: 1, letterSpacing: '-0.8px' }}>
            {metrics.totalMeetingsBooked.toLocaleString()}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: C.txt3 }}>Auto-scheduled by Voice AI</span>
            <span style={{ fontWeight: 600, color: C.acc, display: 'flex', alignItems: 'center', gap: 2 }}>
              ↑ {metrics.meetingsTrend}%
            </span>
          </div>
        </div>
      </div>

      {/* MINIMAL VOICE ANALYTICS CHARTS */}
      <div className="analytics-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Minimal Call Volume Chart */}
        <div className="analytics-card" style={{ ...cardStyle, padding: '20px 24px' }}>
          <div className="analytics-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.txt }}>Voice Call Analytics</div>
              <div style={{ fontSize: 12, color: C.txt3, marginTop: 2 }}>Daily call volume, captured leads, and booked meetings</div>
            </div>
            <div className="chart-legend" style={{ display: 'flex', gap: 16, fontSize: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.txt2 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: C.acc }} />Calls
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.txt2 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: C.blu }} />Leads
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.txt2 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: C.pur }} />Meetings
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={analyticsData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gCalls" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.acc} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={C.acc} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.blu} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={C.blu} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gMeetings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.pur} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={C.pur} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.bdr} vertical={false} />
              <XAxis dataKey="date" tick={{ fill: C.txt3, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.txt3, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="calls" name="Calls" stroke={C.acc} fill="url(#gCalls)" strokeWidth={2.5} dot={false} />
              <Area type="monotone" dataKey="leads" name="Leads" stroke={C.blu} fill="url(#gLeads)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="meetings" name="Meetings" stroke={C.pur} fill="url(#gMeetings)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Minimal Funnel Breakdown */}
        <div style={{ ...cardStyle, padding: '20px 24px' }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.txt, marginBottom: 4 }}>Call Conversion Funnel</div>
          <div style={{ fontSize: 12, color: C.txt3, marginBottom: 18 }}>AI intake to scheduled booking</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {funnelData.map((f, i) => {
              const barColors = [C.acc, C.blu, '#22d3ee', C.pur, C.org]
              const col = barColors[i] || C.acc
              return (
                <div key={f.stage}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12 }}>
                    <span style={{ color: C.txt2 }}>{f.stage}</span>
                    <span style={{ color: C.txt, fontWeight: 600 }}>
                      {f.count.toLocaleString()} <span style={{ color: C.txt3, fontWeight: 400 }}>({f.pct}%)</span>
                    </span>
                  </div>
                  <div style={{ height: 6, background: C.bdr, borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${f.pct}%`, background: col, borderRadius: 3, transition: 'width 0.3s' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Voice Personas Card */}
      <div className="personas-card" style={{ ...cardStyle, padding: '20px 24px' }}>
        <div className="personas-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.txt }}>Active Voice AI Personas</div>
            <div style={{ fontSize: 12, color: C.txt3, marginTop: 2 }}>Deploys bilingual speech models for client call handling</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: theme === 'light' ? 'rgba(0,168,122,0.08)' : 'rgba(0,229,160,0.08)', border: `1px solid ${theme === 'light' ? 'rgba(0,168,122,0.22)' : 'rgba(0,229,160,0.22)'}`, borderRadius: 20, fontSize: 12, color: C.acc, fontWeight: 600 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.acc }} /> 4 Active Personas
          </div>
        </div>

        <div className="personas-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {[
            { name: 'Tariq', role: 'Executive Assistant', lang: 'Bilingual Gulf Arabic / English 🇦🇪', calls: '1,420 calls', badge: 'Primary' },
            { name: 'James', role: 'Real Estate Advisor', lang: 'British English 🇬🇧', calls: '890 calls', badge: 'Active' },
            { name: 'Nour', role: 'Healthcare Concierge', lang: 'Saudi Arabic 🇸🇦', calls: '640 calls', badge: 'Active' },
            { name: 'Raj', role: 'Fintech Specialist', lang: 'Indian Executive English 🇮🇳', calls: '341 calls', badge: 'Active' },
          ].map(p => (
            <div key={p.name} style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${C.acc}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: C.acc }}>
                  {p.name[0]}
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.acc, padding: '2px 8px', borderRadius: 10, background: `${C.acc}15` }}>{p.badge}</span>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.txt }}>{p.name}</div>
                <div style={{ fontSize: 11, color: C.txt3 }}>{p.role}</div>
              </div>
              <div style={{ fontSize: 11, color: C.txt2, borderTop: `1px solid ${C.bdr}`, paddingTop: 6, display: 'flex', justifyContent: 'space-between' }}>
                <span>{p.lang}</span>
                <span style={{ fontWeight: 600, color: C.txt }}>{p.calls}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
