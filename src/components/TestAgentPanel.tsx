import { useState, useEffect } from 'react'
import { useColors } from '../theme'

interface ScriptTurn {
  speaker: 'agent' | 'customer'
  text: string
  time: string
}

const sampleDialogues: ScriptTurn[] = [
  { speaker: 'agent', text: 'مرحبا بك في أقيون فويس، أنا طارق مساعدك الذكي. كيف أقدر أساعدك اليوم؟', time: '0:02' },
  { speaker: 'customer', text: 'هلا طارق، حاب أعرف طريقة حجز المواعيد الآلية وهل تشمل اللغة العربية والإنجليزية؟', time: '0:07' },
  { speaker: 'agent', text: 'أهلاً بك! طبعاً، نظامنا يتعامل مع المكالمات بالكامل باللغتين العربية والإنجليزي، ويقوم بحجز المواعيد وتأكيدها فوراً عبر البريد الإلكتروني.', time: '0:14' },
  { speaker: 'customer', text: 'That sounds perfect! Can you schedule a demo call for tomorrow morning?', time: '0:22' },
  { speaker: 'agent', text: 'Certainly! I have reserved a priority demo for tomorrow at 10:00 AM GST. You will receive an instant email update.', time: '0:30' },
]

export default function TestAgentPanel() {
  const C = useColors()
  const [isCalling, setIsCalling] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [activePersona, setActivePersona] = useState('Tariq (Bilingual Gulf Arabic & English)')
  const [transcript, setTranscript] = useState<ScriptTurn[]>([])
  const [currentTurnIdx, setCurrentTurnIdx] = useState(0)

  // Call Timer Effect
  useEffect(() => {
    let timer: any
    if (isCalling) {
      timer = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    } else {
      setSeconds(0)
      setTranscript([])
      setCurrentTurnIdx(0)
    }
    return () => clearInterval(timer)
  }, [isCalling])

  // Simulated Live Transcript Stream Effect
  useEffect(() => {
    let dialogueTimer: any
    if (isCalling && currentTurnIdx < sampleDialogues.length) {
      dialogueTimer = setTimeout(() => {
        setTranscript(prev => [...prev, sampleDialogues[currentTurnIdx]])
        setCurrentTurnIdx(prev => prev + 1)
      }, 3500)
    }
    return () => clearTimeout(dialogueTimer)
  }, [isCalling, currentTurnIdx])

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60)
    const secs = totalSec % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const toggleCall = () => {
    setIsCalling(prev => !prev)
  }

  const cardStyle = {
    background: C.card,
    border: `1px solid ${C.bdr}`,
    borderRadius: 14,
    boxShadow: C.shadowMd,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header & Persona Selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0 }}>Voice Agent Test Portal</h2>
          <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Interactive mobile console for testing real-time voice workflow execution</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: C.txt2 }}>Select Voice Persona:</label>
          <select
            value={activePersona}
            onChange={e => setActivePersona(e.target.value)}
            style={{
              padding: '8px 14px', borderRadius: 9, border: `1px solid ${C.bdr}`,
              background: C.card, color: C.txt, fontSize: 13, cursor: 'pointer',
              outline: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <option value="Tariq (Bilingual Gulf Arabic & English)">Tariq — Bilingual Gulf Arabic & English 🇦🇪</option>
            <option value="James (British English)">James — British English Real Estate 🇬🇧</option>
            <option value="Nour (Saudi Arabic)">Nour — Saudi Healthcare Concierge 🇸🇦</option>
            <option value="Raj (Indian Executive English)">Raj — Fintech Specialist 🇮🇳</option>
          </select>
        </div>
      </div>

      {/* Main Layout: Left Mobile Mockup | Right Real-Time Test Transcript & Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 24, alignItems: 'start' }}>
        {/* MOBILE PHONE MOCKUP SCREEN (Exact match to screenshot media_1785864770445.png) */}
        <div style={{
          width: 380,
          background: '#0b0e14',
          borderRadius: 40,
          padding: '24px 18px 24px 18px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4), 0 0 0 12px #181c26, 0 0 0 13px rgba(255,255,255,0.1)',
          display: 'flex', flexDirection: 'column', gap: 20,
          position: 'relative',
          color: '#ffffff',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          margin: '0 auto',
        }}>
          {/* Top Speaker Notch */}
          <div style={{ width: 60, height: 5, background: '#252a36', borderRadius: 3, margin: '0 auto 8px auto' }} />

          {/* Mobile Header Inside Screen */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#ffffff', fontWeight: 800, fontSize: 16,
              }}>
                A
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.2px' }}>Aqion Voice</div>
                <div style={{ fontSize: 9, color: '#6b7280', letterSpacing: '0.6px', fontWeight: 600, marginTop: 2 }}>AQION VOICE AGENT CONSOLE</div>
              </div>
            </div>

            {/* • READY Purple Badge */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '4px 10px',
              background: isCalling ? 'rgba(0,229,160,0.15)' : 'rgba(59, 48, 152, 0.4)',
              border: `1px solid ${isCalling ? 'rgba(0,229,160,0.4)' : 'rgba(167, 139, 250, 0.3)'}`,
              borderRadius: 20,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: isCalling ? '#00e5a0' : '#a78bfa' }} />
              <span style={{ fontSize: 10, color: isCalling ? '#00e5a0' : '#a78bfa', fontWeight: 700, letterSpacing: '0.6px' }}>
                {isCalling ? 'LIVE CALL' : '• READY'}
              </span>
            </div>
          </div>

          {/* Mobile Body: Concentric Glowing Rings Visualizer */}
          <div style={{
            height: 300, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 18,
            position: 'relative',
          }}>
            {/* Concentric Rings Circle */}
            <div style={{
              width: 190, height: 190, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(59,48,152,0.25) 0%, rgba(11,14,20,0.8) 70%)',
              border: `2px solid ${isCalling ? 'rgba(0, 229, 160, 0.4)' : 'rgba(88, 80, 236, 0.35)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              boxShadow: isCalling ? '0 0 35px rgba(0,229,160,0.25)' : '0 0 30px rgba(79, 70, 229, 0.15)',
            }}>
              <div style={{
                width: 140, height: 140, borderRadius: '50%',
                border: `1px stroke ${isCalling ? 'rgba(0, 229, 160, 0.6)' : 'rgba(88, 80, 236, 0.5)'}`,
                boxShadow: isCalling ? 'inset 0 0 20px rgba(0,229,160,0.3)' : 'inset 0 0 15px rgba(88,80,236,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: 90, height: 90, borderRadius: '50%',
                  background: isCalling ? 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)' : '#141926',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#ffffff', fontWeight: 700, fontSize: 24,
                  transition: 'all 0.3s',
                }}>
                  {isCalling ? '🎙️' : 'A'}
                </div>
              </div>
            </div>

            {/* Subtitle & Timer */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#6b7280', letterSpacing: '1px', textTransform: 'uppercase' }}>
                ADAPTIVE VOICE WORKFLOW
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#ffffff', margin: '4px 0', fontFamily: 'monospace', letterSpacing: '2px' }}>
                {formatTimer(seconds)}
              </div>
              <div style={{ fontSize: 12, color: '#9ca3af' }}>
                {isCalling ? 'Live conversation in progress...' : 'Ready for a live conversation'}
              </div>
            </div>
          </div>

          {/* Mobile Bottom Control Panel (Exact match to screenshot bottom bar) */}
          <div style={{
            background: '#141824',
            borderRadius: 24,
            padding: '16px 16px 20px 16px',
            display: 'flex', flexDirection: 'column', gap: 14,
            border: '1px solid #1e2536',
          }}>
            {/* Wide Start Call Button */}
            <button
              onClick={toggleCall}
              style={{
                width: '100%', padding: '14px', borderRadius: 14, border: 'none',
                background: isCalling ? '#ef4444' : '#4f46e5',
                color: '#ffffff', fontSize: 14, fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: isCalling ? '0 4px 14px rgba(239, 68, 68, 0.4)' : '0 4px 14px rgba(79, 70, 229, 0.4)',
                transition: 'all 0.2s',
              }}
            >
              {isCalling ? '■ End call' : '▶ Start call'}
            </button>

            {/* 3 Circular Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20, alignItems: 'center' }}>
              {/* Button 1: Mute */}
              <button
                onClick={() => setIsMuted(m => !m)}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: isMuted ? 'rgba(239,68,68,0.2)' : '#1e2536',
                  border: `1px solid ${isMuted ? '#ef4444' : '#2b3448'}`,
                  color: isMuted ? '#ef4444' : '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 16, transition: 'all 0.15s',
                }}
                title="Toggle Mute"
              >
                {isMuted ? '🔇' : '🎙️'}
              </button>

              {/* Button 2: End Call (Red) */}
              <button
                onClick={() => setIsCalling(false)}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'rgba(239,68,68,0.15)',
                  border: '1px solid rgba(239,68,68,0.4)',
                  color: '#f87171',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 16, transition: 'all 0.15s',
                }}
                title="End Call"
              >
                📞
              </button>

              {/* Button 3: Speaker */}
              <button
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: '#1e2536',
                  border: '1px solid #2b3448',
                  color: '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 16, transition: 'all 0.15s',
                }}
                title="Speaker Output"
              >
                🔊
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Real-Time Test Call Transcript Feed & System Metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Live Transcript Monitor */}
          <div style={{ ...cardStyle, padding: '20px 24px', minHeight: 380, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${C.bdr}`, paddingBottom: 12 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.txt, margin: 0 }}>Real-Time Test Transcript</h3>
                <p style={{ fontSize: 11, color: C.txt3, margin: '2px 0 0 0' }}>Live speech-to-text turns generated by voice agent</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: isCalling ? C.acc : C.txt3, background: isCalling ? `${C.acc}15` : C.cardH, padding: '3px 10px', borderRadius: 12 }}>
                {isCalling ? '● Live Streaming...' : 'Standby'}
              </span>
            </div>

            {!isCalling && transcript.length === 0 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.txt3, textAlign: 'center', gap: 8, padding: '40px 0' }}>
                <div style={{ fontSize: 32 }}>📱</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.txt2 }}>Click "Start Call" on the mobile mockup to test</div>
                <div style={{ fontSize: 12, maxWidth: 340 }}>Experience live bilingual speech recognition, turn-by-turn dialogue, and instant intent classification.</div>
              </div>
            )}

            {transcript.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 320, overflowY: 'auto', paddingRight: 4 }}>
                {transcript.map((t, idx) => {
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
                        <span style={{ fontSize: 11, fontWeight: 700, color: isAgent ? C.acc : C.blu }}>
                          {isAgent ? 'Tariq (AI Agent)' : 'Tester (Caller)'}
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
            )}
          </div>

          {/* Voice Engine Diagnostics */}
          <div style={{ ...cardStyle, padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, fontSize: 12 }}>
            <div>
              <span style={{ color: C.txt3, display: 'block', fontSize: 11 }}>STT Engine</span>
              <span style={{ fontWeight: 700, color: C.txt }}>Gladia Multilingual</span>
            </div>
            <div>
              <span style={{ color: C.txt3, display: 'block', fontSize: 11 }}>LLM Provider</span>
              <span style={{ fontWeight: 700, color: C.txt }}>OpenAI GPT-4o</span>
            </div>
            <div>
              <span style={{ color: C.txt3, display: 'block', fontSize: 11 }}>TTS Neural Voice</span>
              <span style={{ fontWeight: 700, color: C.txt }}>Azure Hamdan (UAE)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
