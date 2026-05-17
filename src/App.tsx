import { useState } from 'react'
import type { Panel } from './types'
import { ThemeContext, darkColors, lightColors, type Theme } from './theme'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Overview from './components/Overview'
import LeadsPanel from './components/LeadsPanel'
import CallsPanel from './components/CallsPanel'
import MeetingsPanel from './components/MeetingsPanel'
import ConversationsPanel from './components/ConversationsPanel'
import WhatsAppPanel from './components/WhatsAppPanel'
import SettingsPanel from './components/SettingsPanel'

export default function App() {
  const [panel, setPanel] = useState<Panel>('overview')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [theme, setTheme] = useState<Theme>('light')

  const colors = theme === 'dark' ? darkColors : lightColors
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, colors, toggle }}>
      <div style={{
        display: 'flex', height: '100vh',
        background: colors.bg, overflow: 'hidden',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        transition: 'background 0.2s',
      }}>
        <Sidebar
          active={panel}
          onSelect={setPanel}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(p => !p)}
        />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Header panel={panel} />
          <main style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
            {panel === 'overview'      && <Overview />}
            {panel === 'leads'         && <LeadsPanel />}
            {panel === 'calls'         && <CallsPanel />}
            {panel === 'meetings'      && <MeetingsPanel />}
            {panel === 'conversations' && <ConversationsPanel />}
            {panel === 'whatsapp'      && <WhatsAppPanel />}
            {panel === 'settings'      && <SettingsPanel />}
          </main>
        </div>
      </div>
    </ThemeContext.Provider>
  )
}
