import type { Panel } from '../types'
import { useColors, useTheme } from '../theme'
import { AqionVoxLogo } from '../assets/AqionVoxLogo'

interface NavItem { id: Panel; label: string; icon: JSX.Element; badge?: number }

const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
  { id: 'leads', label: 'Leads', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, badge: 3 },
  { id: 'conversations', label: 'Conversations', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, badge: 6 },
  { id: 'calls', label: 'Call Logs', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
  { id: 'meetings', label: 'Meetings', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, badge: 2 },
  { id: 'whatsapp', label: 'WhatsApp', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>, badge: 5 },
  { id: 'settings', label: 'Settings', icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
]

interface Props {
  active: Panel; onSelect: (p: Panel) => void
  collapsed: boolean; onToggle: () => void
}

export default function Sidebar({ active, onSelect, collapsed, onToggle }: Props) {
  const C = useColors()
  const { theme } = useTheme()

  const menuIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  )

  return (
    <aside style={{
      width: collapsed ? 60 : 216, minWidth: collapsed ? 60 : 216,
      background: C.sidebar,
      borderRight: `1px solid ${C.bdr}`,
      boxShadow: theme === 'light' ? '1px 0 0 0 #e4eaf4, 2px 0 8px rgba(13,27,46,0.04)' : 'none',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1), min-width 0.22s cubic-bezier(0.4,0,0.2,1)',
      overflow: 'hidden', zIndex: 10,
    }}>
      {/* Logo row */}
      <div style={{
        padding: collapsed ? '16px 0' : '16px 16px',
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        borderBottom: `1px solid ${C.bdr}`,
        minHeight: 60,
      }}>
        {!collapsed && <AqionVoxLogo theme={theme} />}
        {collapsed && <AqionVoxLogo collapsed theme={theme} />}
        {!collapsed && (
          <button
            onClick={onToggle}
            aria-label="Collapse sidebar"
            style={{ background: 'none', border: 'none', color: C.txt3, cursor: 'pointer', padding: 4, borderRadius: 6, display: 'flex', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = C.txt2)}
            onMouseLeave={e => (e.currentTarget.style.color = C.txt3)}
          >
            {menuIcon}
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: 1 }}>
        {collapsed && (
          <button
            onClick={onToggle}
            aria-label="Expand sidebar"
            style={{ background: 'none', border: 'none', color: C.txt3, cursor: 'pointer', padding: '9px', display: 'flex', justifyContent: 'center', marginBottom: 6, borderRadius: 8 }}
          >
            {menuIcon}
          </button>
        )}
        {navItems.map(item => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              title={collapsed ? item.label : undefined}
              aria-label={item.label}
              style={{
                display: 'flex', alignItems: 'center', gap: 9,
                padding: collapsed ? '10px 0' : '8px 11px',
                borderRadius: 8, border: 'none', cursor: 'pointer',
                background: isActive
                  ? (theme === 'light' ? `${C.acc}12` : C.accD)
                  : 'transparent',
                color: isActive ? C.acc : C.txt2,
                fontWeight: isActive ? 600 : 400,
                fontSize: 13, width: '100%',
                transition: 'all 0.15s',
                justifyContent: collapsed ? 'center' : 'flex-start',
                position: 'relative',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = C.navHover }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
            >
              <span style={{ flexShrink: 0, color: isActive ? C.acc : C.txt3, display: 'flex' }}>{item.icon}</span>
              {!collapsed && <span style={{ letterSpacing: '-0.1px' }}>{item.label}</span>}
              {!collapsed && item.badge && (
                <span style={{
                  marginLeft: 'auto',
                  background: isActive ? C.acc : C.accD,
                  color: isActive ? (theme === 'light' ? '#fff' : '#060a14') : C.acc,
                  fontSize: 10, fontWeight: 700,
                  padding: '1px 6px', borderRadius: 10, minWidth: 18, textAlign: 'center',
                }}>
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && (
                <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: C.acc }} />
              )}
            </button>
          )
        })}
      </nav>

      {/* Account footer */}
      {!collapsed && (
        <div style={{ padding: '12px 14px', borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, color: 'white', flexShrink: 0,
            }}>AQ</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.txt, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>AqionLabs Demo</div>
              <div style={{ fontSize: 10, color: C.txt3 }}>Professional Plan</div>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
