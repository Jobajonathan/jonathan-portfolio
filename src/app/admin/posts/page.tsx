'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Post = {
  id: string
  slug: string
  title: string
  category: string
  status: 'draft' | 'published'
  emoji: string
  published_at?: string
  created_at: string
  updated_at: string
}

const CATEGORY_COLORS: Record<string, string> = {
  'Product Management': '#1B4332',
  'Project Management': '#1e40af',
  'Leadership': '#7c3aed',
  'Politics': '#b45309',
  'Writing & Research': '#0e7490',
  'Faith': '#be185d',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminPosts() {
  const router = useRouter()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/posts')
      .then(r => {
        if (r.status === 401) { router.push('/admin/login'); return null }
        return r.json()
      })
      .then(data => { if (data?.posts) setPosts(data.posts) })
      .finally(() => setLoading(false))
  }, [router])

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
    setDeleting(id)
    await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' })
    setPosts(prev => prev.filter(p => p.id !== id))
    setDeleting(null)
  }

  async function handleLogout() {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    router.push('/admin/login')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--clr-surface)' }}>
      {/* Top bar */}
      <div style={{ background: 'var(--clr-navy)', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>← Site</Link>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.95rem', color: '#fff' }}>Blog Admin</span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <Link href="/admin/posts/new" className="btn btn-gold btn-sm">+ New Post</Link>
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Sign out</button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--clr-ink)', marginBottom: '0.2rem' }}>All Posts</h1>
            <p style={{ fontSize: '0.82rem', color: 'var(--clr-ink-3)' }}>{posts.length} posts · {posts.filter(p => p.status === 'published').length} published</p>
          </div>
          <Link href="/admin/posts/new" className="btn btn-primary btn-sm">+ New Post</Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--clr-ink-3)' }}>
            <div style={{ width: 24, height: 24, border: '3px solid var(--clr-navy)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 0.75rem' }} />
            Loading posts…
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--clr-ink-3)', background: '#fff', border: '1.5px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✍️</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--clr-ink)', marginBottom: '0.5rem' }}>No posts yet</div>
            <div style={{ marginBottom: '1.25rem' }}>Create your first blog post below.</div>
            <Link href="/admin/posts/new" className="btn btn-primary btn-sm">Write first post</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {posts.map(post => (
              <div key={post.id} style={{ background: '#fff', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.4rem', flexShrink: 0 }}>{post.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.95rem', marginBottom: '0.2rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {post.title}
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: CATEGORY_COLORS[post.category] || 'var(--clr-gold)', background: `${CATEGORY_COLORS[post.category] || '#C9A84C'}12`, border: `1px solid ${CATEGORY_COLORS[post.category] || '#C9A84C'}30`, padding: '2px 8px', borderRadius: '100px' }}>
                      {post.category}
                    </span>
                    <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-heading)', fontWeight: 700, padding: '2px 8px', borderRadius: '100px', background: post.status === 'published' ? '#d1fae5' : '#fef3c7', color: post.status === 'published' ? '#065f46' : '#92400e' }}>
                      {post.status === 'published' ? '● Published' : '○ Draft'}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--clr-ink-3)' }}>
                      {post.status === 'published' && post.published_at ? `Published ${formatDate(post.published_at)}` : `Updated ${formatDate(post.updated_at)}`}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  {post.status === 'published' && (
                    <Link href={`/blog/${post.slug}`} target="_blank" style={{ fontSize: '0.75rem', padding: '5px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--clr-border)', color: 'var(--clr-ink-3)', fontFamily: 'var(--font-heading)', fontWeight: 600, textDecoration: 'none' }}>
                      View ↗
                    </Link>
                  )}
                  <Link href={`/admin/posts/${post.id}`} style={{ fontSize: '0.75rem', padding: '5px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--clr-border)', color: 'var(--clr-ink-2)', fontFamily: 'var(--font-heading)', fontWeight: 600, textDecoration: 'none' }}>
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id, post.title)}
                    disabled={deleting === post.id}
                    style={{ fontSize: '0.75rem', padding: '5px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid #fee2e2', color: '#dc2626', background: '#fff9f9', fontFamily: 'var(--font-heading)', fontWeight: 600, cursor: 'pointer' }}>
                    {deleting === post.id ? '…' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
