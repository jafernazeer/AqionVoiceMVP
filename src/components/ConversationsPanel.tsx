import { useState } from 'react'
import { conversations } from '../data/mock'
import type { Conversation } from '../types'
import { useColors, useTheme } from '../theme'

export default function ConversationsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const accentTxt = theme === 'light' ? 'white' : '#060a14'

  const statusConfig: Record<string, { color: string; label: string }> = {
    open:     { color: C.org,  label: 'Open' },
    resolved: { color: C.acc,  label: 'Resolved' },
    assigned: { color: C.blu,  label: 'Assigned' },
  }

  const journeyEvents = [
    { time: 'Mar 3, 09:10 AM', channel: 'whatsapp', type: 'Message', icon: '💬', desc: 'Lead sent first inquiry about clinic appointment pricing', color: C.acc },
    { time: 'Mar 3, 09:10 AM', channel: 'whatsapp', type: 'AI Response', icon: '🤖', desc: 'AI responded with pricing details and booking offer', color: C.blu },
    { time: 'Mar 3, 09:13 AM', channel: 'whatsapp', type: 'Meeting Intent', icon: '📅', desc: 'AI detected meeting booking intent', color: C.pur },
    { time: 'Mar 3, 09:13 AM', channel: 'whatsapp', type: 'Booking Confirmed', icon: '✅', desc: 'Appointment booked: Mar 4, 10:00 AM via Cal.com', color: C.acc },
    { time: 'Mar 3, 09:15 AM', channel: 'voice', type: 'Inbound Call', icon: '📞', desc: 'AI voice call — 2:34 min — Gulf Arabic — Fatima agent', color: C.blu },
    { time: 'Mar 3, 09:15 AM', channel: 'voice', type: 'Lead Qualified', icon: '⭐', desc: 'Lead score updated: 45 → 88 (Hot). Enterprise interest confirmed.', color: C.org },
    { time: 'Mar 4, 10:00 AM', channel: 'meeting', type: 'Demo Meeting', icon: '🎯', desc: 'Attended enterprise demo — 45 min — Solutions team', color: C.pur },
    { time: 'Mar 4, 11:30 AM', channel: 'whatsapp', type: 'Follow-up', icon: '💬', desc: 'AI sent post-demo follow-up with enterprise proposal', color: C.acc },
  ]

  const [selected, setSelected] = useState<Conversation | null>(conversations[0])
  const [channelFilter, setChannelFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = conversations.filter(c => {
    const matchCh = channelFilter === 'all' || c.channel === channelFilter
    const matchSt = statusFilter === 'all' || c.status === statusFilter
    return matchCh && matchSt
  })

  return (
    <div style={{ display: 'flex', gap: 16, height: 'calc(100vh - 108px)' }}>
      {/* Left: conversation list */}
      <div style={{ width: 300, display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'voice', 'whatsapp'] as const).map(ch => (
            <button key={ch} onClick={() => setChannelFilter(ch)} style={{ flex: 1, padding: '6px 8px', borderRadius: 8, border: `1px solid ${channelFilter === ch ? C.acc : C.bdr}`, background: channelFilter === ch ? C.accD : C.card, color: channelFilter === ch ? C.acc : C.txt2, fontSize: 11, cursor: 'pointer', fontWeight: channelFilter === ch ? 600 : 400, textTransform: 'capitalize' }}>
              {ch === 'all' ? 'All' : ch === 'voice' ? '📞 Voice' : '💬 WA'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'open', 'resolved', 'assigned'] as const).map(st => (
            <button key={st} onClick={() => setStatusFilter(st)} style={{ flex: 1, padding: '5px 4px', borderRadius: 6, border: `1px solid ${statusFilter === st ? (statusConfig[st]?.color || C.acc) : C.bdr}`, background: statusFilter === st ? `${statusConfig[st]?.color || C.acc}15` : C.card, color: statusFilter === st ? (statusConfig[st]?.color || C.acc) : C.txt3, fontSize: 10, cursor: 'pointer', fontWeight: statusFilter === st ? 600 : 400, textTransform: 'capitalize' }}>
              {st}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { label: 'Open', count: conversations.filter(c => c.status === 'open').length, color: C.org },
            { label: 'Unread', count: conversations.reduce((sum, c) => sum + c.unread, 0), color: C.red },
          ].map(s => (
            <div key={s.label} style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 12px', display: 'flex', gap: 8, alignItems: 'center', boxShadow: C.shadow }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.count}</span>
              <span style={{ fontSize: 11, color: C.txt3 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* List */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto' }}>
          {filtered.map(conv => {
            const isSelected = selected?.id === conv.id
            const stCfg = statusConfig[conv.status]
            return (
              <div key={conv.id} onClick={() => setSelected(conv)} style={{ background: isSelected ? `${C.acc}08` : C.card, border: `1px solid ${isSelected ? C.acc : C.bdr}`, borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'all 0.15s', boxShadow: C.shadow }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.txt }}>{conv.leadName}</div>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    {conv.unread > 0 && <span style={{ background: C.red, color: 'white', fontSize: 10, fontWeight: 700, borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{conv.unread}</span>}
                    <span style={{ fontSize: 10, color: C.txt3 }}>{conv.lastAt}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                  <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 4, background: conv.channel === 'voice' ? C.bluD : C.accD, color: conv.channel === 'voice' ? C.blu : C.acc }}>
                    {conv.channel === 'voice' ? '📞 Voice' : '💬 WA'}
                  </span>
                  <span style={{ fontSize: 10, color: stCfg.color }}>● {stCfg.label}</span>
                </div>
                <div style={{ fontSize: 11, color: C.txt3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', direction: /[؀-ۿ]/.test(conv.lastMessage) ? 'rtl' : 'ltr' }}>{conv.lastMessage}</div>
                {conv.assignedTo && <div style={{ fontSize: 10, color: C.pur, marginTop: 3 }}>→ {conv.assignedTo}</div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Right: Journey timeline */}
      <div style={{ flex: 1, background: C.card, border: `1px solid ${C.bdr}`, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: C.shadowMd }}>
        {selected ? (
          <>
            {/* Header */}
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.bdr}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.txt }}>{selected.leadName} — Customer Journey</div>
                <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>Unified timeline across all channels · {selected.phone}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${C.bdr}`, background: 'transparent', color: C.txt2, fontSize: 11, cursor: 'pointer' }}>Assign</button>
                <button style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>Mark Resolved</button>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 15, top: 0, bottom: 0, width: 2, background: C.bdr }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {journeyEvents.map((event, i) => (
                    <div key={i} style={{ display: 'flex', gap: 16, position: 'relative', paddingBottom: 20 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${event.color}20`, border: `2px solid ${event.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0, position: 'relative', zIndex: 1 }}>
                        {event.icon}
                      </div>
                      <div style={{ flex: 1, paddingTop: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: event.color }}>{event.type}</span>
                          <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 4, background: `${event.color}15`, color: event.color, textTransform: 'capitalize' }}>{event.channel}</span>
                          <span style={{ fontSize: 10, color: C.txt3, marginLeft: 'auto' }}>{event.time}</span>
                        </div>
                        <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '10px 12px', fontSize: 12, color: C.txt2, lineHeight: 1.5 }}>
                          {event.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick reply */}
            <div style={{ padding: '12px 20px', borderTop: `1px solid ${C.bdr}`, display: 'flex', gap: 8 }}>
              <input placeholder="Send a message..." style={{ flex: 1, background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 12px', color: C.txt, fontSize: 13, outline: 'none' }} />
              <select style={{ background: C.inputBg, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: '8px 10px', color: C.txt2, fontSize: 12, outline: 'none', cursor: 'pointer' }}>
                <option>WhatsApp</option>
                <option>SMS</option>
              </select>
              <button style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: C.acc, color: accentTxt, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Send</button>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.txt3} strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            <p style={{ color: C.txt3, fontSize: 13 }}>Select a conversation to view journey</p>
          </div>
        )}
      </div>
    </div>
  )
}
