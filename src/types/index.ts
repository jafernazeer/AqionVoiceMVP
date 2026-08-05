export type Panel = 'overview' | 'calls' | 'leads' | 'meetings' | 'emails' | 'test_agent'
export type Period = 'today' | 'week' | 'month' | 'quarter' | 'year'

export interface Conversation {
  id: string
  leadName: string
  phone: string
  channel: 'voice' | 'whatsapp'
  status: 'open' | 'resolved' | 'assigned'
  unread: number
  lastAt: string
  lastMessage: string
  assignedTo?: string
}

export interface WAContact {
  id: string
  name: string
  phone: string
  labels: string[]
  country: string
  language: string
  lastSeen: string
  group?: string
  customFields: Record<string, string>
}

export interface WAMessage {
  id: string
  direction: 'inbound' | 'outbound'
  content: string
  timestamp: string
  status: 'sent' | 'delivered' | 'read'
  type: 'text' | 'document'
  sender?: string
}

export interface WACampaign {
  id: string
  name: string
  status: 'draft' | 'scheduled' | 'running' | 'completed' | 'paused' | 'failed'
  template: string
  createdAt: string
  recipientCount: number
  scheduledAt?: string
  sent: number
  delivered: number
  read: number
  failed: number
}

export interface WATemplate {
  id: string
  name: string
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION'
  status: 'APPROVED' | 'PENDING' | 'REJECTED'
  language: string
  header?: string
  body: string
  footer?: string
  buttons?: string[]
  lastUsed?: string
}

export interface WABotReply {
  id: string
  name: string
  trigger: string
  response: string
  type: 'simple' | 'media' | 'interactive' | 'template'
  isActive: boolean
  matchCount: number
}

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
