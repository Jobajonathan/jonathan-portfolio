'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav className="nav" style={{ boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.07)' : 'none' }}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
            Jonathan <span>Aina</span>
          </Link>

          <ul className="nav-links">
            <li><a href="/#about">About</a></li>
            <li><a href="/#experience">Experience</a></li>
            <li><Link href="/blog">Writing</Link></li>
            <li><Link href="/cv">CV</Link></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>

          <button
            className="nav-hamburger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span style={{ transform: open ? 'rotate(45deg) translate(4px, 5px)' : 'none' }} />
            <span style={{ opacity: open ? 0 : 1, transform: open ? 'scaleX(0)' : 'none' }} />
            <span style={{ transform: open ? 'rotate(-45deg) translate(4px, -5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      <div className={`nav-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>
        <a href="/#experience" onClick={() => setOpen(false)}>Experience</a>
        <Link href="/blog" onClick={() => setOpen(false)}>Writing</Link>
        <Link href="/cv" onClick={() => setOpen(false)}>CV</Link>
        <a href="/#contact" onClick={() => setOpen(false)}>Contact</a>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <a href="https://x.com/JonathanJaina" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>𝕏 Twitter</a>
          <a href="http://instagram.com/jonathanjaina/" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>Instagram</a>
        </div>
      </div>
    </>
  )
}
