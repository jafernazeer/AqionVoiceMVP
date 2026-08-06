import type { Panel } from '../types'
import { useColors, useTheme } from '../theme'
import { useAppData } from '../store/AppData'
import { AqionVoxLogo } from '../assets/AqionVoxLogo'

interface NavItem { id: Panel; label: string; mobileLabel: string; icon: JSX.Element; badge?: number }

const navItems: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    mobileLabel: 'Overview',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    id: 'calls',
    label: 'Call Transcripts',
    mobileLabel: 'Calls',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.13 11.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
    badge: 3,
  },
  {
    id: 'leads',
    label: 'Leads',
    mobileLabel: 'Leads',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    badge: 3,
  },
  {
    id: 'meetings',
    label: 'Bookings',
    mobileLabel: 'Bookings',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    badge: 3,
  },
  {
    id: 'emails',
    label: 'Email Updates',
    mobileLabel: 'Email',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  },
  {
    id: 'test_agent',
    label: 'Test Voice Agent',
    mobileLabel: 'Test',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  },
]

interface Props {
  active: Panel
  onSelect: (p: Panel) => void
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ active, onSelect, collapsed, onToggle }: Props) {
  const C = useColors()
  const { theme } = useTheme()
  const { leads, callLogs } = useAppData()
  const liveBadges: Partial<Record<Panel, number>> = { calls: callLogs.length, leads: leads.length }

  const menuIcon = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  )

  return (
    <aside className="dashboard-sidebar" style={{
      width: collapsed ? 60 : 230, minWidth: collapsed ? 60 : 230,
      background: C.sidebar,
      borderRight: `1px solid ${C.bdr}`,
      boxShadow: theme === 'light' ? '1px 0 0 0 #e4eaf4, 2px 0 8px rgba(13,27,46,0.04)' : 'none',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1), min-width 0.22s cubic-bezier(0.4,0,0.2,1)',
      overflow: 'hidden', zIndex: 10,
    }}>
      {/* Logo row */}
      <div className="sidebar-logo-row" style={{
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
      <nav className="dashboard-nav" aria-label="Dashboard navigation" style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2 }}>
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
          const badge = liveBadges[item.id] ?? item.badge
          return (
            <button
              className={`dashboard-nav-item${isActive ? ' is-active' : ''}`}
              key={item.id}
              onClick={() => onSelect(item.id)}
              title={collapsed ? item.label : undefined}
              aria-label={item.label}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: collapsed ? '10px 0' : '9px 12px',
                borderRadius: 8, border: 'none', cursor: 'pointer',
                background: isActive
                  ? (theme === 'light' ? `${C.acc}14` : C.accD)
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
              <span className="dashboard-nav-icon" style={{ flexShrink: 0, color: isActive ? C.acc : C.txt3, display: 'flex' }}>{item.icon}</span>
              {!collapsed && <span className="dashboard-nav-label" data-mobile-label={item.mobileLabel} style={{ letterSpacing: 0, whiteSpace: 'nowrap' }}>{item.label}</span>}
              {!collapsed && !!badge && (
                <span className="dashboard-nav-badge" style={{
                  marginLeft: 'auto',
                  background: isActive ? C.acc : `${C.acc}22`,
                  color: isActive ? (theme === 'light' ? '#fff' : '#060a14') : C.acc,
                  fontSize: 10, fontWeight: 700,
                  padding: '1px 6px', borderRadius: 10, minWidth: 18, textAlign: 'center',
                }}>
                  {badge}
                </span>
              )}
              {collapsed && !!badge && (
                <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: C.acc }} />
              )}
            </button>
          )
        })}
      </nav>

      {/* Account footer */}
      {!collapsed && (
        <div className="sidebar-account" style={{ padding: '14px', borderTop: `1px solid ${C.bdr}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #00a87a 0%, #3b82f6 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700, color: 'white', flexShrink: 0,
            }}>AQ</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.txt, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Aqion Voice Hub</div>
              <div style={{ fontSize: 10, color: C.txt3 }}>Enterprise Plan</div>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
