// This file connects the React CRM to the self-hosted Supabase instance.
// Using @supabase/supabase-js

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'http://localhost:54321'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'dummy_anon_key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Example hook to subscribe to new calls for the unified timeline
export function subscribeToCalls(callback: (payload: any) => void) {
  return supabase
    .channel('public:calls')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'calls' }, payload => {
      console.log('New call received!', payload)
      callback(payload)
    })
    .subscribe()
}

// Example hook to subscribe to new WhatsApp messages
export function subscribeToWhatsAppMessages(callback: (payload: any) => void) {
  return supabase
    .channel('public:whatsapp_messages')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'whatsapp_messages' }, payload => {
      console.log('New WA message received!', payload)
      callback(payload)
    })
    .subscribe()
}
