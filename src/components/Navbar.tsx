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

  // Lock body scroll when drawer open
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
            <li><a href="/#blog">Writing</a></li>
            <li><a href="/#contact">Contact</a></li>
            <li>
              <a href="/blog" className="btn btn-outline btn-sm nav-cta">Blog</a>
            </li>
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
        <a href="/#blog" onClick={() => setOpen(false)}>Writing</a>
        <a href="/#contact" onClick={() => setOpen(false)}>Contact</a>
        <Link href="/blog" onClick={() => setOpen(false)} style={{ marginTop: '1rem', color: 'var(--clr-gold)' }}>Blog →</Link>
        <Link href="/cv" onClick={() => setOpen(false)} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginTop: '0.25rem' }}>Download CV</Link>
      </div>
    </>
  )
}
