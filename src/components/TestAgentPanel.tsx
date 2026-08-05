import { useState, useEffect } from 'react'
import { useColors, useTheme } from '../theme'

interface ScriptTurn {
  speaker: 'agent' | 'customer'
  text: string
  time: string
}

const sampleDialogues: ScriptTurn[] = [
  { speaker: 'agent', text: 'Hello and welcome to Aqion Voice. I am your AI assistant running on Cartesia Sonic 3.5. How may I assist you today?', time: '0:02' },
  { speaker: 'customer', text: 'Hi! I want to inquire about setting up automated voice triage for our customer support hotline.', time: '0:07' },
  { speaker: 'agent', text: 'Certainly! Our AI pipeline combines Deepgram Flux STT with OpenAI GPT-4.1 to deliver sub-200ms latency voice conversations.', time: '0:14' },
  { speaker: 'customer', text: 'That sounds impressive. Can you schedule an executive demo with our technical team for tomorrow morning?', time: '0:22' },
  { speaker: 'agent', text: 'I have successfully scheduled a priority executive demo for tomorrow at 10:00 AM GST. You will receive an instant confirmation update.', time: '0:30' },
]

export default function TestAgentPanel() {
  const C = useColors()
  const { theme } = useTheme()
  const [isCalling, setIsCalling] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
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
      }, 3200)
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
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: C.txt, margin: 0, letterSpacing: '-0.3px' }}>Voice Agent Test Studio</h2>
          <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Interactive console for real-time pipeline testing, neural voice synthesis, and live transcript streaming</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: theme === 'light' ? 'rgba(0,168,122,0.08)' : 'rgba(0,229,160,0.08)', border: `1px solid ${theme === 'light' ? 'rgba(0,168,122,0.22)' : 'rgba(0,229,160,0.22)'}`, borderRadius: 20 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: C.acc }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: C.acc, letterSpacing: '0.4px' }}>ENGINE ONLINE · 142ms LATENCY</span>
        </div>
      </div>

      {/* 3-Panel Studio Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 370px 1fr', gap: 20, alignItems: 'start' }}>
        
        {/* PANEL 1: VOICE AGENT CONFIGURATION */}
        <div style={{ ...cardStyle, padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ borderBottom: `1px solid ${C.bdr}`, paddingBottom: 12 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: C.txt, margin: 0 }}>Voice Agent Configuration</h3>
            <p style={{ fontSize: 11, color: C.txt3, margin: '2px 0 0 0' }}>Active stack parameters for real-time execution</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Config Item 1: TTS / STT */}
            <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.acc} strokeWidth="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8"/></svg>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.6px' }}>TTS / SPEECH RECOGNITION</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Deepgram - Flux General English</div>
            </div>

            {/* Config Item 2: MODEL */}
            <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.blu} strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.6px' }}>MODEL</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>OpenAI - GPT 4.1</div>
            </div>

            {/* Config Item 3: VOICE */}
            <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.pur} strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.6px' }}>VOICE</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.txt }}>Cartesia - sonic 3.5</div>
            </div>
          </div>

          {/* Additional Parameters */}
          <div style={{ borderTop: `1px solid ${C.bdr}`, paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Sampling Rate:</span>
              <span style={{ fontWeight: 600, color: C.txt }}>24,000 Hz</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Temperature:</span>
              <span style={{ fontWeight: 600, color: C.txt }}>0.4 (Low Variance)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Interrupt Threshold:</span>
              <span style={{ fontWeight: 600, color: C.txt }}>300ms</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Streaming Strategy:</span>
              <span style={{ fontWeight: 600, color: C.acc }}>Sentence-Chunking</span>
            </div>
          </div>
        </div>

        {/* PANEL 2: MOBILE MOCKUP CONSOLE (Exact match to screenshot media_1785864770445.png) */}
        <div style={{
          width: 370,
          background: '#0b0e14',
          borderRadius: 40,
          padding: '22px 16px 22px 16px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4), 0 0 0 10px #181c26, 0 0 0 11px rgba(255,255,255,0.08)',
          display: 'flex', flexDirection: 'column', gap: 18,
          position: 'relative',
          color: '#ffffff',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          margin: '0 auto',
        }}>
          {/* Top Speaker Notch */}
          <div style={{ width: 56, height: 5, background: '#252a36', borderRadius: 3, margin: '0 auto 6px auto' }} />

          {/* Mobile Header Inside Screen */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#ffffff', fontWeight: 800, fontSize: 15,
              }}>
                A
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.2px' }}>Aqion Voice</div>
                <div style={{ fontSize: 9, color: '#6b7280', letterSpacing: '0.6px', fontWeight: 600, marginTop: 1 }}>AQION VOICE AGENT CONSOLE</div>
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
              <span style={{ fontSize: 9, color: isCalling ? '#00e5a0' : '#a78bfa', fontWeight: 700, letterSpacing: '0.6px' }}>
                {isCalling ? 'LIVE CALL' : '• READY'}
              </span>
            </div>
          </div>

          {/* Mobile Body: Concentric Glowing Rings Visualizer */}
          <div style={{
            height: 270, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 16,
            position: 'relative',
          }}>
            {/* Concentric Rings Circle */}
            <div style={{
              width: 175, height: 175, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(59,48,152,0.25) 0%, rgba(11,14,20,0.8) 70%)',
              border: `2px solid ${isCalling ? 'rgba(0, 229, 160, 0.4)' : 'rgba(88, 80, 236, 0.35)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              boxShadow: isCalling ? '0 0 35px rgba(0,229,160,0.25)' : '0 0 30px rgba(79, 70, 229, 0.15)',
            }}>
              <div style={{
                width: 125, height: 125, borderRadius: '50%',
                border: `1px stroke ${isCalling ? 'rgba(0, 229, 160, 0.6)' : 'rgba(88, 80, 236, 0.5)'}`,
                boxShadow: isCalling ? 'inset 0 0 20px rgba(0,229,160,0.3)' : 'inset 0 0 15px rgba(88,80,236,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: isCalling ? 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)' : '#141926',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#ffffff', fontWeight: 700, fontSize: 22,
                  transition: 'all 0.3s',
                }}>
                  {isCalling ? '🎙️' : 'A'}
                </div>
              </div>
            </div>

            {/* Subtitle & Timer */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#6b7280', letterSpacing: '1px', textTransform: 'uppercase' }}>
                ADAPTIVE VOICE WORKFLOW
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#ffffff', margin: '3px 0', fontFamily: 'monospace', letterSpacing: '2px' }}>
                {formatTimer(seconds)}
              </div>
              <div style={{ fontSize: 11, color: '#9ca3af' }}>
                {isCalling ? 'Sonic 3.5 live streaming...' : 'Ready for a live conversation'}
              </div>
            </div>
          </div>

          {/* Mobile Bottom Control Panel (Exact match to screenshot bottom bar) */}
          <div style={{
            background: '#141824',
            borderRadius: 20,
            padding: '14px 14px 18px 14px',
            display: 'flex', flexDirection: 'column', gap: 12,
            border: '1px solid #1e2536',
          }}>
            {/* Wide Start Call Button */}
            <button
              onClick={toggleCall}
              style={{
                width: '100%', padding: '12px', borderRadius: 12, border: 'none',
                background: isCalling ? '#ef4444' : '#4f46e5',
                color: '#ffffff', fontSize: 13, fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: isCalling ? '0 4px 14px rgba(239, 68, 68, 0.4)' : '0 4px 14px rgba(79, 70, 229, 0.4)',
                transition: 'all 0.2s',
              }}
            >
              {isCalling ? '■ End call' : '▶ Start call'}
            </button>

            {/* 3 Circular Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center' }}>
              {/* Button 1: Mute */}
              <button
                onClick={() => setIsMuted(m => !m)}
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: isMuted ? 'rgba(239,68,68,0.2)' : '#1e2536',
                  border: `1px solid ${isMuted ? '#ef4444' : '#2b3448'}`,
                  color: isMuted ? '#ef4444' : '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 15, transition: 'all 0.15s',
                }}
                title="Toggle Mute"
              >
                {isMuted ? '🔇' : '🎙️'}
              </button>

              {/* Button 2: End Call (Red) */}
              <button
                onClick={() => setIsCalling(false)}
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'rgba(239,68,68,0.15)',
                  border: '1px solid rgba(239,68,68,0.4)',
                  color: '#f87171',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 15, transition: 'all 0.15s',
                }}
                title="End Call"
              >
                📞
              </button>

              {/* Button 3: Speaker */}
              <button
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: '#1e2536',
                  border: '1px solid #2b3448',
                  color: '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  fontSize: 15, transition: 'all 0.15s',
                }}
                title="Speaker Output"
              >
                🔊
              </button>
            </div>
          </div>
        </div>

        {/* PANEL 3: REAL-TIME TEST CALL TRANSCRIPT & PIPELINE LOGS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Live Transcript Monitor */}
          <div style={{ ...cardStyle, padding: '20px 24px', minHeight: 400, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${C.bdr}`, paddingBottom: 12 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.txt, margin: 0 }}>Real-Time Live Call Transcript</h3>
                <p style={{ fontSize: 11, color: C.txt3, margin: '2px 0 0 0' }}>Streaming dialogue turns from Deepgram STT to Cartesia Sonic 3.5</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: isCalling ? C.acc : C.txt3, background: isCalling ? `${C.acc}15` : C.cardH, padding: '4px 12px', borderRadius: 12 }}>
                {isCalling ? '● Streaming Live Audio...' : 'Idle / Ready'}
              </span>
            </div>

            {!isCalling && transcript.length === 0 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.txt3, textAlign: 'center', gap: 10, padding: '50px 0' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${C.acc}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.acc, fontSize: 22 }}>
                  🎙️
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.txt2 }}>Click "Start Call" on the mobile console to test</div>
                <div style={{ fontSize: 12, maxWidth: 360, color: C.txt3 }}>Test real-time speech recognition, sub-200ms neural text-to-speech rendering, and conversation flow.</div>
              </div>
            )}

            {transcript.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 330, overflowY: 'auto', paddingRight: 4 }}>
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
                          {isAgent ? 'Aqion Voice Agent (Sonic 3.5)' : 'Tester (Caller)'}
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

          {/* Engine Latency Timeline Meter */}
          <div style={{ ...cardStyle, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.6px' }}>Pipeline Latency Breakdown</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, fontSize: 12 }}>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>STT Processing</span>
                <span style={{ fontWeight: 700, color: C.acc }}>~38ms</span>
              </div>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>LLM Generation</span>
                <span style={{ fontWeight: 700, color: C.blu }}>~64ms</span>
              </div>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>TTS Synthesis</span>
                <span style={{ fontWeight: 700, color: C.pur }}>~40ms</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
