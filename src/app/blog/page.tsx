import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getAllPosts } from '@/lib/posts'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog — Jonathan Aina',
  description: 'Thoughts, insights, and frameworks on product management, research, and strategy.',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 68 }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(165deg, #f8f9fb 60%, #fef9ee 100%)', padding: '4rem 0 3rem', borderBottom: '1px solid var(--clr-border)' }}>
          <div className="container">
            <div className="section-label">Writing</div>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>Thoughts &amp; Insights</h1>
            <p style={{ color: 'var(--clr-ink-3)', fontSize: '1.05rem', maxWidth: 520 }}>
              Frameworks, lessons, and ideas from working at the intersection of product, research, and strategy.
            </p>
          </div>
        </div>

        {/* Posts */}
        <div className="container" style={{ padding: '3rem 1.5rem 5rem' }}>
          <style>{`
            .post-list-item { display: flex; gap: 1.5rem; padding: 1.5rem 0; border-bottom: 1px solid var(--clr-border); text-decoration: none; color: inherit; align-items: flex-start; transition: padding-left 0.15s; }
            .post-list-item:hover { padding-left: 0.5rem; }
          `}</style>
          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--clr-ink-3)', border: '1.5px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✍️</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--clr-ink)', marginBottom: '0.5rem' }}>No posts yet</div>
              <div>Insights are on their way. Check back soon.</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="post-list-item">
                  <div style={{ width: 48, height: 48, background: 'var(--clr-gold-light)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
                    {post.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--clr-gold)' }}>{post.tag}</span>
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
            <li><a href="/#about">About</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Aina</p>
        </div>
      </footer>
    </>
  )
}
