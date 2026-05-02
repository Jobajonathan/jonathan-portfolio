'use client'

export default function ProfilePhoto() {
  return (
    <div className="about-photo-placeholder">
      <img
        src="/images/Jonathan.jpeg"
        alt="Jonathan Joba Aina"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-lg)' }}
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
      />
      <span style={{ position: 'relative', zIndex: 1, fontSize: '3.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'rgba(255,255,255,0.6)' }}>JA</span>
    </div>
  )
}
