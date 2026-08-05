import type {
  Lead,
  CallLog,
  Meeting,
  DashboardMetrics,
  AnalyticsPoint,
  FunnelPoint,
  EmailRecipient,
  EmailNotificationSettings,
  Conversation,
  WAContact,
  WAMessage,
  WACampaign,
  WATemplate,
  WABotReply,
} from '../types'

export const metrics: DashboardMetrics = {
  totalCalls: 3291,
  totalLeadsCaptured: 1847,
  totalMeetingsBooked: 412,
  answeredCalls: 2876,
  conversionRate: 25.4,
  voiceCost: 387.42,
  callsTrend: 8.7,
  leadsTrend: 12.4,
  meetingsTrend: 18.2,
}

export const analyticsData: AnalyticsPoint[] = [
  { date: 'Feb 27', calls: 89, leads: 52, meetings: 14 },
  { date: 'Feb 28', calls: 102, leads: 61, meetings: 17 },
  { date: 'Mar 1', calls: 91, leads: 48, meetings: 11 },
  { date: 'Mar 2', calls: 118, leads: 70, meetings: 21 },
  { date: 'Mar 3', calls: 134, leads: 85, meetings: 28 },
  { date: 'Mar 4', calls: 122, leads: 78, meetings: 24 },
  { date: 'Mar 5', calls: 141, leads: 93, meetings: 31 },
  { date: 'Mar 6', calls: 108, leads: 67, meetings: 19 },
  { date: 'Mar 7', calls: 159, leads: 102, meetings: 35 },
]

export const funnelData: FunnelPoint[] = [
  { stage: 'Total AI Calls', count: 3291, pct: 100 },
  { stage: 'Answered & Triaged', count: 2876, pct: 87.4 },
  { stage: 'Leads Captured', count: 1847, pct: 56.1 },
  { stage: 'Hot Qualified', count: 894, pct: 27.2 },
  { stage: 'Meetings Booked', count: 412, pct: 12.5 },
]

