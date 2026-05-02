import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ContactForm from '@/components/ContactForm'
import ProfilePhoto from '@/components/ProfilePhoto'
import { getAllPosts } from '@/lib/posts'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const CATEGORY_COLORS: Record<string, string> = {
  'Product Management': '#1B4332',
  'Project Management': '#1e40af',
  'Leadership': '#7c3aed',
  'Politics': '#b45309',
  'Writing & Research': '#0e7490',
  'Faith': '#be185d',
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
              <div className="hero-tag">Open to opportunities</div>
              <h1>
                Hi, I&apos;m <em>Jonathan.</em><br />
                I ship products, lead<br />
                projects &amp; solve hard problems.
              </h1>
              <p className="hero-sub">
                Senior Product Manager &amp; Researcher with 7+ years delivering fintech,
                EdTech, and digital transformation products across Nigeria.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-primary">Get in touch</a>
                <a href="#blog" className="btn btn-outline">Read my writing</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--clr-gold)', flexShrink: 0, background: 'var(--clr-navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem' }}>
                    JA
                  </div>
                  <div>
                    <div className="hero-card-name">Jonathan Joba Aina</div>
                    <div className="hero-card-title">Senior PM · Researcher</div>
                  </div>
                </div>
                <div className="hero-card-divider" />
                <div className="hero-skill-list">
                  {[
                    'Product Strategy & Roadmapping',
                    'Agile / Scrum Delivery',
                    'Fintech & Payment Systems',
                    'Digital Transformation',
                    'User Research & PRD Authoring',
                    'Stakeholder & Vendor Management',
                  ].map(s => (
                    <div key={s} className="hero-skill">
                      <div className="hero-skill-dot" />
                      {s}
                    </div>
                  ))}
                </div>
                <div className="hero-card-footer">
                  <span className="hero-badge">📍 Abuja, Nigeria</span>
                  <span className="hero-badge">7+ yrs exp</span>
                  <span className="hero-badge">₦1B+ delivered</span>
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
              <ProfilePhoto />
              <div className="about-stats">
                <div>
                  <div className="about-stat-num">7+</div>
                  <div className="about-stat-lbl">Years experience</div>
                </div>
                <div>
                  <div className="about-stat-num">₦1B+</div>
                  <div className="about-stat-lbl">Transactions delivered</div>
                </div>
                <div>
                  <div className="about-stat-num">73%</div>
                  <div className="about-stat-lbl">User growth driven</div>
                </div>
              </div>
            </div>

            <div>
              <div className="section-label">About me</div>
              <h2 className="section-title">Product strategist. Researcher at heart.</h2>
              <div className="about-body">
                <p>
                  I&apos;m Jonathan Joba Aina, a Senior Product Manager based in Abuja, Nigeria,
                  with 7+ years of experience delivering IT software, digital payment and fintech products across Nigeria&apos;s
                  financial ecosystem.
                </p>
                <p>
                  At Moneta Technology, I lead the product development and roadmap for Banking aggregation,
                  helping Microfinance Banks scale with technology. Under my product leadership, the platform
                  has delivered ₦1B+ in transaction value, onboarded different Microfinance Banks usisng different Core Banking Application (CBA), and grown
                  mobile banking adoption by 73%.
                </p>
                <p>
                  I&apos;m also the founder of{' '}
                  <a href="https://www.theryters.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clr-navy)', fontWeight: 600 }}>Ryters Spot Limited</a>
                  {' '}and co-founder of{' '}
                  <a href="https://www.flogeros.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clr-navy)', fontWeight: 600 }}>Flogeros Impact Limited</a>.
                  {' '}I believe great products are built at the intersection of clear thinking,
                  deep empathy, and disciplined execution.
                </p>
              </div>

              <div className="skills-grid">
                {[
                  { icon: '🧭', name: 'Product Management', desc: 'Roadmaps, PRDs, OKRs, sprint planning, KPI dashboards' },
                  { icon: '📐', name: 'Project Management', desc: 'Agile & Waterfall, risk management, vendor coordination' },
                  { icon: '🔬', name: 'Research', desc: 'User research, competitive analysis, market scoping' },
                  { icon: '💳', name: 'Fintech & Payments', desc: 'Payment gateways, CBN compliance, PCI-DSS, core banking' },
                  { icon: '⚡', name: 'Digital Transformation', desc: 'Process automation, legacy migration, change management' },
                  { icon: '🎓', name: 'EdTech', desc: 'E-Transcript systems, digital library platforms, learning tech' },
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
            <p className="section-sub">7+ years building and shipping digital products across fintech, EdTech &amp; advisory.</p>
          </div>

          <div className="cv-grid">
            <div>
              <div className="cv-col-title">Work Experience</div>
              <div className="timeline">
                {[
                  {
                    date: 'Feb 2024 – Present',
                    role: 'Head of Product (Banking Aggregation)',
                    org: 'Moneta Technology · Abuja',
                    desc: 'Worked with multiple Microfinance Banks to scale their digital financial services leading to increased customer trust, higher usage of digital channels, and measurable growth in revenue and market presence. Built KPI dashboards and automated loan application for Microfinance Banks.',
                  },
                  {
                    date: 'Aug 2023 – Jan 2024',
                    role: 'Product Manager',
                    org: 'Moneta Technology · Abuja',
                    desc: 'Managed full product lifecycle for two mobile banking apps. Launched a marketplace generating 1,000+ transactions in two months, exceeding revenue projections by 30%. Led PCI-DSS compliance initiatives.',
                  },
                  {
                    date: 'Apr 2021 – Jul 2023',
                    role: 'Product Owner',
                    org: 'Dreamlabs Nigeria Limited · Abuja',
                    desc: 'Led E-Transcript Automation processing 7,628 requests with 95% delivery success, reducing turnaround time by 50%. Directed transition from manual ops to fully automated self-service platform.',
                  },
                  {
                    date: 'Sep 2018 – Mar 2021',
                    role: 'Associate Project Manager',
                    org: 'Dreamlabs Nigeria Limited · Abuja',
                    desc: 'Redesigned UX workflows increasing platform usability by 90%. Maintained 100% customer retention through iterative stakeholder management.',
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

            <div>
              <div className="cv-col-title">Education &amp; Certifications</div>
              <div className="timeline">
                {[
                  {
                    date: '2024',
                    role: 'Professional Diploma in Product Management',
                    org: 'MTF Institute',
                    desc: 'Advanced product strategy, metrics, and leadership.',
                  },
                  {
                    date: '2023',
                    role: 'Scrum Master Certification',
                    org: 'Udemy',
                    desc: 'Agile delivery, sprint facilitation, and Scrum framework mastery.',
                  },
                  {
                    date: '2022',
                    role: 'PMP Exam Prep',
                    org: 'Dexnova Consulting',
                    desc: 'Project management professional fundamentals and practice.',
                  },
                  {
                    date: '2012 – 2016',
                    role: 'B.A. Linguistics',
                    org: 'University of Ilorin',
                    desc: 'Bachelor\'s degree with focus on language, communication and analysis.',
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

              <div style={{ marginTop: '2rem' }}>
                <div className="cv-col-title">Volunteer &amp; Founding Roles</div>
                <div className="timeline">
                  {[
                    {
                      date: '2021 – Present',
                      role: 'Founder',
                      org: 'Ryters Spot Limited',
                      desc: 'Research, advisory, and digital transformation services for organisations across Africa.',
                    },
                    {
                      date: '2021 – Present',
                      role: 'Co-founder',
                      org: 'Flogeros Impact Limited',
                      desc: 'Social impact organisation focused on community development and youth empowerment.',
                    },
                    {
                      date: 'Jan 2026 – Present',
                      role: 'Product Manager (Volunteer)',
                      org: 'SPARA Global',
                      desc: 'Leading product roadmap execution and PRD authoring for a 500+ user platform.',
                    },
                    {
                      date: '2025 – Present',
                      role: 'Product Manager (Volunteer)',
                      org: 'Ghealead Trauma Recovery',
                      desc: 'Managing design and implementation of therapy platform supporting 50+ weekly clients.',
                    },
                    {
                      date: 'Aug 2025 – Present',
                      role: 'Product Manager (Volunteer)',
                      org: 'Femi Lazarus Digital Library',
                      desc: 'Delivered cross-functional digital library platform; authored PRD covering 25+ user stories.',
                    },
                  ].map(item => (
                    <div key={item.role + item.org} className="tl-item">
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
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link href="/cv" className="btn btn-outline">View full CV →</Link>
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

          {/* Category pills */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {['Product Management', 'Project Management', 'Leadership', 'Politics', 'Writing & Research', 'Faith'].map(cat => (
              <Link key={cat} href={`/blog?category=${encodeURIComponent(cat)}`}
                style={{ padding: '5px 14px', borderRadius: '100px', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', fontWeight: 700, border: `1.5px solid ${CATEGORY_COLORS[cat] || 'var(--clr-border)'}`, color: CATEGORY_COLORS[cat] || 'var(--clr-ink-3)', background: `${CATEGORY_COLORS[cat]}12` || 'transparent', textDecoration: 'none', transition: 'all 0.15s' }}>
                {cat}
              </Link>
            ))}
          </div>

          {posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--clr-ink-3)', border: '1.5px dashed var(--clr-border)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✍️</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.4rem' }}>No posts yet</div>
              <div style={{ fontSize: '0.875rem' }}>Insights are on the way.</div>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
                  <div className="blog-card-cover" style={{ background: `linear-gradient(135deg, ${CATEGORY_COLORS[post.category] || 'var(--clr-navy)'} 0%, ${CATEGORY_COLORS[post.category] || 'var(--clr-navy)'}99 100%)` }}>
                    {post.cover ? (
                      <img src={post.cover} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span>{post.emoji}</span>
                    )}
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-card-tag" style={{ color: CATEGORY_COLORS[post.category] || 'var(--clr-gold)' }}>{post.category}</div>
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
            <p className="section-sub">Have a project, collaboration idea, or want to connect? I&apos;d love to hear from you.</p>
          </div>

          <div className="contact-grid">
            <div>
              <div className="contact-info">
                {[
                  { icon: '📧', label: 'Email', val: <a href="mailto:ainajonathanjoba@gmail.com">ainajonathanjoba@gmail.com</a> },
                  { icon: '📱', label: 'Phone', val: <a href="tel:+2347062057116">+234 706 205 7116</a> },
                  { icon: '📍', label: 'Location', val: 'Abuja, Nigeria' },
                  { icon: '🌐', label: 'Company', val: <a href="https://theryters.com" target="_blank" rel="noopener noreferrer">theryters.com (Ryters Spot)</a> },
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
                <a href="https://x.com/JonathanJaina" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <span>𝕏</span> Twitter / X
                </a>
                <a href="http://instagram.com/jonathanjaina/" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <span>📸</span> Instagram
                </a>
                <a href="https://linkedin.com/in/jonathanaina" target="_blank" rel="noopener noreferrer" className="social-pill">
                  <span>in</span> LinkedIn
                </a>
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
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Joba Aina. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
