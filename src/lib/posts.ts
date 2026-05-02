import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import remarkGfm from 'remark-gfm'

const postsDir = path.join(process.cwd(), 'content/posts')

export type PostMeta = {
  slug: string
  title: string
  date: string
  excerpt: string
  category: string
  cover?: string
  emoji?: string
  readingTime: number
}

export type Post = PostMeta & {
  content: string
}

export const CATEGORIES = [
  'Product Management',
  'Project Management',
  'Leadership',
  'Politics',
  'Writing & Research',
  'Faith',
] as const

export type Category = typeof CATEGORIES[number]

function wordsToMinutes(content: string) {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

export function getAllPosts(category?: string): PostMeta[] {
  if (!fs.existsSync(postsDir)) return []

  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'))

  const posts = files.map(file => {
    const slug = file.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf-8')
    const { data, content } = matter(raw)
    return {
      slug,
      title: data.title || slug,
      date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
      excerpt: data.excerpt || content.slice(0, 160).replace(/[#*>`]/g, '') + '…',
      category: data.category || data.tag || 'Product Management',
      cover: data.cover,
      emoji: data.emoji || '📝',
      readingTime: wordsToMinutes(content),
    } as PostMeta
  })

  const sorted = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return category ? sorted.filter(p => p.category === category) : sorted
}

export async function getPost(slug: string): Promise<Post | null> {
  const filePath = path.join(postsDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(content)

  return {
    slug,
    title: data.title || slug,
    date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
    excerpt: data.excerpt || content.slice(0, 160).replace(/[#*>`]/g, '') + '…',
    category: data.category || data.tag || 'Product Management',
    cover: data.cover,
    emoji: data.emoji || '📝',
    readingTime: wordsToMinutes(content),
    content: processed.toString(),
  }
}
