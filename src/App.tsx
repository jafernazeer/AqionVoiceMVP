import { useState } from 'react'
import type { Panel } from './types'
import { ThemeContext, darkColors, lightColors, type Theme } from './theme'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Overview from './components/Overview'
import CallsPanel from './components/CallsPanel'
import LeadsPanel from './components/LeadsPanel'
import MeetingsPanel from './components/MeetingsPanel'
import EmailUpdatesPanel from './components/EmailUpdatesPanel'
import TestAgentPanel from './components/TestAgentPanel'
import CallWidget from './components/CallWidget'
import { AppDataProvider } from './store/AppData'

export default function App() {
  const [panel, setPanel] = useState<Panel>('overview')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [theme, setTheme] = useState<Theme>('light')

  const colors = theme === 'dark' ? darkColors : lightColors

  return (
    <ThemeContext.Provider value={{ theme, colors, toggle: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }}>
    <AppDataProvider>
      <div className="dashboard-shell" style={{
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
        <div className="dashboard-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Header panel={panel} />
          <main className="dashboard-main" style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
            {panel === 'overview'   && <Overview />}
            {panel === 'calls'      && <CallsPanel />}
            {panel === 'leads'      && <LeadsPanel />}
            {panel === 'meetings'   && <MeetingsPanel />}
            {panel === 'emails'     && <EmailUpdatesPanel />}
            {panel === 'test_agent' && <TestAgentPanel />}
          </main>
        </div>
      </div>
      
      {/* Floating Call Widget — opens Test Voice Agent tab on click */}
      <CallWidget onOpenTestAgent={() => setPanel('test_agent')} />
    </AppDataProvider>
    </ThemeContext.Provider>
  )
}
