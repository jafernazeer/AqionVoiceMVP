import { useState } from 'react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import { metrics, analyticsData, funnelData } from '../data/mock'
import { useColors, useTheme } from '../theme'
import type { Period } from '../types'

export default function Overview() {
  const C = useColors()
  const { theme } = useTheme()
  const [period, setPeriod] = useState<Period>('week')
  const periods: Period[] = ['today', 'week', 'month', 'quarter', 'year']

  const cardStyle = {
    background: C.card, border: `1px solid ${C.bdr}`,
    borderRadius: 12, boxShadow: C.shadowMd,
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

  function KPICard({ label, value, sub, trend, color, icon }: { label: string; value: string; sub: string; trend?: number; color: string; icon: JSX.Element }) {
    const up = trend && trend > 0
    return (
      <div style={{ ...cardStyle, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 10, color: C.txt3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px' }}>{label}</span>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>{icon}</div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: C.txt, lineHeight: 1, letterSpacing: '-0.5px' }}>{value}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, color: C.txt3 }}>{sub}</span>
          {trend !== undefined && (
            <span style={{ fontSize: 11, fontWeight: 600, color: up ? C.acc : C.red, display: 'flex', alignItems: 'center', gap: 2 }}>
              {up ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Period selector */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, color: C.txt2 }}>
          Showing data for <span style={{ color: C.acc, fontWeight: 600 }}>March 2026</span>
          <span style={{ color: C.txt3 }}> · UAE time zone</span>
        </div>
        <div style={{ display: 'flex', gap: 3, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 9, padding: 3, boxShadow: C.shadow }}>
          {periods.map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: period === p ? 600 : 400, background: period === p ? (theme === 'light' ? C.acc : C.accD) : 'transparent', color: period === p ? (theme === 'light' ? '#fff' : C.acc) : C.txt2, transition: 'all 0.15s', textTransform: 'capitalize' }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 13 }}>
        <KPICard label="Total Leads" value={metrics.totalLeads.toLocaleString()} sub="Captured this period" trend={metrics.leadsTrend} color={C.acc}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>} />
        <KPICard label="Meetings Booked" value={metrics.meetingsBooked.toLocaleString()} sub="Auto-booked by AI" trend={metrics.meetingsTrend} color={C.pur}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
        <KPICard label="Total Calls" value={metrics.totalCalls.toLocaleString()} sub={`${metrics.answeredCalls.toLocaleString()} answered`} trend={metrics.callsTrend} color={C.blu}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>} />
        <KPICard label="Conversion Rate" value={`${metrics.conversionRate}%`} sub="Leads → Meeting booked" color={C.org}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>} />
      </div>

      {/* KPI Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 13 }}>
        <KPICard label="Leads Responded" value={metrics.leadsResponded.toLocaleString()} sub="AI response rate 87.9%" color={C.acc}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>} />
        <KPICard label="WhatsApp Messages" value={metrics.whatsappMessages.toLocaleString()} sub="Sent & received" color={C.acc}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>} />
        <KPICard label="Voice AI Cost" value={`$${metrics.voiceCost.toFixed(2)}`} sub="This period" color={C.org}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>} />
        <KPICard label="Top Channel" value={metrics.topChannel} sub="Highest lead volume" color={C.pur}
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>} />
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        {/* Activity chart */}
        <div style={{ ...cardStyle, padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.txt }}>Platform Activity</div>
              <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Leads, calls, meetings over time</div>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 11 }}>
              {[{ label: 'Leads', color: C.acc }, { label: 'Calls', color: C.blu }, { label: 'Meetings', color: C.pur }].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5, color: C.txt2 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: l.color }} />{l.label}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={analyticsData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                {[{ id: 'gLeads', color: C.acc }, { id: 'gCalls', color: C.blu }, { id: 'gMeetings', color: C.pur }].map(g => (
                  <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={g.color} stopOpacity={theme === 'light' ? 0.2 : 0.3} />
                    <stop offset="95%" stopColor={g.color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.bdr} vertical={false} />
              <XAxis dataKey="date" tick={{ fill: C.txt3, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.txt3, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="leads" name="Leads" stroke={C.acc} fill="url(#gLeads)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="calls" name="Calls" stroke={C.blu} fill="url(#gCalls)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="meetings" name="Meetings" stroke={C.pur} fill="url(#gMeetings)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Funnel */}
        <div style={{ ...cardStyle, padding: '18px 20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.txt, marginBottom: 4 }}>Conversion Funnel</div>
          <div style={{ fontSize: 11, color: C.txt3, marginBottom: 16 }}>Lead to deal pipeline</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {funnelData.map((f, i) => {
              const colors = [C.acc, '#22d3ee', C.blu, C.pur, C.org, C.red]
              const col = colors[i] || C.acc
              return (
                <div key={f.stage}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 11 }}>
                    <span style={{ color: C.txt2 }}>{f.stage}</span>
                    <span style={{ color: C.txt, fontWeight: 600 }}>{f.count.toLocaleString()} <span style={{ color: C.txt3, fontWeight: 400 }}>({f.pct}%)</span></span>
                  </div>
                  <div style={{ height: 5, background: C.bdr, borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${f.pct}%`, background: col, borderRadius: 3 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Channel breakdown + AI agents */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ ...cardStyle, padding: '18px 20px' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.txt, marginBottom: 4 }}>Channel Breakdown</div>
          <div style={{ fontSize: 11, color: C.txt3, marginBottom: 16 }}>Message volume by channel</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={[
              { ch: 'WhatsApp', v: 9820 }, { ch: 'Voice', v: 3291 }, { ch: 'Web Chat', v: 2140 },
              { ch: 'Inbound', v: 1876 }, { ch: 'Outbound', v: 1415 },
            ]} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.bdr} vertical={false} />
              <XAxis dataKey="ch" tick={{ fill: C.txt3, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.txt3, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="v" name="Volume" radius={[4, 4, 0, 0]}>
                {[C.acc, C.blu, C.pur, C.org, '#22d3ee'].map((color, i) => (
                  <Cell key={i} fill={color} fillOpacity={theme === 'light' ? 0.85 : 0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AI Agents */}
        <div style={{ ...cardStyle, padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.txt }}>AI Agents</div>
              <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Active voice personas</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 10px', background: theme === 'light' ? 'rgba(0,168,122,0.08)' : 'rgba(0,229,160,0.08)', border: `1px solid ${theme === 'light' ? 'rgba(0,168,122,0.25)' : 'rgba(0,229,160,0.25)'}`, borderRadius: 20, fontSize: 11, color: C.acc, fontWeight: 600 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.acc }} /> 6 Online
            </div>
          </div>
          {[
            { name: 'Fatima', lang: 'Gulf Arabic 🇦🇪', calls: 89 },
            { name: 'James', lang: 'British English 🇬🇧', calls: 67 },
            { name: 'Nour', lang: 'Saudi Arabic 🇸🇦', calls: 54 },
            { name: 'Raj', lang: 'Indian English 🇮🇳', calls: 43 },
            { name: 'Maryam', lang: 'Kuwaiti Arabic 🇰🇼', calls: 38 },
            { name: 'Layla', lang: 'Lebanese Arabic 🇱🇧', calls: 31 },
          ].map(agent => (
            <div key={agent.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: `1px solid ${C.bdr}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: theme === 'light' ? 'rgba(0,168,122,0.12)' : 'rgba(0,229,160,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: C.acc }}>
                  {agent.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.txt }}>{agent.name}</div>
                  <div style={{ fontSize: 10, color: C.txt3 }}>{agent.lang}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.txt }}>{agent.calls}</div>
                <div style={{ fontSize: 10, color: C.txt3 }}>calls today</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
