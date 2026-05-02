import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export default async function AdminRoot() {
  const cookieStore = await cookies()
  if (cookieStore.get('admin_session')?.value === 'authenticated') {
    redirect('/admin/posts')
  }
  redirect('/admin/login')
}
