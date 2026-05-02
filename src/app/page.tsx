import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ContactForm from '@/components/ContactForm'
import { getAllPosts } from '@/lib/posts'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div>
              <div className="hero-tag">Available for collaborations</div>
              <h1>
                Hi, I&apos;m <em>Jonathan.</em><br />
                I build products &amp;<br />
                decode complex problems.
              </h1>
              <p className="hero-sub">
                Product Manager, Researcher, and Strategist with a passion for
                translating insights into outcomes — across tech, education, and
                social impact.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">Get in touch</a>
                <a href="#blog" className="btn btn-outline">Read my writing</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card">
                <div className="hero-card-name">Jonathan Aina</div>
                <div className="hero-card-title">Product Manager &amp; Researcher</div>
                <div className="hero-card-divider" />
                <div className="hero-skill-list">
                  {[
                    'Product Strategy & Roadmapping',
                    'User Research & Analysis',
                    'Digital Transformation',
                    'EdTech & Social Impact',
                    'Stakeholder Management',
                  ].map(s => (
                    <div key={s} className="hero-skill">
                      <div className="hero-skill-dot" />
                      {s}
                    </div>
                  ))}
                </div>
                <div className="hero-card-footer">
                  <span className="hero-badge">📍 Abuja, Nigeria</span>
                  <span className="hero-badge">Open to work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────── */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-photo-wrap">
              <div className="about-photo-placeholder">
                JA
                <span>Add your photo</span>
              </div>
              <div className="about-stats">
                <div>
                  <div className="about-stat-num">5+</div>
                  <div className="about-stat-lbl">Years experience</div>
                </div>
                <div>
                  <div className="about-stat-num">20+</div>
                  <div className="about-stat-lbl">Projects delivered</div>
                </div>
              </div>
            </div>

            <div>
              <div className="section-label">About me</div>
              <h2 className="section-title">Building at the intersection of people, process &amp; technology</h2>
              <div className="about-body">
                <p>
                  I&apos;m Jonathan Aina, a Product Manager and Researcher based in Abuja, Nigeria.
                  My work sits at the crossroads of strategy, technology, and human behaviour —
                  helping organisations turn ambiguity into clarity and clarity into shipped products.
                </p>
                <p>
                  I co-founded Ryters Spot, a specialist research and advisory firm, where I lead
                  digital transformation engagements, EdTech initiatives, and product management
                  projects for clients across Africa and beyond.
                </p>
                <p>
                  When I&apos;m not managing products or leading research, I write about frameworks,
                  mental models, and lessons from the field — things I wish someone had told me
                  earlier in my career.
                </p>
              </div>

              <div className="skills-grid" style={{ marginTop: '2rem' }}>
                {[
                  { icon: '🧭', name: 'Product Management', desc: 'Roadmaps, OKRs, sprint planning, and stakeholder alignment' },
                  { icon: '🔬', name: 'Research', desc: 'Qualitative & quantitative methods, synthesis, and insight delivery' },
                  { icon: '⚡', name: 'Digital Strategy', desc: 'Transformation consulting and technology adoption frameworks' },
                  { icon: '🎓', name: 'EdTech', desc: 'Learning experience design and educational technology solutions' },
                  { icon: '📊', name: 'Data Analysis', desc: 'Turning raw data into actionable decisions' },
                  { icon: '🤝', name: 'Advisory', desc: 'Strategic counsel for startups and established organisations' },
                ].map(s => (
                  <div key={s.name} className="skill-card">
                    <div className="skill-card-icon">{s.icon}</div>
                    <div className="skill-card-name">{s.name}</div>
                    <div className="skill-card-desc">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────── */}
      <section className="section surface-bg" id="experience">
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <div className="section-label">Career</div>
            <h2 className="section-title">Experience &amp; Education</h2>
            <p className="section-sub">A track record of delivering across sectors and scales.</p>
          </div>

          <div className="cv-grid">
            {/* Work */}
            <div>
              <div className="cv-col-title">Work Experience</div>
              <div className="timeline">
                {[
                  {
                    date: '2022 — Present',
                    role: 'Co-Founder & Product Lead',
                    org: 'Ryters Spot Limited · Abuja',
                    desc: 'Leading product strategy, research operations, and client delivery across digital transformation and EdTech engagements.',
                  },
                  {
                    date: '2020 — 2022',
                    role: 'Product Manager',
                    org: 'Tech Startup · Remote',
                    desc: 'Owned the product roadmap, ran user research cycles, and shipped key features that improved retention by 30%.',
                  },
                  {
                    date: '2018 — 2020',
                    role: 'Research Analyst',
                    org: 'Consulting Firm · Lagos',
                    desc: 'Delivered market research, policy briefs, and strategic recommendations for public and private sector clients.',
                  },
                ].map(item => (
                  <div key={item.role} className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <div className="tl-date">{item.date}</div>
                      <div className="tl-role">{item.role}</div>
                      <div className="tl-org">{item.org}</div>
                      <div className="tl-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="cv-col-title">Education &amp; Certifications</div>
              <div className="timeline">
                {[
                  {
                    date: '2023',
                    role: 'Product Management Certificate',
                    org: 'PM School · Online',
                    desc: 'Advanced product management methodologies, metrics, and leadership.',
                  },
                  {
                    date: '2015 — 2019',
                    role: "Bachelor's Degree",
                    org: 'University · Nigeria',
                    desc: 'Graduated with honours. Focused on economics, research methods, and data analysis.',
                  },
                  {
                    date: '2022',
                    role: 'Google Data Analytics',
                    org: 'Google · Coursera',
                    desc: 'Data analysis, visualisation, and SQL fundamentals.',
                  },
                  {
                    date: '2021',
                    role: 'Agile & Scrum Certification',
                    org: 'Scrum Alliance',
                    desc: 'Certified ScrumMaster — agile delivery and sprint facilitation.',
                  },
                ].map(item => (
                  <div key={item.role} className="tl-item">
                    <div className="tl-dot" />
                    <div>
                      <div className="tl-date">{item.date}</div>
                      <div className="tl-role">{item.role}</div>
                      <div className="tl-org">{item.org}</div>
                      <div className="tl-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link href="/cv" className="btn btn-outline">Download full CV →</Link>
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ─────────────────────────────────────── */}
      <section className="section" id="blog">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="section-label">Writing</div>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Thoughts &amp; Insights</h2>
            </div>
            <Link href="/blog" className="btn btn-outline btn-sm">All posts →</Link>
          </div>

          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--clr-ink-3)', border: '1.5px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✍️</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.4rem' }}>No posts yet</div>
              <div style={{ fontSize: '0.875rem' }}>Check back soon — insights are on their way.</div>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                  <div className="blog-card-cover">
                    {post.cover ? (
                      <img src={post.cover} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span>{post.emoji}</span>
                    )}
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-card-tag">{post.tag}</div>
                    <div className="blog-card-title">{post.title}</div>
                    <div className="blog-card-excerpt">{post.excerpt}</div>
                    <div className="blog-card-meta">
                      <span>{formatDate(post.date)}</span>
                      <span>{post.readingTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────── */}
      <section className="section surface-bg" id="contact">
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <div className="section-label">Contact</div>
            <h2 className="section-title">Let&apos;s work together</h2>
            <p className="section-sub">Have a project, collaboration idea, or just want to say hello? I&apos;d love to hear from you.</p>
          </div>

          <div className="contact-grid">
            <div>
              <div className="contact-info">
                {[
                  { icon: '📧', label: 'Email', val: <a href="mailto:ainajonathanjoba@gmail.com">ainajonathanjoba@gmail.com</a> },
                  { icon: '📍', label: 'Location', val: 'Abuja, Nigeria' },
                  { icon: '🌐', label: 'Website', val: <a href="https://theryters.com" target="_blank" rel="noopener noreferrer">theryters.com</a> },
                ].map(item => (
                  <div key={item.label} className="contact-item">
                    <div className="contact-icon">{item.icon}</div>
                    <div>
                      <div className="contact-item-label">{item.label}</div>
                      <div className="contact-item-val">{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'LinkedIn', href: '#', icon: 'in' },
                  { label: 'Twitter/X', href: '#', icon: '𝕏' },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-pill">
                    <span>{s.icon}</span> {s.label}
                  </a>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-name">Jonathan Aina</div>
          <ul className="footer-links">
            <li><a href="/#about">About</a></li>
            <li><a href="/#experience">CV</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Aina. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
