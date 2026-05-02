import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { getPost, getAllPosts } from '@/lib/posts'
import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Post not found' }
  return {
    title: `${post.title} — Jonathan Aina`,
    description: post.excerpt,
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 68 }}>
        <div className="post-hero">
          <div className="container" style={{ maxWidth: 800 }}>
            <Link href="/blog" className="post-back">← Back to blog</Link>
            <div className="post-tag">
              <span className="section-label">{post.tag}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta">
              <span>Jonathan Aina</span>
              <div className="post-meta-dot" />
              <span>{formatDate(post.date)}</span>
              <div className="post-meta-dot" />
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </div>

        <div className="post-body">
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--clr-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <Link href="/blog" className="btn btn-outline btn-sm">← All posts</Link>
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://jonathan.theryters.com/blog/${post.slug}`)}`}
              target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              Share on 𝕏
            </a>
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
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Aina</p>
        </div>
      </footer>
    </>
  )
}
