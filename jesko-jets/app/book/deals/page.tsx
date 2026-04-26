'use client'
import { useState, useEffect } from 'react'

const DEALS = [
  { id: 1, title: '🔥 Flat ₹500 OFF on Domestic Flights', desc: 'Use code AERODOM500. Valid on all domestic routes.', code: 'AERODOM500', color: '#0057FF', expires: 'May 15, 2026' },
  { id: 2, title: '✈️ 15% OFF International Flights', desc: 'Up to ₹3,000 off. Use code AEROFLY15.', code: 'AEROFLY15', color: '#00B4D8', expires: 'Apr 30, 2026' },
  { id: 3, title: '🎓 Student Special — Extra 10% OFF', desc: 'Verify with student ID. Code: AEROSTUDENT.', code: 'AEROSTUDENT', color: '#059669', expires: 'Jun 30, 2026' },
  { id: 4, title: '💳 HDFC Card Offer — ₹750 OFF', desc: 'Pay with HDFC credit card. Auto-applied.', code: 'HDFC750', color: '#D97706', expires: 'May 31, 2026' },
  { id: 5, title: '🌟 First Booking — Flat ₹300 OFF', desc: 'New to AEROFLIX? Enjoy first-time discount.', code: 'AEROFIRST', color: '#7C3AED', expires: 'Dec 31, 2026' },
]

export default function DealsPage() {
  const [copied, setCopied] = useState<string | null>(null)
  const [countdown, setCountdown] = useState({ h: 5, m: 23, s: 47 })

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) return { h: 5, m: 23, s: 47 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>
      {/* Flash Sale Banner */}
      <div style={{ background: 'linear-gradient(135deg, #0057FF, #00B4D8)', borderRadius: 20, padding: '32px 28px', marginBottom: 32, textAlign: 'center', color: '#fff' }}>
        <p style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 8, opacity: 0.8 }}>⚡ Flash Sale</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Up to 40% OFF All Flights!</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          {[{ l: 'HRS', v: countdown.h }, { l: 'MIN', v: countdown.m }, { l: 'SEC', v: countdown.s }].map(u => (
            <div key={u.l} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 18px', minWidth: 60 }}>
              <div style={{ fontSize: 24, fontWeight: 700 }}>{String(u.v).padStart(2, '0')}</div>
              <div style={{ fontSize: 10, opacity: 0.7 }}>{u.l}</div>
            </div>
          ))}
        </div>
      </div>

      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 24 }}>Deals & Offers ✈️</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {DEALS.map(d => (
          <div key={d.id} style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', transition: 'all 0.25s' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
          >
            <div style={{ height: 4, background: d.color }} />
            <div style={{ padding: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E', marginBottom: 8 }}>{d.title}</h3>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>{d.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ padding: '6px 14px', borderRadius: 8, border: '1px dashed #D1D5DB', fontSize: 13, fontWeight: 600, color: '#1A1A2E', letterSpacing: 1 }}>{d.code}</span>
                  <button onClick={() => { navigator.clipboard.writeText(d.code); setCopied(d.code); setTimeout(() => setCopied(null), 2000) }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: copied === d.code ? '#00C48C' : '#6B7280' }}>
                    {copied === d.code ? '✓' : '📋'}
                  </button>
                </div>
                <span style={{ fontSize: 11, color: '#9CA3AF' }}>Expires {d.expires}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
