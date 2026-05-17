import type { Lead, CallLog, Meeting, Conversation, WAContact, WAMessage, WACampaign, WATemplate, WABotReply, DashboardMetrics, AnalyticsPoint, FunnelPoint } from '../types'

export const metrics: DashboardMetrics = {
  totalLeads: 1847, leadsResponded: 1623, meetingsBooked: 412,
  conversionRate: 25.4, totalCalls: 3291, answeredCalls: 2876,
  voiceCost: 387.42, whatsappMessages: 18450, topChannel: 'WhatsApp',
  leadsTrend: 12.4, callsTrend: 8.7, meetingsTrend: 18.2,
}

export const analyticsData: AnalyticsPoint[] = [
  { date: 'Feb 27', leads: 52, calls: 89, meetings: 14, messages: 520 },
  { date: 'Feb 28', leads: 61, calls: 102, meetings: 17, messages: 610 },
  { date: 'Mar 1', leads: 48, calls: 91, meetings: 11, messages: 490 },
  { date: 'Mar 2', leads: 70, calls: 118, meetings: 21, messages: 680 },
  { date: 'Mar 3', leads: 85, calls: 134, meetings: 28, messages: 820 },
  { date: 'Mar 4', leads: 78, calls: 122, meetings: 24, messages: 740 },
  { date: 'Mar 5', leads: 93, calls: 141, meetings: 31, messages: 890 },
  { date: 'Mar 6', leads: 67, calls: 108, meetings: 19, messages: 650 },
  { date: 'Mar 7', leads: 102, calls: 159, meetings: 35, messages: 1020 },
]

export const funnelData: FunnelPoint[] = [
  { stage: 'Leads Captured', count: 1847, pct: 100 },
  { stage: 'AI Responded', count: 1623, pct: 87.9 },
  { stage: 'Qualified', count: 894, pct: 48.4 },
  { stage: 'Meeting Booked', count: 412, pct: 22.3 },
  { stage: 'Meeting Completed', count: 287, pct: 15.5 },
  { stage: 'Converted', count: 143, pct: 7.7 },
]

