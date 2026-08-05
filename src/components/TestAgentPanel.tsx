import { useState, useEffect, useRef } from 'react'
import Vapi from '@vapi-ai/web'
import { useColors, useTheme } from '../theme'

const VAPI_PUBLIC_KEY = '6dbefa7a-7a06-416f-a207-4702d564c97f'
const VAPI_ASSISTANT_ID = 'e2eaf5e0-2335-475d-b915-a2261fa0d197'

interface ScriptTurn {
  speaker: 'agent' | 'customer'
  text: string
  time: string
}

export default function TestAgentPanel() {
  const C = useColors()
  const { theme } = useTheme()

  const [isCalling, setIsCalling] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [callStatus, setCallStatus] = useState('Ready to connect with Sameer')
  const [isSpeechActive, setIsSpeechActive] = useState(false)
  const [volumeLevel, setVolumeLevel] = useState(0)
  const [transcript, setTranscript] = useState<ScriptTurn[]>([])

  const vapiRef = useRef<Vapi | null>(null)

  // Initialize Vapi SDK Instance & Attach Event Listeners
  useEffect(() => {
    try {
      const vapi = new Vapi(VAPI_PUBLIC_KEY)
      vapiRef.current = vapi

      vapi.on('call-start', () => {
        setIsCalling(true)
        setConnecting(false)
        setCallStatus('Call connected with Sameer')
      })

      vapi.on('call-end', () => {
        setIsCalling(false)
        setConnecting(false)
        setIsSpeechActive(false)
        setCallStatus('Call ended — Ready to connect')
      })

      vapi.on('speech-start', () => {
        setIsSpeechActive(true)
        setCallStatus('Sameer is speaking...')
      })

      vapi.on('speech-end', () => {
        setIsSpeechActive(false)
        setCallStatus('Listening to caller...')
      })

      vapi.on('volume-level', (vol: number) => {
        setVolumeLevel(vol)
      })

      vapi.on('message', (message: any) => {
        if (message.type === 'transcript') {
          const isFinal = message.transcriptType === 'final'
          const role = message.role === 'assistant' ? 'agent' : 'customer'
          const text = message.transcript

          if (text && text.trim() && isFinal) {
            const now = new Date()
            const timeStr = `${now.getMinutes()}:${now.getSeconds() < 10 ? '0' : ''}${now.getSeconds()}`
            setTranscript(prev => {
              const last = prev[prev.length - 1]
              if (last && last.speaker === role && last.text === text) return prev
              return [...prev, { speaker: role, text, time: timeStr }]
            })
          }
        }
      })

      vapi.on('error', (err: any) => {
        console.error('Vapi Web SDK Error:', err)
        setConnecting(false)
        setIsCalling(false)
        setCallStatus('Call error / Disconnected')
      })
    } catch (e) {
      console.error('Failed to initialize Vapi instance', e)
    }

    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop()
      }
    }
  }, [])

  // Call Timer Effect
  useEffect(() => {
    let timer: any
    if (isCalling) {
      timer = setInterval(() => {
        setSeconds(prev => prev + 1)
      }, 1000)
    } else {
      setSeconds(0)
    }
    return () => clearInterval(timer)
  }, [isCalling])

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60)
    const secs = totalSec % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleToggleCall = async () => {
    if (!vapiRef.current) return

    if (isCalling || connecting) {
      vapiRef.current.stop()
      setIsCalling(false)
      setConnecting(false)
    } else {
      setConnecting(true)
      setCallStatus('Connecting to Sameer...')
      try {
        await vapiRef.current.start(VAPI_ASSISTANT_ID)
      } catch (err) {
        console.error('Error starting Vapi call:', err)
        setConnecting(false)
        setCallStatus('Failed to start call')
      }
    }
  }

  const handleToggleMute = () => {
    if (!vapiRef.current) return
    const nextMute = !isMuted
    setIsMuted(nextMute)
    vapiRef.current.setMuted(nextMute)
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
          <p style={{ fontSize: 12, color: C.txt3, margin: '2px 0 0 0' }}>Live Vapi Web SDK integration for assistant <strong>Sameer</strong></p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: isCalling ? 'rgba(0,229,160,0.12)' : 'rgba(59, 48, 152, 0.1)', border: `1px solid ${isCalling ? 'rgba(0,229,160,0.3)' : 'rgba(167, 139, 250, 0.3)'}`, borderRadius: 20 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: isCalling ? '#00e5a0' : '#a78bfa' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: isCalling ? C.acc : '#a78bfa', letterSpacing: '0.4px' }}>
            {isCalling ? 'VAPI SAMEER LIVE' : 'VAPI READY · ID: e2ea...d197'}
          </span>
        </div>
      </div>

      {/* 3-Panel Studio Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 370px 1fr', gap: 20, alignItems: 'start' }}>
        
        {/* PANEL 1: VOICE AGENT & VAPI CONFIGURATION */}
        <div style={{ ...cardStyle, padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ borderBottom: `1px solid ${C.bdr}`, paddingBottom: 12 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.acc, letterSpacing: '0.6px', textTransform: 'uppercase' }}>VAPI AGENT PROFILE</div>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: C.txt, margin: '2px 0 0 0' }}>Sameer</h3>
            <p style={{ fontSize: 11, color: C.txt3, margin: '2px 0 0 0' }}>Org ID: e63becc1-e0c5-454c-b1b0-14ad35d04690</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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

          {/* Vapi Keys Specs */}
          <div style={{ borderTop: `1px solid ${C.bdr}`, paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>SDK Status:</span>
              <span style={{ fontWeight: 600, color: C.acc }}>Vapi Web SDK Connected</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Public Key:</span>
              <span style={{ fontWeight: 600, color: C.txt, fontFamily: 'monospace' }}>6dbe...c97f</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: C.txt3 }}>Assistant ID:</span>
              <span style={{ fontWeight: 600, color: C.txt, fontFamily: 'monospace' }}>e2ea...d197</span>
            </div>
          </div>
        </div>

        {/* PANEL 2: MOBILE MOCKUP CONSOLE */}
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
                <div style={{ fontSize: 9, color: '#6b7280', letterSpacing: '0.6px', fontWeight: 600, marginTop: 1 }}>SAMEER · VAPI AGENT</div>
              </div>
            </div>

            {/* • READY / LIVE Purple Badge */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '4px 10px',
              background: isCalling ? 'rgba(0,229,160,0.15)' : connecting ? 'rgba(234,179,8,0.2)' : 'rgba(59, 48, 152, 0.4)',
              border: `1px solid ${isCalling ? 'rgba(0,229,160,0.4)' : connecting ? 'rgba(234,179,8,0.5)' : 'rgba(167, 139, 250, 0.3)'}`,
              borderRadius: 20,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: isCalling ? '#00e5a0' : connecting ? '#eab308' : '#a78bfa' }} />
              <span style={{ fontSize: 9, color: isCalling ? '#00e5a0' : connecting ? '#eab308' : '#a78bfa', fontWeight: 700, letterSpacing: '0.6px' }}>
                {isCalling ? 'SAMEER LIVE' : connecting ? 'CONNECTING...' : '• READY'}
              </span>
            </div>
          </div>

          {/* Mobile Body: Dynamic Glowing Visualizer Rings */}
          <div style={{
            height: 270, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 16,
            position: 'relative',
          }}>
            {/* Dynamic Concentric Rings Circle */}
            <div style={{
              width: 175 + Math.min(volumeLevel * 40, 25),
              height: 175 + Math.min(volumeLevel * 40, 25),
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(59,48,152,0.3) 0%, rgba(11,14,20,0.8) 70%)',
              border: `2px solid ${isCalling ? (isSpeechActive ? '#00e5a0' : 'rgba(0, 229, 160, 0.5)') : 'rgba(88, 80, 236, 0.35)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              boxShadow: isCalling ? `0 0 ${25 + Math.min(volumeLevel * 50, 30)}px rgba(0,229,160,0.35)` : '0 0 30px rgba(79, 70, 229, 0.15)',
              transition: 'all 0.15s ease-out',
            }}>
              <div style={{
                width: 125, height: 125, borderRadius: '50%',
                border: `1px solid ${isCalling ? 'rgba(0, 229, 160, 0.6)' : 'rgba(88, 80, 236, 0.5)'}`,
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
                  {isCalling ? (isSpeechActive ? '🗣️' : '🎙️') : 'S'}
                </div>
              </div>
            </div>

            {/* Subtitle & Timer */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#6b7280', letterSpacing: '1px', textTransform: 'uppercase' }}>
                VAPI VOICE WORKFLOW
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#ffffff', margin: '3px 0', fontFamily: 'monospace', letterSpacing: '2px' }}>
                {formatTimer(seconds)}
              </div>
              <div style={{ fontSize: 11, color: isCalling ? '#00e5a0' : '#9ca3af', fontWeight: 500 }}>
                {callStatus}
              </div>
            </div>
          </div>

          {/* Mobile Bottom Control Panel */}
          <div style={{
            background: '#141824',
            borderRadius: 20,
            padding: '14px 14px 18px 14px',
            display: 'flex', flexDirection: 'column', gap: 12,
            border: '1px solid #1e2536',
          }}>
            {/* Wide Start/End Call Button */}
            <button
              onClick={handleToggleCall}
              disabled={connecting}
              style={{
                width: '100%', padding: '12px', borderRadius: 12, border: 'none',
                background: isCalling ? '#ef4444' : connecting ? '#eab308' : '#4f46e5',
                color: '#ffffff', fontSize: 13, fontWeight: 700,
                cursor: connecting ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: isCalling ? '0 4px 14px rgba(239, 68, 68, 0.4)' : '0 4px 14px rgba(79, 70, 229, 0.4)',
                transition: 'all 0.2s',
              }}
            >
              {connecting ? '⏳ Connecting to Sameer...' : isCalling ? '■ End call' : '▶ Start call with Sameer'}
            </button>

            {/* 3 Circular Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center' }}>
              {/* Mute */}
              <button
                onClick={handleToggleMute}
                disabled={!isCalling}
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: isMuted ? 'rgba(239,68,68,0.2)' : '#1e2536',
                  border: `1px solid ${isMuted ? '#ef4444' : '#2b3448'}`,
                  color: isMuted ? '#ef4444' : '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: isCalling ? 'pointer' : 'not-allowed',
                  opacity: isCalling ? 1 : 0.5,
                  fontSize: 15, transition: 'all 0.15s',
                }}
                title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
              >
                {isMuted ? '🔇' : '🎙️'}
              </button>

              {/* End Call */}
              <button
                onClick={handleToggleCall}
                disabled={!isCalling && !connecting}
                style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'rgba(239,68,68,0.15)',
                  border: '1px solid rgba(239,68,68,0.4)',
                  color: '#f87171',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: (isCalling || connecting) ? 'pointer' : 'not-allowed',
                  opacity: (isCalling || connecting) ? 1 : 0.5,
                  fontSize: 15, transition: 'all 0.15s',
                }}
                title="End Call"
              >
                📞
              </button>

              {/* Speaker */}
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

        {/* PANEL 3: REAL-TIME VAPI TRANSCRIPT & PIPELINE LOGS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Live Transcript Monitor */}
          <div style={{ ...cardStyle, padding: '20px 24px', minHeight: 400, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${C.bdr}`, paddingBottom: 12 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.txt, margin: 0 }}>Vapi Live Call Transcript</h3>
                <p style={{ fontSize: 11, color: C.txt3, margin: '2px 0 0 0' }}>Real-time dialogue turns streamed directly from Sameer</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: isCalling ? C.acc : C.txt3, background: isCalling ? `${C.acc}15` : C.cardH, padding: '4px 12px', borderRadius: 12 }}>
                {isCalling ? '● Live Vapi Connection' : 'Idle / Ready'}
              </span>
            </div>

            {!isCalling && transcript.length === 0 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.txt3, textAlign: 'center', gap: 10, padding: '50px 0' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${C.acc}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.acc, fontSize: 22 }}>
                  📞
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.txt2 }}>Click "Start call with Sameer" on the phone console</div>
                <div style={{ fontSize: 12, maxWidth: 360, color: C.txt3 }}>
                  Connect your microphone to speak with Sameer live. Transcripts will stream turn-by-turn in real time.
                </div>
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
                          {isAgent ? 'Sameer (Vapi AI Agent)' : 'You (Caller)'}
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

          {/* Engine Specs Bar */}
          <div style={{ ...cardStyle, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.txt3, textTransform: 'uppercase', letterSpacing: '0.6px' }}>Vapi Assistant Integration Specs</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, fontSize: 12 }}>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>Assistant Name</span>
                <span style={{ fontWeight: 700, color: C.acc }}>Sameer</span>
              </div>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>Public API Key</span>
                <span style={{ fontWeight: 700, color: C.blu }}>6dbe...c97f</span>
              </div>
              <div style={{ background: C.cardH, border: `1px solid ${C.bdr}`, borderRadius: 8, padding: 10 }}>
                <span style={{ fontSize: 10, color: C.txt3, display: 'block' }}>Assistant ID</span>
                <span style={{ fontWeight: 700, color: C.pur }}>e2ea...d197</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
