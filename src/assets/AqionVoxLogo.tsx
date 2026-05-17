interface LogoProps { collapsed?: boolean; theme?: 'dark' | 'light' }

export function AqionVoxIcon({ size = 32 }: { size?: number }) {
  return (
    <img
      src="/aqionvoxicon.png"
      alt="AqionVox icon"
      width={size}
      height={size}
      style={{ display: 'block', objectFit: 'contain', flexShrink: 0 }}
    />
  )
}

export function AqionVoxLogo({ collapsed = false, theme = 'light' }: LogoProps) {
  if (collapsed) return <AqionVoxIcon size={30} />

  const textColor = theme === 'light' ? '#0d1b2e' : '#e8ecf4'
  const subColor  = theme === 'light' ? '#8099b8' : '#556380'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <AqionVoxIcon size={36} />
      <div style={{ lineHeight: 1 }}>
        <div style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 16,
          color: textColor,
          letterSpacing: '-0.3px',
          lineHeight: 1.15,
        }}>
          AqionVox
        </div>
        <div style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 10,
          color: subColor,
          marginTop: 2,
          letterSpacing: '0.1px',
        }}>
          by AqionLabs
        </div>
      </div>
    </div>
  )
}