export const leads: Lead[] = [
  { id: '1', uid: 'ld_001', name: 'Omar Al-Fayed', phone: '+971 50 123 4567', email: 'omar@alfayed.ae', company: 'Al-Fayed Clinics', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 88, createdAt: 'Mar 3, 2026', lastContact: '2h ago', notes: 'Interested in enterprise plan. Decision maker.', country: 'UAE', language: 'Arabic' },
  { id: '2', uid: 'ld_002', name: 'Sara Al-Rashid', phone: '+971 55 234 5678', email: 'sara@rashid-realty.com', company: 'Rashid Realty', status: 'Contacted', quality: 'Warm', source: 'WhatsApp', score: 65, createdAt: 'Mar 3, 2026', lastContact: '5h ago', notes: 'Real estate agency, 100+ agents.', country: 'UAE', language: 'English' },
  { id: '3', uid: 'ld_003', name: 'Ahmed Hassan', phone: '+966 50 345 6789', email: 'a.hassan@medgroup.sa', company: 'Saudi Med Group', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 92, createdAt: 'Mar 4, 2026', lastContact: '1h ago', notes: '6-branch hospital group, enterprise requirements.', country: 'Saudi Arabia', language: 'Arabic' },
  { id: '4', uid: 'ld_004', name: 'Priya Sharma', phone: '+971 52 456 7890', email: 'priya@emiratesfinance.com', company: 'Emirates Finance', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 79, createdAt: 'Mar 4, 2026', lastContact: '3h ago', notes: 'Financial services, compliance-focused.', country: 'UAE', language: 'English' },
  { id: '5', uid: 'ld_005', name: 'Adaeze Okonkwo', phone: '+971 54 567 8901', email: 'adaeze@dubairestaurants.com', company: 'Dubai Restaurants LLC', status: 'Contacted', quality: 'Warm', source: 'Ads', score: 58, createdAt: 'Mar 4, 2026', lastContact: '6h ago', notes: 'Restaurant chain, 4 locations in Dubai.', country: 'UAE', language: 'English' },
  { id: '6', uid: 'ld_006', name: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', email: 'h.kuwaiti@gov.kw', company: 'Ministry of Services KW', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 95, createdAt: 'Mar 5, 2026', lastContact: '45min ago', notes: 'Government procurement — requires formal proposal.', country: 'Kuwait', language: 'Arabic' },
  { id: '7', uid: 'ld_007', name: 'Tarek Masri', phone: '+961 3 789 0123', email: 'tarek@masri-properties.lb', company: 'Masri Properties', status: 'New', quality: 'Warm', source: 'Website', score: 52, createdAt: 'Mar 5, 2026', lastContact: '1d ago', notes: 'Property viewings automation interest.', country: 'Lebanon', language: 'Arabic' },
  { id: '8', uid: 'ld_008', name: 'Dr. Amina Hassan', phone: '+971 50 890 1234', email: 'amina@cityhospital.ae', company: 'City Hospital', status: 'Qualified', quality: 'Hot', source: 'Voice', score: 87, createdAt: 'Mar 5, 2026', lastContact: '2h ago', notes: '7-dept hospital, needs HMS integration.', country: 'UAE', language: 'English' },
  { id: '9', uid: 'ld_009', name: 'Ali Al-Bahraini', phone: '+973 36 901 2345', email: 'ali@albahraini.bh', company: 'Al-Bahraini Trading', status: 'New', quality: 'Cold', source: 'Website', score: 32, createdAt: 'Mar 6, 2026', lastContact: '8h ago', notes: 'No answer on first call. WA follow-up sent.', country: 'Bahrain', language: 'Arabic' },
  { id: '10', uid: 'ld_010', name: 'Fatima Al-Zahra', phone: '+971 58 012 3456', email: 'fatima@alzahra.ae', company: 'Al-Zahra Boutique', status: 'Contacted', quality: 'Warm', source: 'WhatsApp', score: 61, createdAt: 'Mar 6, 2026', lastContact: '4h ago', notes: 'Inquired about pricing. Needs review with team.', country: 'UAE', language: 'Arabic' },
  { id: '11', uid: 'ld_011', name: 'Mohammed Al-Qasim', phone: '+974 55 123 7890', email: 'mq@qasimtrade.qa', company: 'Qasim Trading Co.', status: 'New', quality: 'Cold', source: 'Ads', score: 28, createdAt: 'Mar 6, 2026', lastContact: '12h ago', notes: '', country: 'Qatar', language: 'Arabic' },
  { id: '12', uid: 'ld_012', name: 'Rania Khalil', phone: '+20 10 1234 5678', email: 'rania@khaliltech.eg', company: 'Khalil Tech Egypt', status: 'Contacted', quality: 'Warm', source: 'WhatsApp', score: 67, createdAt: 'Mar 7, 2026', lastContact: '1h ago', notes: 'Tech company expanding to UAE market.', country: 'Egypt', language: 'Arabic' },
]

export const callLogs: CallLog[] = [
  {
    id: 'cl_001', leadName: 'Omar Al-Fayed', phone: '+971 50 123 4567', callType: 'Inbound',
    result: 'Meeting Booked', duration: '2:34', cost: '$0.12', date: 'Mar 3, 2026 09:15 AM',
    agent: { name: 'Fatima', gender: 'Female', language: 'Arabic', dialect: 'Gulf / Emirati', flag: '🇦🇪' },
    summary: 'Customer inquired about enterprise pricing for clinic appointment system. AI agent handled the conversation entirely in Gulf Arabic and booked a demo.',
    transcript: [
      { speaker: 'agent', text: 'مرحبا، أهلاً وسهلاً في أقيون فوكس. كيف أقدر أساعدك اليوم؟', time: '0:00' },
      { speaker: 'customer', text: 'هلا، أنا عمر من عيادة الفايد. أبي أعرف عن نظام حجز المواعيد عندكم', time: '0:04' },
      { speaker: 'agent', text: 'أهلاً يا عمر! نظامنا يتعامل مع حجوزات العيادات بشكل كامل. يرد على المكالمات ويحجز تلقائياً بالعربي والإنجليزي', time: '0:09' },
      { speaker: 'customer', text: 'وايد حلو. كم سعره؟ وهل يشتغل مع نظام العيادة عندنا؟', time: '0:18' },
      { speaker: 'agent', text: 'عندنا باقة للعيادات تبدأ من تسعمئة وتسعة وتسعين درهم بالشهر. ويتكامل مع أغلب أنظمة إدارة العيادات. تبي أحجزلك موعد؟', time: '0:22' },
      { speaker: 'customer', text: 'إي، حجزلي موعد بكرة الصبح لو سمحتي', time: '0:35' },
      { speaker: 'agent', text: 'تمام! حجزت لك موعد يوم الثلاثاء الرابع من مارس الساعة عشر الصبح. بيوصلك تأكيد على الواتساب. شكراً لاتصالك يا عمر!', time: '0:39' },
      { speaker: 'customer', text: 'مشكورة، مع السلامة', time: '0:50' },
    ],
  },
  {
    id: 'cl_002', leadName: 'Sara Al-Rashid', phone: '+971 55 234 5678', callType: 'Outbound',
    result: 'Qualified Lead', duration: '1:52', cost: '$0.08', date: 'Mar 3, 2026 02:30 PM',
    agent: { name: 'James', gender: 'Male', language: 'English', dialect: 'British', flag: '🇬🇧' },
    summary: 'Follow-up outbound call. British-accented AI discussed WhatsApp integration for real estate and qualified the lead as warm.',
    transcript: [
      { speaker: 'agent', text: 'Good afternoon, this is James from AqionVox. Am I speaking with Sara Al-Rashid?', time: '0:00' },
      { speaker: 'customer', text: 'Yes, that\'s me. I think I missed a call from you earlier?', time: '0:05' },
      { speaker: 'agent', text: 'That\'s right, Sara. We noticed you\'d reached out about our AI platform. We get hundreds of WhatsApp enquiries every day — our platform can automatically qualify leads and book property viewings.', time: '0:09' },
      { speaker: 'customer', text: 'That sounds brilliant. Can you send me some information first?', time: '0:38' },
      { speaker: 'agent', text: 'Absolutely. I\'ll send a detailed overview to your WhatsApp. Shall I schedule a demo for Thursday?', time: '0:43' },
      { speaker: 'customer', text: 'Yes, Thursday at 2 PM works.', time: '0:52' },
    ],
  },
  {
    id: 'cl_003', leadName: 'Ahmed Hassan', phone: '+966 50 345 6789', callType: 'Inbound',
    result: 'Escalated', duration: '3:12', cost: '$0.15', date: 'Mar 4, 2026 09:30 AM',
    agent: { name: 'Nour', gender: 'Female', language: 'Arabic', dialect: 'Saudi Najdi', flag: '🇸🇦' },
    summary: 'Complex enterprise healthcare requirements in Saudi Arabic. Escalated to human sales for contract negotiation.',
    transcript: [
      { speaker: 'agent', text: 'السلام عليكم، معكم نور من أقيون فوكس. كيف أقدر أخدمك؟', time: '0:00' },
      { speaker: 'customer', text: 'وعليكم السلام. أنا أحمد من مجموعة المستشفيات. عندنا ستة فروع ونبي نظام حجز مواعيد موحد', time: '0:04' },
      { speaker: 'agent', text: 'يا هلا يا أحمد! نظامنا يدعم إدارة فروع متعددة من لوحة تحكم واحدة', time: '0:12' },
      { speaker: 'customer', text: 'طيب، نحتاج ربط مع نظام السجلات الطبية وتقارير مخصصة لكل فرع', time: '0:22' },
      { speaker: 'agent', text: 'فاهمة عليك. هذي متطلبات باقة المؤسسات. خليني أحولك لفريق المبيعات المتخصص', time: '0:30' },
      { speaker: 'customer', text: 'تمام، حولوني', time: '0:42' },
    ],
  },
  {
    id: 'cl_004', leadName: 'Priya Sharma', phone: '+971 52 456 7890', callType: 'Inbound',
    result: 'Meeting Booked', duration: '2:08', cost: '$0.10', date: 'Mar 4, 2026 11:00 AM',
    agent: { name: 'Raj', gender: 'Male', language: 'English', dialect: 'Indian', flag: '🇮🇳' },
    summary: 'Indian-English agent handled financial services inquiry. Discussed compliance features and booked technical demo.',
    transcript: [
      { speaker: 'agent', text: 'Hello, thank you for calling AqionVox. My name is Raj, how may I assist you today?', time: '0:00' },
      { speaker: 'customer', text: 'Hi Raj, I\'m Priya from Emirates Finance. We\'re looking for an AI solution for our customer service department.', time: '0:05' },
      { speaker: 'agent', text: 'Welcome, Priya! For financial services, we have special compliance features including call recording and data residency in the UAE region.', time: '0:11' },
      { speaker: 'customer', text: 'We handle thousands of calls daily about loan applications. Would you like to see a demo?', time: '0:23' },
      { speaker: 'agent', text: 'I have a slot on Wednesday, March 5th at 10 AM. I can set it up as a technical demo. Shall I book that?', time: '0:46' },
      { speaker: 'customer', text: 'Perfect, that works for us.', time: '0:58' },
    ],
  },
  {
    id: 'cl_005', leadName: 'Ali Al-Bahraini', phone: '+973 36 901 2345', callType: 'Outbound',
    result: 'No Answer', duration: '0:30', cost: '$0.02', date: 'Mar 6, 2026 09:00 AM',
    agent: { name: 'Youssef', gender: 'Male', language: 'Arabic', dialect: 'Bahraini', flag: '🇧🇭' },
    summary: 'Outbound follow-up. No answer after 30 seconds. WhatsApp follow-up triggered automatically.',
    transcript: [
      { speaker: 'system', text: 'Dialing +973 36 901 2345...', time: '0:00' },
      { speaker: 'system', text: 'Ringing...', time: '0:03' },
      { speaker: 'system', text: 'No answer after 30 seconds. Call ended.', time: '0:30' },
      { speaker: 'system', text: 'WhatsApp follow-up message sent automatically.', time: '0:31' },
    ],
  },
  {
    id: 'cl_006', leadName: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', callType: 'Inbound',
    result: 'Meeting Booked', duration: '2:20', cost: '$0.11', date: 'Mar 5, 2026 10:15 AM',
    agent: { name: 'Maryam', gender: 'Female', language: 'Arabic', dialect: 'Kuwaiti', flag: '🇰🇼' },
    summary: 'Kuwaiti Arabic dialect. Government service automation discussion. Booked formal procurement meeting.',
    transcript: [
      { speaker: 'agent', text: 'هلا وغلا، معاج مريم من أقيون فوكس. شلون أقدر أساعدج؟', time: '0:00' },
      { speaker: 'customer', text: 'هلا مريم. أنا حسن من وزارة الخدمات. نبي حل لخدمة المراجعين', time: '0:04' },
      { speaker: 'agent', text: 'يا هلا حسن! النظام يرد على استفسارات المراجعين على مدار الساعة', time: '0:10' },
      { speaker: 'customer', text: 'نستقبل أكثر من ألف مكالمة باليوم. أغلبها استفسارات متكررة', time: '0:20' },
      { speaker: 'agent', text: 'بالضبط! النظام يتعامل مع الاستفسارات تلقائياً. بنحضر عرض رسمي يتضمن المواصفات. حجزت اجتماع يوم الأحد الساعة عشر', time: '0:26' },
    ],
  },
]

export const meetings: Meeting[] = [
  { id: 'mt_001', leadName: 'Omar Al-Fayed', phone: '+971 50 123 4567', company: 'Al-Fayed Clinics', status: 'Confirmed', source: 'Voice AI', startTime: 'Tue Mar 4, 10:00 AM', duration: 45, calLink: 'https://cal.com/aqionvox/omar', notes: 'Enterprise clinic demo' },
  { id: 'mt_002', leadName: 'Sara Al-Rashid', phone: '+971 55 234 5678', company: 'Rashid Realty', status: 'Confirmed', source: 'Voice AI', startTime: 'Thu Mar 6, 2:00 PM', duration: 30, calLink: 'https://cal.com/aqionvox/sara', notes: 'Real estate WA automation' },
  { id: 'mt_003', leadName: 'Priya Sharma', phone: '+971 52 456 7890', company: 'Emirates Finance', status: 'Completed', source: 'Voice AI', startTime: 'Wed Mar 5, 10:00 AM', duration: 60, calLink: 'https://cal.com/aqionvox/priya', notes: 'Technical demo with IT team' },
  { id: 'mt_004', leadName: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', company: 'Ministry of Services KW', status: 'Pending', source: 'Voice AI', startTime: 'Sun Mar 9, 10:00 AM', duration: 60, calLink: 'https://cal.com/aqionvox/hassan', notes: 'Formal procurement meeting — needs proposal doc' },
  { id: 'mt_005', leadName: 'Dr. Amina Hassan', phone: '+971 50 890 1234', company: 'City Hospital', status: 'Confirmed', source: 'Voice AI', startTime: 'Mon Mar 9, 11:00 AM', duration: 60, calLink: 'https://cal.com/aqionvox/amina', notes: 'Solutions architect meeting for HMS integration' },
  { id: 'mt_006', leadName: 'Adaeze Okonkwo', phone: '+971 54 567 8901', company: 'Dubai Restaurants LLC', status: 'Pending', source: 'WhatsApp AI', startTime: 'Wed Mar 11, 3:00 PM', duration: 30, calLink: 'https://cal.com/aqionvox/adaeze', notes: 'Restaurant reservation automation demo' },
  { id: 'mt_007', leadName: 'Rania Khalil', phone: '+20 10 1234 5678', company: 'Khalil Tech Egypt', status: 'Cancelled', source: 'Manual', startTime: 'Mon Mar 3, 2:00 PM', duration: 30, calLink: 'https://cal.com/aqionvox/rania', notes: 'Rescheduling needed' },
]

export const conversations: Conversation[] = [
  { id: 'cv_001', leadName: 'Omar Al-Fayed', phone: '+971 50 123 4567', channel: 'whatsapp', lastMessage: 'شكراً جزيلاً، انتظر التأكيد', lastAt: '2h ago', unread: 0, status: 'resolved' },
  { id: 'cv_002', leadName: 'Sara Al-Rashid', phone: '+971 55 234 5678', channel: 'whatsapp', lastMessage: 'Can you send me the pricing details?', lastAt: '45min ago', unread: 2, status: 'open', assignedTo: 'Sales Team' },
  { id: 'cv_003', leadName: 'Ahmed Hassan', phone: '+966 50 345 6789', channel: 'voice', lastMessage: 'Escalated to human agent', lastAt: '1h ago', unread: 0, status: 'assigned', assignedTo: 'Enterprise Sales' },
  { id: 'cv_004', leadName: 'Priya Sharma', phone: '+971 52 456 7890', channel: 'whatsapp', lastMessage: 'Meeting confirmed for Wed 10 AM ✓', lastAt: '3h ago', unread: 0, status: 'resolved' },
  { id: 'cv_005', leadName: 'Hassan Al-Kuwaiti', phone: '+965 60 678 9012', channel: 'whatsapp', lastMessage: 'Please send the formal proposal document', lastAt: '30min ago', unread: 1, status: 'open' },
  { id: 'cv_006', leadName: 'Ali Al-Bahraini', phone: '+973 36 901 2345', channel: 'whatsapp', lastMessage: 'Hi Ali, we tried to reach you — free to talk?', lastAt: '8h ago', unread: 0, status: 'open' },
  { id: 'cv_007', leadName: 'Rania Khalil', phone: '+20 10 1234 5678', channel: 'whatsapp', lastMessage: 'Yes I\'m interested! What plans do you offer?', lastAt: '1h ago', unread: 3, status: 'open' },
]

export const waContacts: WAContact[] = [
  { id: 'wc_001', uid: 'wca_001', name: 'Omar Al-Fayed', phone: '+971501234567', email: 'omar@alfayed.ae', labels: ['Clinic', 'Enterprise', 'Hot Lead'], group: 'UAE Healthcare', isBlocked: false, lastSeen: '2h ago', country: 'UAE', language: 'ar', customFields: { industry: 'Healthcare', company_size: '50-200' } },
  { id: 'wc_002', uid: 'wca_002', name: 'Sara Al-Rashid', phone: '+971552345678', email: 'sara@rashid-realty.com', labels: ['Real Estate', 'Warm Lead'], group: 'UAE Real Estate', isBlocked: false, lastSeen: '45min ago', country: 'UAE', language: 'en', customFields: { industry: 'Real Estate', company_size: '100+' } },
  { id: 'wc_003', uid: 'wca_003', name: 'Hassan Al-Kuwaiti', phone: '+96560678901', email: 'h.kuwaiti@gov.kw', labels: ['Government', 'Enterprise', 'Hot Lead'], group: 'Gulf Government', isBlocked: false, lastSeen: '30min ago', country: 'Kuwait', language: 'ar', customFields: { industry: 'Government', procurement: 'yes' } },
  { id: 'wc_004', uid: 'wca_004', name: 'Rania Khalil', phone: '+201012345678', email: 'rania@khaliltech.eg', labels: ['Tech', 'Warm Lead'], isBlocked: false, lastSeen: '1h ago', country: 'Egypt', language: 'ar', customFields: { industry: 'Technology' } },
  { id: 'wc_005', uid: 'wca_005', name: 'Ali Al-Bahraini', phone: '+97336901234', email: 'ali@albahraini.bh', labels: ['Cold Lead'], isBlocked: false, lastSeen: '8h ago', country: 'Bahrain', language: 'ar', customFields: {} },
]

export const waChatHistory: Record<string, WAMessage[]> = {
  'wc_001': [
    { id: 'm1', direction: 'inbound', type: 'text', content: 'السلام عليكم، أريد الاستفسار عن أسعار نظام الحجز للعيادات', status: 'read', timestamp: '09:10 AM' },
    { id: 'm2', direction: 'outbound', type: 'text', content: 'وعليكم السلام يا عمر! أهلاً وسهلاً 🌟 عندنا باقات مخصصة للعيادات. الباقة الأساسية تبدأ من 999 درهم شهرياً وتشمل ردود آلية على المكالمات والواتساب وحجز المواعيد تلقائياً. هل تريد أن أرسل لك التفاصيل الكاملة؟', status: 'read', timestamp: '09:10 AM', sender: 'AqionVox AI' },
    { id: 'm3', direction: 'inbound', type: 'text', content: 'نعم من فضلك، وهل يمكن تخصيصه لعيادتنا؟', status: 'read', timestamp: '09:12 AM' },
    { id: 'm4', direction: 'outbound', type: 'text', content: 'بالتأكيد! النظام يتكامل مع معظم برامج إدارة العيادات وقابل للتخصيص الكامل. لمزيد من التفاصيل يمكنني ترتيب اجتماع مع فريقنا المتخصص. ما هو الوقت المناسب لك؟', status: 'read', timestamp: '09:12 AM', sender: 'AqionVox AI' },
    { id: 'm5', direction: 'inbound', type: 'text', content: 'غداً الساعة 10 صباحاً ممتاز', status: 'read', timestamp: '09:13 AM' },
    { id: 'm6', direction: 'outbound', type: 'template', content: '✅ تم تأكيد موعدك!\n📅 الثلاثاء 4 مارس — 10:00 صباحاً\n🔗 رابط الاجتماع: cal.com/aqionvox/omar\n\nسنرسل تذكيراً قبل الموعد بساعة. شكراً يا عمر! 🙏', status: 'read', timestamp: '09:13 AM', sender: 'AqionVox AI' },
    { id: 'm7', direction: 'inbound', type: 'text', content: 'شكراً جزيلاً، انتظر التأكيد', status: 'read', timestamp: '09:14 AM' },
  ],
  'wc_002': [
    { id: 'm1', direction: 'inbound', type: 'text', content: 'Hello! I saw your ad on LinkedIn about WhatsApp automation. We\'re a real estate company and need help managing our leads.', status: 'read', timestamp: '11:20 AM' },
    { id: 'm2', direction: 'outbound', type: 'text', content: 'Hi Sara! 👋 Great to hear from you! AqionVox can automate your entire WhatsApp lead management — auto-qualify prospects, book viewings, and follow up automatically. Would you like to see a quick demo?', status: 'read', timestamp: '11:20 AM', sender: 'AqionVox AI' },
    { id: 'm3', direction: 'inbound', type: 'text', content: 'Yes please! We get around 200 WhatsApp messages a day and it\'s overwhelming', status: 'read', timestamp: '11:22 AM' },
    { id: 'm4', direction: 'outbound', type: 'text', content: 'Perfect use case for us! Our AI handles all 200 of those messages instantly, 24/7. I\'m going to send you our real estate case study 👇', status: 'read', timestamp: '11:22 AM', sender: 'AqionVox AI' },
    { id: 'm5', direction: 'outbound', type: 'document', content: '📄 AqionVox_RealEstate_CaseStudy.pdf', status: 'delivered', timestamp: '11:23 AM', sender: 'AqionVox AI' },
    { id: 'm6', direction: 'inbound', type: 'text', content: 'Can you send me the pricing details?', status: 'delivered', timestamp: '11:45 AM' },
  ],
}

export const waCampaigns: WACampaign[] = [
  { id: 'wcp_001', name: 'March UAE Healthcare Outreach', status: 'completed', template: 'healthcare_intro_ar', recipientCount: 450, sent: 450, delivered: 441, read: 312, failed: 9, scheduledAt: 'Mar 3, 2026 09:00 AM', createdAt: 'Mar 2, 2026' },
  { id: 'wcp_002', name: 'Real Estate Ramadan Promo', status: 'running', template: 'realestate_promo_en', recipientCount: 820, sent: 614, delivered: 601, read: 287, failed: 13, scheduledAt: 'Mar 6, 2026 10:00 AM', createdAt: 'Mar 5, 2026' },
  { id: 'wcp_003', name: 'Government Sector Follow-up KW', status: 'scheduled', template: 'govt_followup_ar', recipientCount: 120, sent: 0, delivered: 0, read: 0, failed: 0, scheduledAt: 'Mar 10, 2026 08:00 AM', createdAt: 'Mar 6, 2026' },
  { id: 'wcp_004', name: 'Cold Lead Reactivation Q1', status: 'draft', template: 'reactivation_bilingual', recipientCount: 340, sent: 0, delivered: 0, read: 0, failed: 0, scheduledAt: '', createdAt: 'Mar 7, 2026' },
  { id: 'wcp_005', name: 'Enterprise Demo Invites Feb', status: 'completed', template: 'demo_invite_en', recipientCount: 95, sent: 95, delivered: 94, read: 81, failed: 1, scheduledAt: 'Feb 28, 2026 11:00 AM', createdAt: 'Feb 27, 2026' },
]

export const waTemplates: WATemplate[] = [
  { id: 'wt_001', name: 'healthcare_intro_ar', category: 'MARKETING', language: 'ar', status: 'APPROVED', header: '🏥 أقيون فوكس للرعاية الصحية', body: 'مرحباً {{1}}،\n\nنحن متخصصون في أتمتة حجز المواعيد للعيادات والمستشفيات. نظامنا يرد على المكالمات والرسائل 24/7 باللغة العربية والإنجليزية.\n\nهل تودون معرفة المزيد؟', footer: 'AqionVox — AI Conversations', buttons: ['نعم، أرسل لي التفاصيل', 'لا شكراً'], lastUsed: 'Mar 3, 2026' },
  { id: 'wt_002', name: 'realestate_promo_en', category: 'MARKETING', language: 'en', status: 'APPROVED', header: '🏢 Transform Your Real Estate Lead Management', body: 'Hi {{1}},\n\nAqionVox AI can handle all your WhatsApp property enquiries automatically — qualify buyers, book viewings, and follow up 24/7.\n\nWould you like a free demo?', footer: 'AqionVox by AqionLabs', buttons: ['Yes, Book a Demo!', 'Not Interested'], lastUsed: 'Mar 6, 2026' },
  { id: 'wt_003', name: 'demo_invite_en', category: 'UTILITY', language: 'en', status: 'APPROVED', header: '📅 Your AqionVox Demo is Confirmed', body: 'Hi {{1}},\n\nYour demo is scheduled for {{2}} at {{3}}.\n\nJoin link: {{4}}\n\nWe look forward to speaking with you!', footer: 'AqionVox Support', buttons: ['Add to Calendar', 'Reschedule'], lastUsed: 'Feb 28, 2026' },
  { id: 'wt_004', name: 'govt_followup_ar', category: 'UTILITY', language: 'ar', status: 'APPROVED', body: 'السلام عليكم {{1}}،\n\nنتابع معكم بخصوص نظام خدمة المراجعين الآلي. هل لديكم أي استفسارات؟ يسعدنا إعداد عرض رسمي.', footer: 'أقيون فوكس', buttons: ['نعم، تواصلوا معنا'], lastUsed: 'Mar 5, 2026' },
  { id: 'wt_005', name: 'reactivation_bilingual', category: 'MARKETING', language: 'en', status: 'PENDING', body: 'Hi {{1}} / مرحبا {{1}},\n\nWe noticed you checked out AqionVox a while back. We\'ve launched major new features including multi-language AI calling.\n\nWould you like to reconnect?', footer: 'AqionVox', buttons: ['Yes, Let\'s Talk!', 'Unsubscribe'], lastUsed: '' },
]

export const waBotReplies: WABotReply[] = [
  { id: 'wb_001', name: 'Pricing Inquiry (AR)', trigger: 'سعر|تكلفة|باقة|اشتراك', type: 'interactive', response: 'عندنا ثلاث باقات:\n🔹 الأساسية: 999 درهم/شهر\n🔹 الاحترافية: 2,999 درهم/شهر\n🔹 المؤسسات: سعر مخصص', isActive: true, matchCount: 847, createdAt: 'Jan 15, 2026' },
  { id: 'wb_002', name: 'Pricing Inquiry (EN)', trigger: 'price|pricing|cost|plan|subscription', type: 'interactive', response: 'We offer 3 plans:\n🔹 Starter: AED 999/month\n🔹 Professional: AED 2,999/month\n🔹 Enterprise: Custom pricing\n\nWould you like to book a demo?', isActive: true, matchCount: 623, createdAt: 'Jan 15, 2026' },
  { id: 'wb_003', name: 'Demo Request', trigger: 'demo|trial|see|show|demonstrate', type: 'template', response: 'demo_invite_en', isActive: true, matchCount: 412, createdAt: 'Jan 20, 2026' },
  { id: 'wb_004', name: 'Greeting (AR)', trigger: 'السلام|مرحبا|هلا|صباح|مساء', type: 'simple', response: 'وعليكم السلام! أهلاً وسهلاً في أقيون فوكس 🌟 كيف أقدر أساعدك اليوم؟', isActive: true, matchCount: 2341, createdAt: 'Jan 10, 2026' },
  { id: 'wb_005', name: 'Greeting (EN)', trigger: 'hello|hi|hey|good morning|good afternoon', type: 'simple', response: 'Hello! Welcome to AqionVox 👋 How can I help you today? I can answer questions about our AI platform, pricing, or book you a demo!', isActive: true, matchCount: 1876, createdAt: 'Jan 10, 2026' },
  { id: 'wb_006', name: 'WhatsApp Features', trigger: 'whatsapp|automation|automat|bot', type: 'media', response: 'Our WhatsApp AI handles: ✅ Instant responses 24/7\n✅ Lead qualification\n✅ Appointment booking\n✅ Campaign broadcasts\n✅ Multi-language support', isActive: true, matchCount: 389, createdAt: 'Feb 1, 2026' },
  { id: 'wb_007', name: 'Human Handover', trigger: 'human|agent|person|speak to|talk to', type: 'simple', response: 'Connecting you to our team now... A team member will respond within 5 minutes during business hours (9AM–6PM UAE time). For urgent matters, call us directly.', isActive: true, matchCount: 156, createdAt: 'Feb 5, 2026' },
  { id: 'wb_008', name: 'Old Competitor Response', trigger: 'competitor|other|different', type: 'simple', response: 'Great question! Unlike generic chatbots, AqionVox specializes in Arabic-first voice + WhatsApp AI designed for MENA businesses. Would you like to compare?', isActive: false, matchCount: 23, createdAt: 'Feb 10, 2026' },
]
