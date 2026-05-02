import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { supabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'

async function isAuthenticated() {
  const cookieStore = await cookies()
  return cookieStore.get('admin_session')?.value === 'authenticated'
}

type Params = { params: Promise<{ id: string }> }

// GET /api/admin/posts/[id]
export async function GET(_req: NextRequest, { params }: Params) {
  if (!await isAuthenticated()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const { id } = await params

  const { data, error } = await supabaseAdmin
    .from('posts').select('*').eq('id', id).single()

  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json({ post: data })
}

// PATCH /api/admin/posts/[id] — update post
export async function PATCH(req: NextRequest, { params }: Params) {
  if (!await isAuthenticated()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const { id } = await params
  const body = await req.json()

  const update: Record<string, unknown> = { ...body, updated_at: new Date().toISOString() }

  // Set published_at when first publishing
  if (body.status === 'published' && !body.published_at) {
    const { data: existing } = await supabaseAdmin.from('posts').select('published_at').eq('id', id).single()
    if (!existing?.published_at) update.published_at = new Date().toISOString()
  }

  const { data, error } = await supabaseAdmin
    .from('posts').update(update).eq('id', id).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ post: data })
}

// DELETE /api/admin/posts/[id]
export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!await isAuthenticated()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (!isSupabaseConfigured()) return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 })
  const { id } = await params

  const { error } = await supabaseAdmin.from('posts').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
