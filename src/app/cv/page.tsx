import Navbar from '@/components/Navbar'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CV — Jonathan Joba Aina',
  description: 'Curriculum Vitae of Jonathan Joba Aina — Senior Product Manager, Project Manager & Researcher.',
}

const Section = ({ title }: { title: string }) => (
  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--clr-gold)', marginBottom: '1.25rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--clr-gold)' }}>
    {title}
  </div>
)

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
                <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', marginBottom: '0.3rem' }}>Jonathan Joba Aina</h1>
                <p style={{ color: 'var(--clr-gold)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                  Senior Product Manager · Project Manager · Researcher
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--clr-ink-3)' }}>
                  <span>📍 Abuja, Nigeria</span>
                  <a href="tel:+2347062057116" style={{ color: 'var(--clr-ink-3)' }}>📱 +234 706 205 7116</a>
                  <a href="mailto:ainajonathanjoba@gmail.com" style={{ color: 'var(--clr-ink-3)' }}>📧 ainajonathanjoba@gmail.com</a>
                  <a href="https://jonathan.theryters.com" style={{ color: 'var(--clr-ink-3)' }}>🌐 jonathan.theryters.com</a>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.6rem', fontSize: '0.8rem', color: 'var(--clr-ink-3)' }}>
                  <a href="https://x.com/JonathanJaina" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clr-ink-3)' }}>𝕏 @JonathanJaina</a>
                  <a href="http://instagram.com/jonathanjaina/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--clr-ink-3)' }}>📸 @jonathanjaina</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/" className="btn btn-outline btn-sm">← Back home</Link>
              </div>
            </div>
          </div>
        </div>

        {/* CV body */}
        <div className="container" style={{ maxWidth: 860, padding: '3rem 1.5rem 5rem' }}>

          {/* Summary */}
          <section style={{ marginBottom: '2.5rem' }}>
            <Section title="Professional Summary" />
            <p style={{ color: 'var(--clr-ink-2)', lineHeight: 1.75 }}>
              Product Manager and Project Manager with 7+ years of experience delivering digital payment
              and fintech products across Nigeria&apos;s financial ecosystem. Defined product roadmaps,
              authored Product Requirements Documents (PRDs), and led development teams through Agile
              sprints. Successfully deployed products handling over ₦1 billion in transactions and increased
              active users by 40%. Founder of Ryters Spot Limited and co-founder of Flogeros Impact Limited.
              Skilled in conducting user research, managing stakeholders, and tracking KPIs to ensure timely
              delivery and operational reliability.
            </p>
          </section>

          {/* Core Competencies */}
          <section style={{ marginBottom: '2.5rem' }}>
            <Section title="Core Competencies" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {[
                'Product Strategy', 'Roadmapping', 'PRD Authoring', 'OKR Setting',
                'Agile / Scrum', 'Waterfall', 'Risk Management', 'Budget Oversight',
                'Stakeholder Engagement', 'CBN Regulatory Compliance', 'PCI-DSS',
                'Payment Gateway Integration', 'Core Banking Systems', 'User Research',
                'KPI Dashboards', 'Vendor Management', 'Change Management', 'Resource Planning',
                'Process Automation', 'API Integrations',
              ].map(skill => (
                <span key={skill} style={{ background: 'var(--clr-surface)', border: '1.5px solid var(--clr-border)', borderRadius: '100px', padding: '4px 12px', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--clr-ink-2)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section style={{ marginBottom: '2.5rem' }}>
            <Section title="Professional Experience" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                {
                  date: 'February 2024 – Present',
                  role: 'Head of Product (Banking Aggregation)',
                  org: 'Moneta Technology · Abuja, Nigeria',
                  bullets: [
                    'Owned and executed the product roadmap for payment infrastructure solutions, delivering 5+ gateway integrations and expanding the super-agent network to cover all operational regions',
                    'Developed and executed go-to-market strategy generating ₦1B+ transaction value and 10K+ transaction volume within five months',
                    'Increased mobile banking adoption by 40% across three Microfinance Banks through targeted growth campaigns',
                    'Translated CBN regulations into actionable product requirements, implementing 20+ compliance checklists and workflows to ensure uninterrupted operations',
                    'Built and maintained KPI dashboards tracking transaction success rates, settlement timelines, and agent performance',
                    'Designed KPI management dashboard for bank staff performance tracking, increasing transparency and efficiency by over 57%',
                  ],
                },
                {
                  date: 'August 2023 – January 2024',
                  role: 'Project Lead / Product Manager',
                  org: 'Moneta Technology · Abuja, Nigeria',
                  bullets: [
                    'Managed full product lifecycle for two mobile banking applications with multi-channel payment capabilities',
                    'Launched marketplace application generating 1,000+ transactions within two months, exceeding revenue projections by 30%',
                    'Led PCI-DSS compliance initiatives and implemented payment security enhancements, reducing fraud incidents',
                    'Balanced customer experience optimisation with regulatory compliance through iterative Agile improvements',
                  ],
                },
                {
                  date: 'April 2021 – July 2023',
                  role: 'Product Owner / Project Manager',
                  org: 'Dreamlabs Nigeria Limited · Abuja, Nigeria',
                  bullets: [
                    'Championed E-Transcript Automation initiative processing 7,628 requests with 95% delivery success rate, reducing turnaround time by 50%',
                    'Presented a comprehensive business case to executive leadership resulting in full-scale digital transformation approval',
                    'Directed the transition from manual operations to a fully automated self-service platform',
                    'Instituted a digital service fee model that generated a sustainable revenue stream',
                    'Led POS rollout: merchant onboarding, payment processor integration, and field terminal activation across retail outlets',
                  ],
                },
                {
                  date: 'September 2018 – March 2021',
                  role: 'Associate Project Manager / Project Coordinator',
                  org: 'Dreamlabs Nigeria Limited · Abuja, Nigeria',
                  bullets: [
                    'Redesigned user experience workflows, increasing platform usability by 90%',
                    'Maintained 100% customer retention through iterative stakeholder management and needs analysis',
                    'Coordinated day-to-day project activities across multiple workstreams',
                    'Supported onboarding of new institutional clients, managing requirements intake and internal handoffs',
                  ],
                },
              ].map(job => (
                <div key={job.role}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.3rem' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.97rem' }}>{job.role}</span>
                      <div style={{ color: 'var(--clr-ink-3)', fontSize: '0.82rem', marginTop: '0.1rem' }}>{job.org}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--clr-gold)', whiteSpace: 'nowrap' }}>{job.date}</span>
                  </div>
                  <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem' }}>
                    {job.bullets.map(b => (
                      <li key={b} style={{ fontSize: '0.875rem', color: 'var(--clr-ink-2)', marginBottom: '0.35rem', lineHeight: 1.65 }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Volunteer / Founding Roles */}
          <section style={{ marginBottom: '2.5rem' }}>
            <Section title="Founding & Volunteer Roles" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                {
                  date: '2022 – Present',
                  role: 'Founder',
                  org: 'Ryters Spot Limited · Abuja, Nigeria',
                  bullets: [
                    'Founded and leads a specialist research, advisory, and digital transformation firm',
                    'Delivers EdTech, product management, and research engagements for organisations across Africa',
                  ],
                },
                {
                  date: 'Co-founder',
                  role: 'Co-founder',
                  org: 'Flogeros Impact Limited',
                  bullets: [
                    'Social impact organisation focused on community development and youth empowerment in Nigeria',
                  ],
                },
                {
                  date: 'January 2026 – Present',
                  role: 'Product Manager (Volunteer)',
                  org: 'SPARA Global',
                  bullets: [
                    'Coordinating development team across weekly sprint cycles; authored PRD covering 20+ functional requirements',
                    'Conducting product research for a platform targeting 500+ users',
                  ],
                },
                {
                  date: '2025 – Present',
                  role: 'Product Manager (Volunteer)',
                  org: 'Ghealead Trauma Recovery',
                  bullets: [
                    'Managing design and implementation of therapy platform supporting 50+ weekly clients',
                    'Directed 8+ Agile sprint cycles to ensure timely delivery',
                  ],
                },
                {
                  date: 'August 2025 – Present',
                  role: 'Product Manager (Volunteer)',
                  org: 'Femi Lazarus Digital Library',
                  bullets: [
                    'Delivered cross-functional digital library platform coordinating 4 developers',
                    'Authored comprehensive PRD covering 25+ user stories and system specifications',
                  ],
                },
              ].map(job => (
                <div key={job.role + job.org}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.3rem' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.95rem' }}>{job.role}</span>
                      <div style={{ color: 'var(--clr-ink-3)', fontSize: '0.82rem', marginTop: '0.1rem' }}>{job.org}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--clr-gold)', whiteSpace: 'nowrap' }}>{job.date}</span>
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
            <Section title="Education" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {[
                { date: '2024', degree: 'Professional Diploma in Product Management', school: 'MTF Institute' },
                { date: '2023', degree: 'Scrum Master Certification', school: 'Udemy' },
                { date: '2022', degree: 'PMP Exam Prep', school: 'Dexnova Consulting' },
                { date: '2012 – 2016', degree: 'B.A. Linguistics', school: 'University of Ilorin, Nigeria' },
              ].map(edu => (
                <div key={edu.degree} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--clr-ink)', fontSize: '0.95rem' }}>{edu.degree}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--clr-ink-3)' }}>{edu.school}</div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--clr-gold)', whiteSpace: 'nowrap' }}>{edu.date}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Tools */}
          <section>
            <Section title="Tools & Technologies" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Jira', 'Confluence', 'Figma', 'Notion', 'Asana', 'Slack', 'Microsoft Office', 'Google Workspace', 'Agile / Scrum', 'Waterfall', 'KPI Dashboards', 'PCI-DSS Frameworks', 'API Integrations', 'CBN Compliance Workflows', 'Core Banking Systems', 'Payment Gateway Platforms', 'Google Analytics', 'Excel / Sheets'].map(tool => (
                <span key={tool} style={{ background: 'var(--clr-surface)', border: '1.5px solid var(--clr-border)', borderRadius: '100px', padding: '4px 12px', fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--clr-ink-2)' }}>
                  {tool}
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
          <p className="footer-copy">&copy; {new Date().getFullYear()} Jonathan Joba Aina</p>
        </div>
      </footer>
    </>
  )
}
