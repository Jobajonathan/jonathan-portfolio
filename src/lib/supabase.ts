import { createClient } from '@supabase/supabase-js'

export type Post = {
  id: string
  slug: string
  title: string
  content: string
  excerpt: string
  category: string
  status: 'draft' | 'published'
  emoji: string
  cover_url?: string
  published_at?: string
  created_at: string
  updated_at: string
}

// Use placeholder values at build time so the module doesn't crash.
// Actual Supabase calls will fail gracefully when real env vars are not set.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const ANON_KEY     = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY     || ANON_KEY

export const supabase      = createClient(SUPABASE_URL, ANON_KEY)
export const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } })

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}
