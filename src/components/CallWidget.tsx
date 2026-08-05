import { useState, useRef } from 'react'
import { useColors, useTheme } from '../theme'

// Inline SVG icons — no external dependency needed
const PhoneIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.88a16 16 0 0 0 6.27 6.27l1.06-.73a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)
const MicIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8"/>
  </svg>
)
const PhoneOffIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-.7a2 2 0 0 1 2.11.45 19.38 19.38 0 0 0 2.81.7A2 2 0 0 1 22 18.18V21a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.42 19.42 0 0 1 4.9 13.29M2 2l20 20"/>
    <path d="M10.45 5.08A13.9 13.9 0 0 1 12 5c7 0 12.5 5.5 12.5 5.5s-1.58 2.59-4.08 4.42M9 9a3 3 0 0 0 0 4.92"/>
  </svg>
)
const SpinnerIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
)

export default function CallWidget() {
  const { theme } = useTheme()
  const C = useColors()
  
  const [isOpen, setIsOpen] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  
  const wsRef = useRef<WebSocket | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const audioContextRef = useRef<AudioContext | null>(null)

  const connectWebSocket = () => {
    if (wsRef.current) return
    const ws = new WebSocket('ws://localhost:8000/ws/voice')
    ws.binaryType = 'arraybuffer'
    
    ws.onopen = () => {
      setIsConnected(true)
    }
    
    ws.onmessage = async (event) => {
      if (typeof event.data === 'string') {
        try {
          const msg = JSON.parse(event.data)
          if (msg.type === 'transcript') setTranscript(msg.text)
          if (msg.type === 'llm_response') setAiResponse(msg.text)
          if (msg.type === 'tts_complete') setIsProcessing(false)
        } catch (e) {
          console.error("Error parsing WS JSON:", e)
        }
      } else if (event.data instanceof ArrayBuffer) {
        // Play audio
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
        }
        try {
          const audioBuffer = await audioContextRef.current.decodeAudioData(event.data)
          const source = audioContextRef.current.createBufferSource()
          source.buffer = audioBuffer
          source.connect(audioContextRef.current.destination)
          source.start()
        } catch (err) {
          console.error("Error playing audio:", err)
        }
      }
    }
    
    ws.onclose = () => {
      setIsConnected(false)
      wsRef.current = null
    }
    
    wsRef.current = ws
  }

  const disconnectWebSocket = () => {
    if (wsRef.current) {
      wsRef.current.close()
    }
    setIsOpen(false)
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      audioChunksRef.current = []
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data)
        }
      }
      
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const arrayBuffer = await audioBlob.arrayBuffer()
        
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          setIsProcessing(true)
          setTranscript('Sending audio...')
          setAiResponse('')
          wsRef.current.send(arrayBuffer)
        }
        
        stream.getTracks().forEach(track => track.stop())
      }
      
      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start()
      setIsRecording(true)
    } catch (err) {
      console.error("Error accessing mic:", err)
      alert("Could not access microphone.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  return (
    <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 100 }}>
      {isOpen ? (
        <div style={{ 
          width: 320, 
          background: C.bg, 
          border: `1px solid ${C.bdr}`, 
          borderRadius: 16, 
          boxShadow: C.shadowLg,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ padding: '16px', background: C.card, borderBottom: `1px solid ${C.bdr}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: C.txt1 }}>Aqionlabs AI Agent</div>
              <div style={{ fontSize: 12, color: isConnected ? '#10b981' : C.txt3, display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: isConnected ? '#10b981' : C.txt3 }} />
                {isConnected ? 'Connected' : 'Connecting...'}
              </div>
            </div>
            <button 
              onClick={disconnectWebSocket}
              style={{ background: '#ef4444', border: 'none', color: 'white', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            >
              <PhoneOffIcon size={18} />
            </button>
          </div>
          
          <div style={{ padding: '24px 16px', flex: 1, minHeight: 180, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {transcript && (
              <div style={{ alignSelf: 'flex-end', background: '#3b82f6', color: 'white', padding: '8px 12px', borderRadius: '12px 12px 0 12px', fontSize: 14, maxWidth: '80%' }}>
                {transcript}
              </div>
            )}
            
            {isProcessing && !aiResponse && (
              <div style={{ alignSelf: 'flex-start', background: C.card, color: C.txt2, padding: '8px 12px', borderRadius: '12px 12px 12px 0', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, border: `1px solid ${C.bdr}` }}>
                <SpinnerIcon size={16} /> Thinking...
              </div>
            )}
            
            {aiResponse && (
              <div style={{ alignSelf: 'flex-start', background: C.card, color: C.txt1, padding: '8px 12px', borderRadius: '12px 12px 12px 0', fontSize: 14, maxWidth: '85%', border: `1px solid ${C.bdr}` }}>
                {aiResponse}
              </div>
            )}
          </div>
          
          <div style={{ padding: '16px', display: 'flex', justifyContent: 'center', borderTop: `1px solid ${C.bdr}` }}>
            <button
              onMouseDown={startRecording}
              onMouseUp={stopRecording}
              onMouseLeave={stopRecording}
              disabled={!isConnected || isProcessing}
              style={{ 
                background: isRecording ? '#ef4444' : '#3b82f6', 
                border: 'none', 
                color: 'white', 
                width: 64, 
                height: 64, 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                cursor: (isConnected && !isProcessing) ? 'pointer' : 'not-allowed',
                opacity: (isConnected && !isProcessing) ? 1 : 0.5,
                transform: isRecording ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.2s',
                boxShadow: isRecording ? '0 0 20px rgba(239, 68, 68, 0.4)' : C.shadowMd
              }}
            >
              <MicIcon size={28} />
            </button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 11, color: C.txt3, paddingBottom: 16 }}>
            {isRecording ? 'Release to send' : 'Hold to speak'}
          </div>
        </div>
      ) : (
        <button 
          onClick={() => { setIsOpen(true); connectWebSocket(); }}
          style={{ 
            background: '#3b82f6', 
            border: 'none', 
            color: 'white', 
            width: 64, 
            height: 64, 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            cursor: 'pointer',
            boxShadow: '0 10px 25px rgba(59, 130, 246, 0.5)'
          }}
        >
          <PhoneIcon size={28} />
        </button>
      )}
    </div>
  )
}
