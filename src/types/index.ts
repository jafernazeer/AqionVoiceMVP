export type Panel = 'overview' | 'calls' | 'leads' | 'meetings' | 'emails' | 'test_agent'
export type Period = 'today' | 'week' | 'month' | 'quarter' | 'year'

export interface Lead {
  id: string
  uid: string
  name: string
  phone: string
  email: string
  company: string
  status: 'New' | 'Contacted' | 'Qualified'
  quality: 'Hot' | 'Warm' | 'Cold'
  source: 'Voice' | 'Website' | 'Inbound Call' | 'Outbound AI'
  score: number
  createdAt: string
  lastContact: string
  notes: string
  country: string
  language: string
}

export interface CallLog {
  id: string
  leadName: string
  phone: string
  callType: 'Inbound' | 'Outbound'
  result: 'Meeting Booked' | 'Qualified Lead' | 'Escalated' | 'No Answer' | 'Completed'
  duration: string
  cost: string
  date: string
  agent: { name: string; gender: string; language: string; dialect: string; flag: string }
  summary: string
  transcript: { speaker: 'agent' | 'customer' | 'system'; text: string; time: string }[]
}

export interface Meeting {
  id: string
  leadName: string
  phone: string
  company: string
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'
  source: 'Voice AI' | 'Direct Intake' | 'Manual'
  startTime: string
  duration: number
  calLink: string
  notes: string
}

export interface EmailRecipient {
  id: string
  name: string
  email: string
  role: string
  active: boolean
  addedAt: string
}

export interface EmailNotificationSettings {
  sendLeadSummaryPerCall: boolean
  sendDailyAnalyticsReport: boolean
  sendHotLeadInstantAlert: boolean
  dailyReportTime: string
}

export interface DashboardMetrics {
  totalCalls: number
  totalLeadsCaptured: number
  totalMeetingsBooked: number
  answeredCalls: number
  conversionRate: number
  voiceCost: number
  callsTrend: number
  leadsTrend: number
  meetingsTrend: number
}

export interface AnalyticsPoint {
  date: string
  calls: number
  leads: number
  meetings: number
}

export interface FunnelPoint {
  stage: string
  count: number
  pct: number
}
