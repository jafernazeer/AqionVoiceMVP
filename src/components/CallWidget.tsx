import { useColors } from '../theme'

interface CallWidgetProps {
  onOpenTestAgent: () => void
}

export default function CallWidget({ onOpenTestAgent }: CallWidgetProps) {
  const C = useColors()

  return (
    <div
      className="call-widget"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
      }}
    >
      <button
        aria-label="Open voice agent test console"
        onClick={onOpenTestAgent}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 20px',
          borderRadius: 30,
          border: 'none',
          background: 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)',
          color: '#ffffff',
          fontWeight: 700,
          fontSize: 13,
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 168, 122, 0.35)',
          transition: 'transform 0.15s, boxShadow 0.15s',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 168, 122, 0.45)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 168, 122, 0.35)'
        }}
        title="Open Voice Agent Test Console"
      >
        <div style={{
          width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
        }}>
          🎙️
        </div>
        <span className="call-widget-label">Test Voice Agent</span>
      </button>
    </div>
  )
}
