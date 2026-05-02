import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getAllPosts, CATEGORIES } from '@/lib/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog — Jonathan Joba Aina',
  description: 'Thoughts, insights and frameworks on product management, project management, leadership, politics, research and faith.',
}

const CATEGORY_COLORS: Record<string, string> = {
  'Product Management': '#1B4332',
  'Project Management': '#1e40af',
  'Leadership': '#7c3aed',
  'Politics': '#b45309',
  'Writing & Research': '#0e7490',
  'Faith': '#be185d',
}

const CATEGORY_EMOJIS: Record<string, string> = {
  'Product Management': '🧭',
  'Project Management': '📐',
  'Leadership': '🦁',
  'Politics': '🏛️',
  'Writing & Research': '📖',
  'Faith': '✝️',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

type Props = { searchParams: Promise<{ category?: string }> }

export default async function BlogPage({ searchParams }: Props) {
  const { category } = await searchParams
  const posts = getAllPosts(category)

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 68 }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(165deg, #f8f9fb 60%, #fef9ee 100%)', padding: '4rem 0 3rem', borderBottom: '1px solid var(--clr-border)' }}>
          <div className="container">
            <div className="section-label">Writing</div>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>
              Thoughts &amp; Insights
            </h1>
            <p style={{ color: 'var(--clr-ink-3)', fontSize: '1.05rem', maxWidth: 560, marginBottom: '2rem' }}>
              Frameworks, lessons, and ideas from 7+ years at the intersection of product, projects, research — and life.
            </p>

            {/* Category filter */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Link href="/blog"
                style={{ padding: '6px 16px', borderRadius: '100px', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', fontWeight: 700, border: '1.5px solid var(--clr-border)', color: !category ? '#fff' : 'var(--clr-ink-2)', background: !category ? 'var(--clr-navy)' : 'transparent', textDecoration: 'none', transition: 'all 0.15s' }}>
                All
              </Link>
              {CATEGORIES.map(cat => (
                <Link key={cat} href={`/blog?category=${encodeURIComponent(cat)}`}
                  style={{ padding: '6px 16px', borderRadius: '100px', fontSize: '0.8rem', fontFamily: 'var(--font-heading)', fontWeight: 700, border: `1.5px solid ${CATEGORY_COLORS[cat]}`, color: category === cat ? '#fff' : CATEGORY_COLORS[cat], background: category === cat ? CATEGORY_COLORS[cat] : `${CATEGORY_COLORS[cat]}12`, textDecoration: 'none', transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span>{CATEGORY_EMOJIS[cat]}</span> {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="container" style={{ padding: '3rem 1.5rem 5rem' }}>
          {category && (
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', color: 'var(--clr-ink-3)' }}>
                Showing <strong style={{ color: CATEGORY_COLORS[category] }}>{category}</strong> — {posts.length} post{posts.length !== 1 ? 's' : ''}
              </span>
              <Link href="/blog" style={{ fontSize: '0.78rem', color: 'var(--clr-gold)', fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Clear filter ✕</Link>
            </div>
          )}

          <style>{`
            .post-list-item { display: flex; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid var(--clr-border); text-decoration: none; color: inherit; align-items: flex-start; transition: padding-left 0.15s; }
            .post-list-item:hover { padding-left: 0.5rem; }
          `}</style>

          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--clr-ink-3)', border: '1.5px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{category ? CATEGORY_EMOJIS[category] : '✍️'}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--clr-ink)', marginBottom: '0.5rem' }}>No posts yet in this category</div>
              <div style={{ marginBottom: '1rem' }}>Check back soon — more insights are coming.</div>
              <Link href="/blog" className="btn btn-outline btn-sm">View all posts</Link>
            </div>
          ) : (
            <div>
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="post-list-item">
                  <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0, background: `${CATEGORY_COLORS[post.category] || 'var(--clr-navy)'}15`, border: `1px solid ${CATEGORY_COLORS[post.category] || 'var(--clr-border)'}40` }}>
                    {post.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: CATEGORY_COLORS[post.category] || 'var(--clr-gold)', background: `${CATEGORY_COLORS[post.category]}12`, padding: '2px 8px', borderRadius: '100px', border: `1px solid ${CATEGORY_COLORS[post.category]}30` }}>
                        {CATEGORY_EMOJIS[post.category]} {post.category}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--clr-ink-3)' }}>{formatDate(post.date)}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--clr-ink-3)' }}>{post.readingTime} min read</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--clr-ink)', marginBottom: '0.35rem', lineHeight: 1.3 }}>{post.title}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--clr-ink-3)', lineHeight: 1.6 }}>{post.excerpt}</div>
                  </div>
                  <div style={{ fontSize: '1.2rem', color: 'var(--clr-gold)', flexShrink: 0, paddingTop: 2 }}>→</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-name">Jonathan Aina</div>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/cv">CV</Link></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Joba Aina</p>
        </div>
      </footer>
    </>
  )
}
