export type Panel = 'overview' | 'leads' | 'conversations' | 'meetings' | 'calls' | 'whatsapp' | 'settings'
export type Period = 'today' | 'week' | 'month' | 'quarter' | 'year'

export interface Lead {
  id: string; uid: string; name: string; phone: string; email: string
  company: string; status: 'New' | 'Contacted' | 'Qualified'; quality: 'Hot' | 'Warm' | 'Cold'
  source: 'Inbound' | 'WhatsApp' | 'Voice' | 'Website' | 'Ads'
  score: number; createdAt: string; lastContact: string; notes: string
  country: string; language: string
}

export interface CallLog {
  id: string; leadName: string; phone: string; callType: 'Inbound' | 'Outbound'
  result: 'Meeting Booked' | 'Qualified Lead' | 'Escalated' | 'No Answer' | 'Completed'
  duration: string; cost: string; date: string
  agent: { name: string; gender: string; language: string; dialect: string; flag: string }
  summary: string
  transcript: { speaker: 'agent' | 'customer' | 'system'; text: string; time: string }[]
}

export interface Meeting {
  id: string; leadName: string; phone: string; company: string
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'
  source: 'Voice AI' | 'WhatsApp AI' | 'Manual'
  startTime: string; duration: number; calLink: string; notes: string
}

export interface Conversation {
  id: string; leadName: string; phone: string; channel: 'voice' | 'whatsapp'
  lastMessage: string; lastAt: string; unread: number; status: 'open' | 'resolved' | 'assigned'
  assignedTo?: string
}

export interface WAContact {
  id: string; uid: string; name: string; phone: string; email: string
  labels: string[]; group?: string; isBlocked: boolean; lastSeen: string
  country: string; language: string; customFields: Record<string, string>
}

export interface WAMessage {
  id: string; direction: 'inbound' | 'outbound'; type: 'text' | 'image' | 'audio' | 'video' | 'document' | 'template' | 'interactive'
  content: string; status: 'sent' | 'delivered' | 'read' | 'failed'; timestamp: string
  sender?: string
}

export interface WACampaign {
  id: string; name: string; status: 'draft' | 'scheduled' | 'running' | 'completed' | 'paused' | 'failed'
  template: string; recipientCount: number; sent: number; delivered: number; read: number; failed: number
  scheduledAt: string; createdAt: string
}

export interface WATemplate {
  id: string; name: string; category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION'
  language: string; status: 'APPROVED' | 'PENDING' | 'REJECTED'
  body: string; header?: string; footer?: string; buttons?: string[]
  lastUsed: string
}

export interface WABotReply {
  id: string; name: string; trigger: string; type: 'simple' | 'media' | 'interactive' | 'template'
  response: string; isActive: boolean; matchCount: number; createdAt: string
}

export interface DashboardMetrics {
  totalLeads: number; leadsResponded: number; meetingsBooked: number
  conversionRate: number; totalCalls: number; answeredCalls: number
  voiceCost: number; whatsappMessages: number; topChannel: string
  leadsTrend: number; callsTrend: number; meetingsTrend: number
}

export interface AnalyticsPoint {
  date: string; leads: number; calls: number; meetings: number; messages: number
}

export interface FunnelPoint {
  stage: string; count: number; pct: number
}
