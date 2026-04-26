'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/AuthContext'

export default function BookingNav() {
  const { user, profile, signOut, loading } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  const avatar = profile?.avatar_url
  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'

  const navLinks = [
    { label: 'Flights', href: '/book' },
    { label: 'Deals', href: '/book/deals' },
    { label: 'Destinations', href: '/book/destinations' },
    { label: 'Support', href: '#' },
  ]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100, width: '100%', height: 64,
      background: 'rgba(10,15,46,0.92)', backdropFilter: 'blur(14px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.25)' : 'none',
      transition: 'box-shadow 0.3s', borderBottom: '1px solid rgba(0,180,216,0.1)',
    }}>
      <Link href="/book" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#00B4D8"/>
        </svg>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: 0.5 }}>
          AERO<span style={{ color: '#00B4D8' }}>FLIX</span>
        </span>
      </Link>

      <ul style={{ display: 'flex', gap: 28, listStyle: 'none', margin: 0, padding: 0 }} className="hidden md:flex">
        {navLinks.map(l => (
          <li key={l.label}>
            <Link href={l.href} style={{
              color: '#ccc', fontSize: 14, fontWeight: 500, textDecoration: 'none',
              transition: 'color 0.25s',
            }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = '#00B4D8'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = '#ccc'}
            >{l.label}</Link>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {!loading && !user ? (
          <>
            <Link href="/book/login" className="hidden md:block" style={{
              padding: '7px 20px', borderRadius: 50, border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff', fontSize: 13, fontWeight: 500, textDecoration: 'none',
              transition: 'all 0.25s',
            }}>Login</Link>
            <Link href="/book/login" className="hidden md:block" style={{
              padding: '8px 22px', borderRadius: 50, border: 'none',
              background: 'linear-gradient(135deg, #0057FF, #00B4D8)',
              color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none',
            }}>Sign Up</Link>
          </>
        ) : !loading && user ? (
          <div style={{ position: 'relative' }}>
            <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{
              display: 'flex', alignItems: 'center', gap: 8, background: 'none',
              border: 'none', cursor: 'pointer', color: '#fff',
            }}>
              {avatar ? (
                <img src={avatar} alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#0057FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, color: '#fff' }}>{initials}</div>
              )}
              <span className="hidden md:block" style={{ fontSize: 13 }}>{profile?.full_name || 'User'}</span>
              <span style={{ fontSize: 10 }}>▼</span>
            </button>
            {dropdownOpen && (
              <div style={{
                position: 'absolute', top: 44, right: 0, background: '#fff', borderRadius: 12,
                boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minWidth: 180, overflow: 'hidden', zIndex: 200,
              }}>
                <Link href="/book/profile" onClick={() => setDropdownOpen(false)} style={{ display: 'block', padding: '12px 16px', color: '#1A1A2E', fontSize: 14, textDecoration: 'none', borderBottom: '1px solid #f0f0f0' }}>👤 Profile</Link>
                <Link href="/book/my-bookings" onClick={() => setDropdownOpen(false)} style={{ display: 'block', padding: '12px 16px', color: '#1A1A2E', fontSize: 14, textDecoration: 'none', borderBottom: '1px solid #f0f0f0' }}>🎫 My Bookings</Link>
                <button onClick={() => { signOut(); setDropdownOpen(false) }} style={{ display: 'block', width: '100%', padding: '12px 16px', color: '#FF4C4C', fontSize: 14, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>🚪 Logout</button>
              </div>
            )}
          </div>
        ) : null}

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer',
        }}>{menuOpen ? '✕' : '☰'}</button>
      </div>

      {menuOpen && (
        <div className="md:hidden" style={{
          position: 'absolute', top: 64, left: 0, right: 0,
          background: 'rgba(10,15,46,0.97)', backdropFilter: 'blur(12px)',
          padding: 20, display: 'flex', flexDirection: 'column', gap: 16, zIndex: 100,
        }}>
          {navLinks.map(l => (
            <Link key={l.label} href={l.href} onClick={() => setMenuOpen(false)} style={{ color: '#fff', fontSize: 15, textDecoration: 'none' }}>{l.label}</Link>
          ))}
          {!user ? (
            <Link href="/book/login" onClick={() => setMenuOpen(false)} style={{
              padding: '10px 0', color: '#00B4D8', fontSize: 15, textDecoration: 'none', fontWeight: 600,
            }}>Login / Sign Up</Link>
          ) : (
            <>
              <Link href="/book/my-bookings" onClick={() => setMenuOpen(false)} style={{ color: '#fff', fontSize: 15, textDecoration: 'none' }}>My Bookings</Link>
              <button onClick={() => { signOut(); setMenuOpen(false) }} style={{ background: 'none', border: 'none', color: '#FF4C4C', fontSize: 15, cursor: 'pointer', textAlign: 'left' }}>Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
