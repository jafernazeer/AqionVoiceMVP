import { useState } from 'react'
import { meetings as mockMeetings } from '../data/mock'
import { useColors, useTheme } from '../theme'
import type { Meeting } from '../types'

export default function MeetingsPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const [meetingsList] = useState<Meeting[]>(mockMeetings)
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  const filteredMeetings = meetingsList.filter(m => filterStatus === 'all' || m.status.toLowerCase() === filterStatus.toLowerCase())

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Header & Quick Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0 }}>Client Bookings & Consultations</h2>
          <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Appointments auto-scheduled by Aqion Voice agents via Cal.com</p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {['all', 'confirmed', 'pending', 'completed'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              style={{
                padding: '6px 14px', borderRadius: 8, border: `1px solid ${C.bdr}`,
                background: filterStatus === st ? (theme === 'light' ? C.acc : C.accD) : C.card,
                color: filterStatus === st ? (theme === 'light' ? '#fff' : C.acc) : C.txt2,
                fontSize: 12, fontWeight: filterStatus === st ? 600 : 400,
                cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.15s',
              }}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Aesthetic Bookings Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {filteredMeetings.map(meeting => (
          <div
            key={meeting.id}
            style={{
              ...cardStyle, padding: '20px 22px',
              display: 'flex', flexDirection: 'column', gap: 14,
              borderTop: `4px solid ${meeting.status === 'Confirmed' ? C.acc : meeting.status === 'Pending' ? C.org : C.blu}`,
              transition: 'transform 0.15s, boxShadow 0.15s',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.acc, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {meeting.source}
                </span>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: C.txt, margin: '2px 0 0 0' }}>{meeting.leadName}</h3>
                <p style={{ fontSize: 12, color: C.txt3, margin: '1px 0 0 0' }}>{meeting.company} · {meeting.phone}</p>
              </div>

              <span style={{
                fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 12,
                background: meeting.status === 'Confirmed' ? `${C.acc}20` : meeting.status === 'Pending' ? `${C.org}20` : `${C.blu}20`,
                color: meeting.status === 'Confirmed' ? C.acc : meeting.status === 'Pending' ? C.org : C.blu,
              }}>
                ● {meeting.status}
              </span>
            </div>

            <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16 }}>📅</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>{meeting.startTime}</div>
                  <div style={{ fontSize: 11, color: C.txt3 }}>Duration: {meeting.duration} Minutes</div>
                </div>
              </div>
              <a
                href={meeting.calLink}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: 11, fontWeight: 600, color: C.acc,
                  background: `${C.acc}15`, padding: '5px 12px', borderRadius: 8,
                  textDecoration: 'none', transition: 'background 0.15s',
                }}
              >
                View Cal.com ↗
              </a>
            </div>

            <div style={{ fontSize: 12, color: C.txt2, lineHeight: 1.4 }}>
              <strong style={{ color: C.txt, display: 'block', marginBottom: 2 }}>Call Context Notes:</strong>
              {meeting.notes}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
