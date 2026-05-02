import Navbar from '@/components/Navbar'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CV — Jonathan Aina',
  description: 'Curriculum Vitae of Jonathan Aina — Product Manager & Researcher.',
}

export default function CVPage() {
  return (
    <>
      <Navbar />

      <div style={{ paddingTop: 68 }}>
        {/* Header */}
        <div style={{ background: 'linear-gradient(165deg, #f8f9fb 60%, #fef9ee 100%)', padding: '3rem 0 2.5rem', borderBottom: '1px solid var(--clr-border)' }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', marginBottom: '0.4rem' }}>Jonathan Aina</h1>
                <p style={{ color: 'var(--clr-gold)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>Product Manager &amp; Researcher</p>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--clr-ink-3)' }}>
                  <span>📍 Abuja, Nigeria</span>
                  <a href="mailto:ainajonathanjoba@gmail.com" style={{ color: 'var(--clr-ink-3)' }}>📧 ainajonathanjoba@gmail.com</a>
                  <a href="https://jonathan.theryters.com" style={{ color: 'var(--clr-ink-3)' }}>🌐 jonathan.theryters.com</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a href="/jonathan-aina-cv.pdf" download className="btn btn-gold btn-sm">⬇ Download PDF</a>
                <Link href="/" className="btn btn-outline btn-sm">← Back</Link>
              </div>
            </div>
          </div>
        </div>

        {/* CV body */}
        <div className="container" style={{ maxWidth: 860, padding: '3rem 1.5rem 5rem' }}>

          {/* Summary */}
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
              Professional Summary
            </div>
            <p style={{ color: 'var(--clr-ink-2)', lineHeight: 1.75 }}>
              Strategic Product Manager and Researcher with 5+ years of experience building and scaling digital products across technology,
              education, and advisory sectors. Co-founder of Ryters Spot Limited, where I lead digital transformation engagements, EdTech
              initiatives, and research projects for clients across Africa. Adept at translating complex user needs into clear product
              requirements, aligning stakeholders, and driving measurable outcomes.
            </p>
          </section>

          {/* Experience */}
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '1.25rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
              Work Experience
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {[
                {
                  date: '2022 – Present',
                  role: 'Co-Founder & Product Lead',
                  org: 'Ryters Spot Limited',
                  location: 'Abuja, Nigeria',
                  bullets: [
                    'Lead product strategy and roadmapping for digital transformation and EdTech client engagements',
                    'Manage end-to-end delivery of research and advisory projects for 20+ clients across Africa',
                    'Built and launched theryters.com — a full-stack Next.js client portal with Supabase backend',
                    'Established research methodology frameworks adopted across all client projects',
                    'Grew the business from 0 to 20+ active clients in under 2 years',
                  ],
                },
                {
                  date: '2020 – 2022',
                  role: 'Product Manager',
                  org: 'Technology Company',
                  location: 'Remote',
                  bullets: [
                    'Owned the product roadmap for a SaaS platform serving 5,000+ users',
                    'Ran quarterly user research cycles — interviews, surveys, usability testing',
                    'Shipped 3 major feature releases that improved monthly active user retention by 30%',
                    'Facilitated weekly sprint planning and backlog grooming sessions with engineering team',
                  ],
                },
                {
                  date: '2018 – 2020',
                  role: 'Research Analyst',
                  org: 'Management Consulting Firm',
                  location: 'Lagos, Nigeria',
                  bullets: [
                    'Delivered market research, competitive analysis, and policy briefs for 10+ clients',
                    'Led stakeholder interviews and focus groups across public and private sector engagements',
                    'Prepared executive-level presentations and strategy recommendations',
                  ],
                },
              ].map(job => (
                <div key={job.role}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.25rem' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.97rem' }}>{job.role}</span>
                      <span style={{ color: 'var(--clr-ink-3)', fontSize: '0.85rem', marginLeft: '0.5rem' }}>· {job.org} · {job.location}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--clr-gold)' }}>{job.date}</span>
                  </div>
                  <ul style={{ paddingLeft: '1.25rem', marginTop: '0.4rem' }}>
                    {job.bullets.map(b => (
                      <li key={b} style={{ fontSize: '0.875rem', color: 'var(--clr-ink-2)', marginBottom: '0.3rem', lineHeight: 1.65 }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '1.25rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
              Education
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { date: '2015 – 2019', degree: "Bachelor's Degree", school: 'Nigerian University', note: 'Second Class Upper Honours' },
              ].map(edu => (
                <div key={edu.degree} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.95rem' }}>{edu.degree}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--clr-ink-3)' }}>{edu.school} · {edu.note}</div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--clr-gold)' }}>{edu.date}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '1.25rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
              Certifications
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.75rem' }}>
              {[
                { name: 'Product Management Certificate', issuer: 'PM School', year: '2023' },
                { name: 'Google Data Analytics', issuer: 'Google / Coursera', year: '2022' },
                { name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', year: '2021' },
                { name: 'Digital Marketing Fundamentals', issuer: 'Google', year: '2020' },
              ].map(cert => (
                <div key={cert.name} style={{ background: 'var(--clr-surface)', border: '1.5px solid var(--clr-border)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.875rem', color: 'var(--clr-ink)', marginBottom: '0.2rem' }}>{cert.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--clr-ink-3)' }}>{cert.issuer} · {cert.year}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '1.25rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
              Skills &amp; Tools
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {[
                'Product Strategy', 'Roadmapping', 'OKR Setting', 'User Research', 'Usability Testing',
                'Data Analysis', 'SQL', 'Figma', 'Agile/Scrum', 'Stakeholder Management',
                'Digital Transformation', 'EdTech', 'Next.js', 'Supabase', 'Notion', 'Jira', 'Miro',
                'Google Analytics', 'PowerPoint', 'Excel',
              ].map(skill => (
                <span key={skill} style={{ background: 'var(--clr-surface)', border: '1.5px solid var(--clr-border)', borderRadius: '100px', padding: '4px 12px', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--clr-ink-2)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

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
