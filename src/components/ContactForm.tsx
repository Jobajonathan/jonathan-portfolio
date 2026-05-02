'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  function set(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-form" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 280, gap: '0.75rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem' }}>✉️</div>
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--clr-ink)' }}>Message sent!</div>
        <div style={{ color: 'var(--clr-ink-3)', fontSize: '0.875rem' }}>Thanks for reaching out. I&apos;ll get back to you soon.</div>
        <button onClick={() => setStatus('idle')} className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>Send another</button>
      </div>
    )
  }

  return (
    <div className="contact-form">
      <h3 style={{ marginBottom: '1.25rem', fontSize: '1rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>Send a message</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="cf-name">Name</label>
            <input
              id="cf-name"
              type="text"
              className="form-input"
              placeholder="Your name"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="cf-email">Email</label>
            <input
              id="cf-email"
              type="email"
              className="form-input"
              placeholder="your@email.com"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="cf-subject">Subject</label>
          <input
            id="cf-subject"
            type="text"
            className="form-input"
            placeholder="What's this about?"
            value={form.subject}
            onChange={e => set('subject', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="cf-message">Message</label>
          <textarea
            id="cf-message"
            className="form-input"
            placeholder="Tell me about your project or idea..."
            value={form.message}
            onChange={e => set('message', e.target.value)}
            required
          />
        </div>
        {status === 'error' && (
          <p style={{ fontSize: '0.8rem', color: '#dc2626', marginBottom: '0.75rem' }}>
            Something went wrong. Try emailing directly at ainajonathanjoba@gmail.com
          </p>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message →'}
        </button>
      </form>
    </div>
  )
}
