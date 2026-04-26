'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Flights', href: '#', active: true },
  { label: 'Hotels', href: '#' },
  { label: 'Deals', href: '#' },
  { label: 'Flight Status', href: '/book/status' },
  { label: 'Support', href: '/book/support' },
]

export default function BookingNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100, width: '100%', height: 64,
      background: 'rgba(10,15,46,0.85)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
      boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.18)' : 'none',
      transition: 'box-shadow 0.3s',
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#00CFFF"/>
        </svg>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: 1 }}>
          AERO<span style={{ color: '#00CFFF' }}>FLIX</span>
        </span>
      </Link>

      {/* Center links (desktop) */}
      <ul style={{
        display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0,
      }} className="hidden md:flex">
        {NAV_LINKS.map(link => (
          <li key={link.label}>
            <a href={link.href} style={{
              color: link.active ? '#fff' : '#9CA3AF', fontSize: 14, fontWeight: 500,
              textDecoration: 'none', paddingBottom: 4,
              borderBottom: link.active ? '2px solid #00CFFF' : '2px solid transparent',
              transition: 'all 0.25s',
            }}
            onMouseEnter={e => { if (!link.active) (e.target as HTMLElement).style.borderBottom = '2px solid #00CFFF' }}
            onMouseLeave={e => { if (!link.active) (e.target as HTMLElement).style.borderBottom = '2px solid transparent' }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span className="hidden md:flex" style={{ color: '#9CA3AF', fontSize: 13, alignItems: 'center', gap: 4 }}>
          INR <span style={{ fontSize: 16 }}>🌐</span>
        </span>
        <span className="hidden md:block" style={{ color: '#9CA3AF', fontSize: 18, cursor: 'pointer' }}>🔔</span>
        <button className="hidden md:block" style={{
          background: 'transparent', border: '1px solid #fff', borderRadius: 50,
          color: '#fff', fontSize: 13, padding: '6px 18px', cursor: 'pointer',
        }}>Login</button>
        <button className="hidden md:block" style={{
          background: 'linear-gradient(135deg, #0057FF, #00CFFF)', border: 'none',
          borderRadius: 50, color: '#fff', fontSize: 13, fontWeight: 600,
          padding: '8px 20px', cursor: 'pointer',
        }}>Sign Up</button>

        {/* Hamburger (mobile) */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer',
        }}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden" style={{
          position: 'absolute', top: 64, left: 0, right: 0,
          background: 'rgba(10,15,46,0.97)', backdropFilter: 'blur(12px)',
          padding: '24px', display: 'flex', flexDirection: 'column', gap: 20,
        }}>
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} style={{
              color: link.active ? '#00CFFF' : '#fff', fontSize: 16, fontWeight: 500,
              textDecoration: 'none',
            }}>{link.label}</a>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button style={{
              background: 'transparent', border: '1px solid #fff', borderRadius: 50,
              color: '#fff', fontSize: 13, padding: '8px 20px', cursor: 'pointer', flex: 1,
            }}>Login</button>
            <button style={{
              background: 'linear-gradient(135deg, #0057FF, #00CFFF)', border: 'none',
              borderRadius: 50, color: '#fff', fontSize: 13, fontWeight: 600,
              padding: '8px 20px', cursor: 'pointer', flex: 1,
            }}>Sign Up</button>
          </div>
        </div>
      )}
    </nav>
  )
}
