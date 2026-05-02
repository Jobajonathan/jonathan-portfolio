import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'

async function isAuthenticated() {
  const cookieStore = await cookies()
  return cookieStore.get('admin_session')?.value === 'authenticated'
}

// GET /api/admin/posts — list all posts (draft + published)
export async function GET() {
  if (!await isAuthenticated()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isSupabaseConfigured()) return NextResponse.json({ posts: [], message: 'Supabase not configured' })

  const { data, error } = await supabaseAdmin
    .from('posts')
    .select('id, slug, title, category, status, emoji, published_at, created_at, updated_at')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ posts: data })
}

// POST /api/admin/posts — create a new post
export async function POST(req: NextRequest) {
  if (!await isAuthenticated()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'Supabase not configured. Add env vars.' }, { status: 503 })

  const body = await req.json()
  const { title, content, excerpt, category, status, emoji, cover_url, slug } = body

  if (!title || !content || !category) {
    return NextResponse.json({ error: 'title, content and category are required' }, { status: 400 })
  }

  // Generate slug from title if not provided
  const finalSlug = slug || title.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80)

  const finalExcerpt = excerpt || content.replace(/[#*>`\[\]]/g, '').slice(0, 160).trim() + '…'

  const { data, error } = await supabaseAdmin
    .from('posts')
    .insert({
      slug: finalSlug,
      title,
      content,
      excerpt: finalExcerpt,
      category,
      status: status || 'draft',
      emoji: emoji || '📝',
      cover_url: cover_url || null,
      published_at: status === 'published' ? new Date().toISOString() : null,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ post: data }, { status: 201 })
}