export const leads: Lead[] = [
  { id: '1', uid: 'ld_001', name: 'Omar Al-Fayed', phone: '+971 50 123 4567', email: 'omar@alfayed.ae', company: 'Al-Fayed Clinics', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 88, createdAt: '2026-03-03 09:15', lastContact: '2h ago', notes: 'Inquired about clinic appointment automation. Decision maker for 3 branches.', country: 'UAE', language: 'Gulf Arabic' },
  { id: '2', uid: 'ld_002', name: 'Sara Al-Rashid', phone: '+971 55 234 5678', email: 'sara@rashid-realty.com', company: 'Rashid Realty', status: 'Contacted', quality: 'Warm', source: 'Voice', score: 65, createdAt: '2026-03-03 14:30', lastContact: '5h ago', notes: 'Real estate agency with 100+ agents. Interested in off-plan buyer qualification.', country: 'UAE', language: 'English' },
  { id: '3', uid: 'ld_003', name: 'Ahmed Hassan', phone: '+966 50 345 6789', email: 'a.hassan@medgroup.sa', company: 'Saudi Med Group', status: 'Qualified', quality: 'Hot', source: 'Inbound Call', score: 92, createdAt: '2026-03-04 09:30', lastContact: '1h ago', notes: '6-branch hospital group in Riyadh. Needs enterprise voice agent integration.', country: 'Saudi Arabia', language: 'Saudi Arabic' },
  { id: '4', uid: 'ld_004', name: 'Priya Sharma', phone: '+971 52 456 7890', email: 'priya@emiratesfinance.com', company: 'Emirates Finance', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 79, createdAt: '2026-03-04 11:00', lastContact: '3h ago', notes: 'Financial services firm needing compliant call intake and data logging in UAE.', country: 'UAE', language: 'English' },
  { id: '5', uid: 'ld_005', name: 'Adaeze Okonkwo', phone: '+971 54 567 8901', email: 'adaeze@dubairestaurants.com', company: 'Dubai Restaurants LLC', status: 'Contacted', quality: 'Warm', source: 'Inbound Call', score: 58, createdAt: '2026-03-04 15:45', lastContact: '6h ago', notes: 'Restaurant chain in Dubai Downtown looking for table booking voice concierge.', country: 'UAE', language: 'English' },
  { id: '6', uid: 'ld_006', name: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', email: 'h.kuwaiti@gov.kw', company: 'Ministry of Services KW', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 95, createdAt: '2026-03-05 08:45', lastContact: '45min ago', notes: 'Public sector procurement — requires sovereign cloud AI voice deployment.', country: 'Kuwait', language: 'Kuwaiti Arabic' },
  { id: '7', uid: 'ld_007', name: 'Tarek Masri', phone: '+961 3 789 0123', email: 'tarek@masri-properties.lb', company: 'Masri Properties', status: 'New', quality: 'Warm', source: 'Outbound AI', score: 52, createdAt: '2026-03-05 13:20', lastContact: '1d ago', notes: 'Property viewing automation inquiry. Follow-up scheduled.', country: 'Lebanon', language: 'Arabic' },
  { id: '8', uid: 'ld_008', name: 'Dr. Amina Hassan', phone: '+971 50 890 1234', email: 'amina@cityhospital.ae', company: 'City Hospital Dubai', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 87, createdAt: '2026-03-05 16:10', lastContact: '2h ago', notes: '7-department medical center requiring DHA compliant appointment scheduling.', country: 'UAE', language: 'English / Arabic' },
  { id: '9', uid: 'ld_009', name: 'Ali Al-Bahraini', phone: '+973 36 901 2345', email: 'ali@albahraini.bh', company: 'Al-Bahraini Trading', status: 'New', quality: 'Cold', source: 'Inbound Call', score: 32, createdAt: '2026-03-06 10:00', lastContact: '8h ago', notes: 'Short inquiry on pricing tiers.', country: 'Bahrain', language: 'Arabic' },
  { id: '10', uid: 'ld_010', name: 'Fatima Al-Zahra', phone: '+971 58 012 3456', email: 'fatima@alzahra.ae', company: 'Al-Zahra Luxury Design', status: 'Contacted', quality: 'Warm', source: 'Voice', score: 61, createdAt: '2026-03-06 14:15', lastContact: '4h ago', notes: 'Interior design studio wanting voice concierge for client project bookings.', country: 'UAE', language: 'Emirati Arabic' },
]

export const callLogs: CallLog[] = [
  {
    id: 'cl_001',
    leadName: 'Omar Al-Fayed',
    phone: '+971 50 123 4567',
    callType: 'Inbound',
    result: 'Meeting Booked',
    duration: '2:34',
    cost: '$0.12',
    date: '2026-03-03 09:15',
    agent: { name: 'Tariq', gender: 'Male', language: 'Arabic / English', dialect: 'Gulf (Emirati)', flag: '🇦🇪' },
    summary: 'Caller requested enterprise appointment triage for Al-Fayed Clinics. Tariq answered in natural Gulf Arabic, confirmed DHA data compliance, and booked a demo for Tuesday at 10:00 AM.',
    transcript: [
      { speaker: 'agent', text: 'مرحبا بك في عيادات الفايد، أنا طارق مساعدك الذكي. كيف أقدر أساعدك اليوم؟', time: '0:00' },
      { speaker: 'customer', text: 'هلا طارق، أبي أعرف طريقة حجز المواعيد الآلية وهل نظامكم متوافق مع هيئة الصحة؟', time: '0:05' },
      { speaker: 'agent', text: 'أهلاً بك! نظامنا الذكي يتعامل مع حجوزات العيادات بالكامل باللغتين العربية والإنجليزي مع التشفير السيادي الكامل وفق معايير هيئة الصحة بدبي.', time: '0:11' },
      { speaker: 'customer', text: 'ممتاز جداً، تقدر تحجز لي موعد استعراض تجريبي بكرة الصباح؟', time: '0:22' },
      { speaker: 'agent', text: 'بكل سرور! تم حجز الموعد يوم الثلاثاء الساعة 10:00 صباحاً وسنقوم بإرسال التقرير والتأكيد عبر البريد الإلكتروني.', time: '0:31' },
      { speaker: 'customer', text: 'مشكور يا طارق، تسلم.', time: '0:42' },
    ],
  },
  {
    id: 'cl_002',
    leadName: 'Sara Al-Rashid',
    phone: '+971 55 234 5678',
    callType: 'Outbound',
    result: 'Qualified Lead',
    duration: '1:52',
    cost: '$0.08',
    date: '2026-03-03 14:30',
    agent: { name: 'James', gender: 'Male', language: 'English', dialect: 'British Executive', flag: '🇬🇧' },
    summary: 'Follow-up call regarding luxury off-plan buyer qualification. Client confirmed 100+ agents and requested executive pitch deck.',
    transcript: [
      { speaker: 'agent', text: 'Good afternoon, this is James from Aqion Voice. Am I speaking with Sara Al-Rashid?', time: '0:00' },
      { speaker: 'customer', text: 'Yes, hello James. I wanted to learn how your AI agent handles off-plan buyer inquiries.', time: '0:05' },
      { speaker: 'agent', text: 'Our voice agent pre-qualifies high-net-worth investors, checks budget criteria, and schedules private VIP viewings automatically.', time: '0:12' },
      { speaker: 'customer', text: 'That is exactly what our agency requires. Please email me the technical overview.', time: '0:28' },
      { speaker: 'agent', text: 'I will dispatch the full documentation to your email immediately, Sara. Thank you for your time.', time: '0:35' },
    ],
  },
  {
    id: 'cl_003',
    leadName: 'Ahmed Hassan',
    phone: '+966 50 345 6789',
    callType: 'Inbound',
    result: 'Escalated',
    duration: '3:12',
    cost: '$0.15',
    date: '2026-03-04 09:30',
    agent: { name: 'Nour', gender: 'Female', language: 'Arabic', dialect: 'Saudi (Najdi)', flag: '🇸🇦' },
    summary: 'Enterprise hospital group inquiry across 6 branches in Riyadh. Technical custom integrations escalated to senior engineering team.',
    transcript: [
      { speaker: 'agent', text: 'السلام عليكم ورحمة الله، أهلاً بك في خدمات أقيون فويس، معك نور. كيف أقدر أخدمك اليوم؟', time: '0:00' },
      { speaker: 'customer', text: 'وعليكم السلام، أنا أحمد من مجموعة المستشفيات بالرياض. نحتاج ربط صوتي موحد لستة فروع عيادات.', time: '0:06' },
      { speaker: 'agent', text: 'أهلاً بك أستاذ أحمد. نظامنا يدعم الإدارة المركزية وتوجيه المكالمات للفروع بدقة متناهية.', time: '0:14' },
      { speaker: 'customer', text: 'نحتاج الربط المباشر مع نظام السجلات والسيرفرات المحلية.', time: '0:25' },
      { speaker: 'agent', text: 'بناءً على حجم المتطلبات الإقليمية، سأقوم بتحويل ملفكم مباشرة لكبير مهندسي المبيعات بالمملكة.', time: '0:34' },
    ],
  },
  {
    id: 'cl_004',
    leadName: 'Priya Sharma',
    phone: '+971 52 456 7890',
    callType: 'Inbound',
    result: 'Meeting Booked',
    duration: '2:08',
    cost: '$0.10',
    date: '2026-03-04 11:00',
    agent: { name: 'Raj', gender: 'Male', language: 'English', dialect: 'Indian Executive', flag: '🇮🇳' },
    summary: 'Financial services voice intake call. Verified compliance logging requirements and booked product demo.',
    transcript: [
      { speaker: 'agent', text: 'Hello and welcome to Aqion Voice. My name is Raj, how may I assist your institution today?', time: '0:00' },
      { speaker: 'customer', text: 'Hi Raj, Priya here from Emirates Finance. We are reviewing AI voice agents for customer onboarding.', time: '0:06' },
      { speaker: 'agent', text: 'Welcome Priya. Our voice agents include complete audit trail logging and CBUAE compliance protocols built-in.', time: '0:14' },
      { speaker: 'customer', text: 'Excellent. Let us schedule a technical demo with our risk compliance team.', time: '0:24' },
      { speaker: 'agent', text: 'Confirmed for Thursday at 2:00 PM GST. Calendar invitation has been sent.', time: '0:32' },
    ],
  },
]

export const meetings: Meeting[] = [
  { id: '1', leadName: 'Omar Al-Fayed', phone: '+971 50 123 4567', company: 'Al-Fayed Clinics', status: 'Confirmed', source: 'Voice AI', startTime: 'Mar 10, 2026 10:00 AM', duration: 30, calLink: 'https://cal.com/aqionlabs/demo-omar', notes: 'Enterprise clinic triage automation demo. 3 branch setup.' },
  { id: '2', leadName: 'Ahmed Hassan', phone: '+966 50 345 6789', company: 'Saudi Med Group', status: 'Confirmed', source: 'Voice AI', startTime: 'Mar 10, 2026 02:00 PM', duration: 45, calLink: 'https://cal.com/aqionlabs/saudi-med', notes: 'Sovereign cloud voice AI architecture review for 6 hospitals.' },
  { id: '3', leadName: 'Priya Sharma', phone: '+971 52 456 7890', company: 'Emirates Finance', status: 'Pending', source: 'Voice AI', startTime: 'Mar 11, 2026 11:30 AM', duration: 30, calLink: 'https://cal.com/aqionlabs/emirates-fin', notes: 'Compliance and CBUAE logging requirements evaluation.' },
  { id: '4', leadName: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', company: 'Ministry of Services KW', status: 'Confirmed', source: 'Direct Intake', startTime: 'Mar 12, 2026 09:00 AM', duration: 60, calLink: 'https://cal.com/aqionlabs/kw-gov', notes: 'Public sector digital transformation AI voice RFP presentation.' },
]

export const emailRecipients: EmailRecipient[] = [
  { id: '1', name: 'Jafer Nazeer', email: 'jafer@aqionlabs.ai', role: 'Executive Founder', active: true, addedAt: '2026-01-15' },
  { id: '2', name: 'Sales Operations', email: 'sales@aqionlabs.ai', role: 'Lead Triage Team', active: true, addedAt: '2026-02-01' },
  { id: '3', name: 'Engineering Desk', email: 'dev@aqionlabs.ai', role: 'Technical Oversight', active: true, addedAt: '2026-02-10' },
]

export const defaultEmailSettings: EmailNotificationSettings = {
  sendLeadSummaryPerCall: true,
  sendDailyAnalyticsReport: true,
  sendHotLeadInstantAlert: true,
  dailyReportTime: '18:00 GST',
}

export const conversations: Conversation[] = [
  {
    id: 'conv_001',
    leadName: 'Omar Al-Fayed',
    phone: '+971 50 123 4567',
    channel: 'whatsapp',
    status: 'open',
    unread: 2,
    lastAt: '2m',
    lastMessage: 'Can you send the DHA compliance overview before our demo?',
    assignedTo: 'Solutions',
  },
  {
    id: 'conv_002',
    leadName: 'Sara Al-Rashid',
    phone: '+971 55 234 5678',
    channel: 'voice',
    status: 'assigned',
    unread: 0,
    lastAt: '18m',
    lastMessage: 'Requested off-plan buyer qualification workflow.',
    assignedTo: 'Sales Ops',
  },
  {
    id: 'conv_003',
    leadName: 'Ahmed Hassan',
    phone: '+966 50 345 6789',
    channel: 'whatsapp',
    status: 'resolved',
    unread: 0,
    lastAt: '1h',
    lastMessage: 'تم تأكيد موعد العرض الفني لفريق المستشفيات.',
  },
]

export const waContacts: WAContact[] = [
  {
    id: 'wa_001',
    name: 'Omar Al-Fayed',
    phone: '+971 50 123 4567',
    labels: ['Hot Lead', 'Clinic'],
    country: 'UAE',
    language: 'Gulf Arabic',
    lastSeen: 'Online now',
    group: 'Healthcare',
    customFields: { company: 'Al-Fayed Clinics', lead_score: '88' },
  },
  {
    id: 'wa_002',
    name: 'Sara Al-Rashid',
    phone: '+971 55 234 5678',
    labels: ['Real Estate', 'VIP'],
    country: 'UAE',
    language: 'English',
    lastSeen: '18 min ago',
    group: 'Real Estate',
    customFields: { company: 'Rashid Realty', agents: '100+' },
  },
  {
    id: 'wa_003',
    name: 'Ahmed Hassan',
    phone: '+966 50 345 6789',
    labels: ['Enterprise', 'Saudi'],
    country: 'Saudi Arabia',
    language: 'Saudi Arabic',
    lastSeen: '1 hour ago',
    group: 'Healthcare',
    customFields: { company: 'Saudi Med Group', branches: '6' },
  },
]

export const waChatHistory: Record<string, WAMessage[]> = {
  wa_001: [
    { id: 'wa_msg_001', direction: 'inbound', content: 'السلام عليكم، هل النظام يدعم حجز مواعيد العيادات؟', timestamp: '09:10', status: 'read', type: 'text' },
    { id: 'wa_msg_002', direction: 'outbound', content: 'وعليكم السلام. نعم، يدعم أقيون فويس حجز المواعيد، تأكيد البيانات، وإرسال ملخص آمن لفريقكم.', timestamp: '09:11', status: 'read', type: 'text', sender: 'Aqion AI' },
    { id: 'wa_msg_003', direction: 'inbound', content: 'Can you send the DHA compliance overview before our demo?', timestamp: '09:14', status: 'delivered', type: 'text' },
  ],
  wa_002: [
    { id: 'wa_msg_004', direction: 'inbound', content: 'We need buyer qualification for off-plan leads.', timestamp: '14:30', status: 'read', type: 'text' },
    { id: 'wa_msg_005', direction: 'outbound', content: 'The workflow can qualify budget, location, project interest, and booking intent before routing to your agents.', timestamp: '14:32', status: 'delivered', type: 'text', sender: 'Aqion AI' },
  ],
  wa_003: [
    { id: 'wa_msg_006', direction: 'outbound', content: 'AqionVox_MVP_Implementation.pdf', timestamp: '10:05', status: 'read', type: 'document', sender: 'Solutions' },
    { id: 'wa_msg_007', direction: 'inbound', content: 'تم الاستلام، نحتاج مراجعة الربط مع أنظمة المستشفى.', timestamp: '10:08', status: 'read', type: 'text' },
  ],
}

export const waCampaigns: WACampaign[] = [
  {
    id: 'camp_001',
    name: 'Healthcare Demo Follow-up',
    status: 'running',
    template: 'clinic_demo_followup',
    createdAt: 'Mar 3, 2026',
    recipientCount: 420,
    sent: 318,
    delivered: 309,
    read: 214,
    failed: 9,
  },
  {
    id: 'camp_002',
    name: 'Real Estate Concierge Launch',
    status: 'scheduled',
    template: 'real_estate_voice_intro',
    createdAt: 'Mar 4, 2026',
    scheduledAt: 'Mar 8, 2026 09:00 GST',
    recipientCount: 860,
    sent: 0,
    delivered: 0,
    read: 0,
    failed: 0,
  },
  {
    id: 'camp_003',
    name: 'Enterprise Summary Pack',
    status: 'completed',
    template: 'enterprise_summary_pack',
    createdAt: 'Mar 1, 2026',
    recipientCount: 125,
    sent: 125,
    delivered: 122,
    read: 91,
    failed: 3,
  },
]

export const waTemplates: WATemplate[] = [
  {
    id: 'tpl_001',
    name: 'clinic_demo_followup',
    category: 'UTILITY',
    status: 'APPROVED',
    language: 'Arabic / English',
    header: 'Aqion Voice Demo',
    body: 'Thank you for speaking with Aqion Voice. Your clinic automation demo is confirmed for {{1}}.',
    footer: 'AqionLabs.ai',
    buttons: ['View Demo', 'Reschedule'],
    lastUsed: 'Today',
  },
  {
    id: 'tpl_002',
    name: 'real_estate_voice_intro',
    category: 'MARKETING',
    status: 'PENDING',
    language: 'English',
    body: 'Qualify buyer inquiries instantly with a bilingual AI voice concierge for your real estate team.',
    buttons: ['Book Call'],
  },
  {
    id: 'tpl_003',
    name: 'otp_verification',
    category: 'AUTHENTICATION',
    status: 'APPROVED',
    language: 'English',
    body: 'Your Aqion Voice verification code is {{1}}. This code expires in 10 minutes.',
  },
]

export const waBotReplies: WABotReply[] = [
  {
    id: 'bot_001',
    name: 'Pricing Intent',
    trigger: 'pricing|cost|package',
    response: 'Aqion Voice packages are scoped by call volume, language, integrations, and compliance needs. I can book a short consultation to prepare the right quote.',
    type: 'simple',
    isActive: true,
    matchCount: 342,
  },
  {
    id: 'bot_002',
    name: 'Demo Booking',
    trigger: 'demo|meeting|call',
    response: 'I can help schedule a product demo. Please share your preferred day, time, and business email.',
    type: 'interactive',
    isActive: true,
    matchCount: 219,
  },
  {
    id: 'bot_003',
    name: 'Compliance Pack',
    trigger: 'DHA|CBUAE|compliance|security',
    response: 'I will send the implementation and compliance overview, then route your question to the solutions team.',
    type: 'media',
    isActive: false,
    matchCount: 87,
  },
]
