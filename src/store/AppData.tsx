import { createContext, useContext, useState, type ReactNode } from 'react'
import { leads as initialLeads, callLogs as initialCallLogs } from '../data/mock'
import type { Lead, CallLog } from '../types'

export interface TestTranscriptTurn {
  speaker: 'agent' | 'customer'
  text: string
  time: string
}

interface AppDataValue {
  leads: Lead[]
  callLogs: CallLog[]
  addTestCallResult: (transcript: TestTranscriptTurn[], durationSec: number) => void
}

const AppDataContext = createContext<AppDataValue | null>(null)

let testCounter = 0

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [callLogs, setCallLogs] = useState<CallLog[]>(initialCallLogs)

  const addTestCallResult = (transcript: TestTranscriptTurn[], durationSec: number) => {
    if (transcript.length === 0) return

    testCounter += 1
    const seq = String(testCounter).padStart(3, '0')
    const now = new Date()
    const dateStr = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`
    const mins = Math.floor(durationSec / 60)
    const secs = durationSec % 60
    const durationStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`
    const leadName = `Test Portal Caller ${seq}`

    const newLead: Lead = {
      id: `test-lead-${seq}`,
      uid: `ld_test_${seq}`,
      name: leadName,
      phone: 'Browser Test Call',
      email: 'n/a',
      company: 'Test Voice Agent Session',
      status: 'New',
      quality: 'Warm',
      source: 'Voice',
      score: 50,
      createdAt: dateStr,
      lastContact: 'Just now',
      notes: transcript.map(t => `${t.speaker === 'agent' ? 'Agent' : 'Caller'}: ${t.text}`).join(' | '),
      country: 'N/A',
      language: 'English',
    }

    const newCallLog: CallLog = {
      id: `cl_test_${seq}`,
      leadName,
      phone: 'Browser Test Call',
      callType: 'Inbound',
      result: 'Completed',
      duration: durationStr,
      cost: '$0.00',
      date: dateStr,
      agent: { name: 'Aqion Voice Agent', gender: 'N/A', language: 'English', dialect: 'Test Console', flag: '🧪' },
      summary: 'Live test session run from the Test Voice Agent portal.',
      transcript,
    }

    setLeads(prev => [newLead, ...prev])
    setCallLogs(prev => [newCallLog, ...prev])
  }

  return (
    <AppDataContext.Provider value={{ leads, callLogs, addTestCallResult }}>
      {children}
    </AppDataContext.Provider>
  )
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider')
  return ctx
}
