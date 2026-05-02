import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getPost, getAllPosts } from '@/lib/posts'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import remarkGfm from 'remark-gfm'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

const CATEGORY_COLORS: Record<string, string> = {
  'Product Management': '#1B4332',
  'Project Management': '#1e40af',
  'Leadership': '#7c3aed',
  'Politics': '#b45309',
  'Writing & Research': '#0e7490',
  'Faith': '#be185d',
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (isSupabaseConfigured()) {
    const { data: dbPost } = await supabase.from('posts').select('title, excerpt').eq('slug', slug).eq('status', 'published').single()
    if (dbPost) return { title: `${dbPost.title} — Jonathan Aina`, description: dbPost.excerpt }
  }
  const post = await getPost(slug)
  if (!post) return { title: 'Post not found' }
  return { title: `${post.title} — Jonathan Aina`, description: post.excerpt }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function calcReadingTime(content: string) {
  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200))
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params

  // 1. Try Supabase first (published posts)
  const { data: dbPost } = isSupabaseConfigured()
    ? await supabase.from('posts').select('*').eq('slug', slug).eq('status', 'published').single()
    : { data: null }

  let title = '', content = '', category = '', emoji = '📝', date = '', readingTime = 1, excerpt = ''

  if (dbPost) {
    const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(dbPost.content)
    title = dbPost.title
    content = processed.toString()
    category = dbPost.category
    emoji = dbPost.emoji || '📝'
    date = dbPost.published_at || dbPost.created_at
    readingTime = calcReadingTime(dbPost.content)
    excerpt = dbPost.excerpt || ''
  } else {
    // 2. Fall back to markdown file
    const filePost = await getPost(slug)
    if (!filePost) notFound()
    title = filePost.title
    content = filePost.content
    category = filePost.category
    emoji = filePost.emoji || '📝'
    date = filePost.date
    readingTime = filePost.readingTime
    excerpt = filePost.excerpt
  }

  const accentColor = CATEGORY_COLORS[category] || 'var(--clr-navy)'

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 68 }}>
        <div className="post-hero" style={{ borderBottom: `3px solid ${accentColor}` }}>
          <div className="container" style={{ maxWidth: 800 }}>
            <Link href="/blog" className="post-back">← Back to blog</Link>
            <div className="post-tag">
              <span style={{ display: 'inline-block', fontFamily: 'var(--font-heading)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accentColor, background: `${accentColor}15`, border: `1px solid ${accentColor}30`, padding: '4px 12px', borderRadius: '100px', marginBottom: '0.75rem' }}>
                {emoji} {category}
              </span>
            </div>
            <h1 className="post-title">{title}</h1>
            <div className="post-meta">
              <span style={{ fontWeight: 600 }}>Jonathan Joba Aina</span>
              <div className="post-meta-dot" />
              <span>{formatDate(date)}</span>
              <div className="post-meta-dot" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>

        <div className="post-body">
          <div className="post-content" dangerouslySetInnerHTML={{ __html: content }} />

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--clr-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <Link href="/blog" className="btn btn-outline btn-sm">← All posts</Link>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a href={`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(`https://jonathan.theryters.com/blog/${slug}`)}&via=JonathanJaina`}
                target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                Share on 𝕏
              </a>
            </div>
          </div>

          {/* Author card */}
          <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: 'var(--clr-surface)', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--clr-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1rem', flexShrink: 0 }}>JA</div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--clr-ink)', marginBottom: '0.2rem' }}>Jonathan Joba Aina</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--clr-ink-3)', marginBottom: '0.5rem' }}>Senior Product Manager · Project Manager · Researcher · Abuja, Nigeria</div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a href="https://x.com/JonathanJaina" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.78rem', color: 'var(--clr-gold)', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>𝕏 Follow</a>
                <a href="/#contact" style={{ fontSize: '0.78rem', color: 'var(--clr-gold)', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>Get in touch</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-name">Jonathan Aina</div>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Joba Aina</p>
        </div>
      </footer>
    </>
  )
}
