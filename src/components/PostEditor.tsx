'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const CATEGORIES = [
  'Product Management',
  'Project Management',
  'Leadership',
  'Politics',
  'Writing & Research',
  'Faith',
]

const CATEGORY_COLORS: Record<string, string> = {
  'Product Management': '#1B4332',
  'Project Management': '#1e40af',
  'Leadership': '#7c3aed',
  'Politics': '#b45309',
  'Writing & Research': '#0e7490',
  'Faith': '#be185d',
}

type PostData = {
  id?: string
  title: string
  content: string
  excerpt: string
  category: string
  status: 'draft' | 'published'
  emoji: string
  cover_url: string
  slug: string
}

type Props = { initial?: Partial<PostData>; isEdit?: boolean }

export default function PostEditor({ initial, isEdit }: Props) {
  const router = useRouter()
  const [form, setForm] = useState<PostData>({
    title: '',
    content: '',
    excerpt: '',
    category: 'Product Management',
    status: 'draft',
    emoji: '📝',
    cover_url: '',
    slug: '',
    ...initial,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [tab, setTab] = useState<'write' | 'preview'>('write')
  const [preview, setPreview] = useState('')

  function set(field: keyof PostData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  // Auto-generate slug from title (only for new posts)
  useEffect(() => {
    if (!isEdit && form.title && !form.slug) {
      const slug = form.title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-')
        .slice(0, 80)
      set('slug', slug)
    }
  }, [form.title, isEdit])

  // Generate preview HTML
  useEffect(() => {
    if (tab === 'preview' && form.content) {
      // Simple markdown-ish preview (proper rendering happens server-side)
      const html = form.content
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code>$1</code>')
        .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
        .replace(/^- (.+)$/gm, '<li>$1</li>')
        .replace(/\n\n/g, '</p><p>')
      setPreview(`<p>${html}</p>`)
    }
  }, [tab, form.content])

  async function handleSave(publishStatus?: 'draft' | 'published') {
    setSaving(true)
    setError('')
    setSuccess('')

    const payload = { ...form, status: publishStatus || form.status }

    try {
      const url  = isEdit ? `/api/admin/posts/${form.id}` : '/api/admin/posts'
      const method = isEdit ? 'PATCH' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong.')
        return
      }

      setSuccess(publishStatus === 'published' ? 'Post published! 🎉' : 'Draft saved.')
      if (!isEdit) {
        // Redirect to edit page after creating
        setTimeout(() => router.push(`/admin/posts/${data.post.id}`), 800)
      }
      if (publishStatus) set('status', publishStatus)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <div style={{ minHeight: '100vh', background: 'var(--clr-surface)' }}>
      {/* Top bar */}
      <div style={{ background: 'var(--clr-navy)', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link href="/admin/posts" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>← Posts</Link>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)' }}>
            {isEdit ? 'Edit Post' : 'New Post'}
          </span>
          <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '100px', background: form.status === 'published' ? '#065f46' : '#92400e', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
            {form.status === 'published' ? '● Published' : '○ Draft'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {success && <span style={{ fontSize: '0.78rem', color: '#6ee7b7', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>{success}</span>}
          {error && <span style={{ fontSize: '0.78rem', color: '#fca5a5', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>{error}</span>}
          <button onClick={() => handleSave('draft')} disabled={saving} style={{ fontSize: '0.78rem', padding: '6px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>
            Save draft
          </button>
          <button onClick={() => handleSave('published')} disabled={saving || !form.title || !form.content} style={{ fontSize: '0.78rem', padding: '6px 14px', borderRadius: 'var(--radius-sm)', border: 'none', color: '#fff', background: 'var(--clr-gold)', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontWeight: 700, opacity: (!form.title || !form.content) ? 0.5 : 1 }}>
            {saving ? 'Saving…' : form.status === 'published' ? 'Update' : 'Publish →'}
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Title */}
        <input
          type="text"
          placeholder="Post title…"
          value={form.title}
          onChange={e => set('title', e.target.value)}
          style={{ width: '100%', border: 'none', outline: 'none', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--clr-ink)', background: 'transparent', marginBottom: '1.25rem', lineHeight: 1.2, letterSpacing: '-0.025em' }}
        />

        {/* Meta row */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem', padding: '1rem 1.25rem', background: '#fff', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
          {/* Category */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1, minWidth: 160 }}>
            <label style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-ink-3)' }}>Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              style={{ border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', fontSize: '0.85rem', fontFamily: 'var(--font-heading)', fontWeight: 600, color: CATEGORY_COLORS[form.category] || 'var(--clr-ink)', background: '#fff', outline: 'none', cursor: 'pointer' }}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {/* Emoji */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: 100 }}>
            <label style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-ink-3)' }}>Emoji</label>
            <input type="text" value={form.emoji} onChange={e => set('emoji', e.target.value)}
              style={{ border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', fontSize: '1.2rem', textAlign: 'center', outline: 'none' }} />
          </div>
          {/* Slug */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 2, minWidth: 180 }}>
            <label style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-ink-3)' }}>URL slug</label>
            <input type="text" value={form.slug} onChange={e => set('slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
              placeholder="my-post-url"
              style={{ border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', fontSize: '0.82rem', fontFamily: 'monospace', outline: 'none' }} />
          </div>
          {/* Cover URL */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 2, minWidth: 180 }}>
            <label style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-ink-3)' }}>Cover image URL (optional)</label>
            <input type="text" value={form.cover_url} onChange={e => set('cover_url', e.target.value)}
              placeholder="https://…"
              style={{ border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', fontSize: '0.82rem', outline: 'none' }} />
          </div>
        </div>

        {/* Excerpt */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ fontSize: '0.72rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--clr-ink-3)', display: 'block', marginBottom: '0.4rem' }}>
            Excerpt (shown in post list)
          </label>
          <input type="text" value={form.excerpt} onChange={e => set('excerpt', e.target.value)}
            placeholder="One-sentence summary of your post…"
            style={{ width: '100%', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '8px 12px', fontSize: '0.88rem', outline: 'none', fontFamily: 'var(--font-sans)' }} />
        </div>

        {/* Write / Preview tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '0', background: '#fff', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-md) var(--radius-md) 0 0', borderBottom: 'none', overflow: 'hidden' }}>
          {(['write', 'preview'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.82rem', fontFamily: 'var(--font-heading)', fontWeight: 700, border: 'none', cursor: 'pointer', background: tab === t ? '#fff' : 'var(--clr-surface)', color: tab === t ? 'var(--clr-ink)' : 'var(--clr-ink-3)', borderBottom: tab === t ? '2px solid var(--clr-gold)' : '2px solid transparent', transition: 'all 0.15s' }}>
              {t === 'write' ? '✏️ Write' : '👁 Preview'}
            </button>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', paddingRight: '1rem', gap: '1rem', fontSize: '0.72rem', color: 'var(--clr-ink-3)', fontFamily: 'var(--font-heading)' }}>
            <span>{wordCount} words</span>
            <span>{readingTime} min read</span>
          </div>
        </div>

        {tab === 'write' ? (
          <textarea
            value={form.content}
            onChange={e => set('content', e.target.value)}
            placeholder={`Write your post in markdown…\n\n## Heading\n\nYour content here. **Bold**, *italic*, and \`code\` are supported.\n\n> Blockquotes look like this.\n\n- Bullet lists\n- Work too`}
            style={{ width: '100%', minHeight: 480, border: '1.5px solid var(--clr-border)', borderRadius: '0 0 var(--radius-md) var(--radius-md)', padding: '1.25rem', fontSize: '0.95rem', fontFamily: 'monospace', lineHeight: 1.75, outline: 'none', resize: 'vertical', color: 'var(--clr-ink)', background: '#fff' }}
          />
        ) : (
          <div style={{ background: '#fff', border: '1.5px solid var(--clr-border)', borderRadius: '0 0 var(--radius-md) var(--radius-md)', padding: '1.5rem 2rem', minHeight: 480 }}>
            <div className="post-content" dangerouslySetInnerHTML={{ __html: preview }} />
          </div>
        )}

        {/* Markdown cheatsheet */}
        <div style={{ marginTop: '1.25rem', padding: '0.75rem 1rem', background: '#fff', border: '1px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', fontSize: '0.72rem', color: 'var(--clr-ink-3)', fontFamily: 'monospace', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <span><strong># H1</strong></span>
          <span><strong>## H2</strong></span>
          <span><strong>**bold**</strong></span>
          <span><em>*italic*</em></span>
          <span>`code`</span>
          <span>&gt; quote</span>
          <span>- list</span>
          <span>[link](url)</span>
        </div>
      </div>
    </div>
  )
}
