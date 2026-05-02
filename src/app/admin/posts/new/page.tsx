import PostEditor from '@/components/PostEditor'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'New Post — Admin' }

export default async function NewPostPage() {
  const cookieStore = await cookies()
  if (cookieStore.get('admin_session')?.value !== 'authenticated') {
    redirect('/admin/login')
  }
  return <PostEditor />
}
