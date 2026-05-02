import PostEditor from '@/components/PostEditor'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { supabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Edit Post — Admin' }

type Props = { params: Promise<{ id: string }> }

export default async function EditPostPage({ params }: Props) {
  const cookieStore = await cookies()
  if (cookieStore.get('admin_session')?.value !== 'authenticated') {
    redirect('/admin/login')
  }

  const { id } = await params

  if (!isSupabaseConfigured()) redirect('/admin/posts')

  const { data: post } = await supabaseAdmin
    .from('posts').select('*').eq('id', id).single()

  if (!post) redirect('/admin/posts')

  return (
    <PostEditor
      isEdit
      initial={{
        id: post.id,
        title: post.title,
        content: post.content,
        excerpt: post.excerpt || '',
        category: post.category,
        status: post.status,
        emoji: post.emoji || '📝',
        cover_url: post.cover_url || '',
        slug: post.slug,
      }}
    />
  )
}
