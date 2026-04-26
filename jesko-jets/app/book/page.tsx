'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AlertBanner from '@/components/booking/AlertBanner'
import ReviewsSection from '@/components/booking/ReviewsSection'
import { useAuth } from '@/lib/AuthContext'

const AIRPORTS = [
  { city: 'Delhi', code: 'DEL' }, { city: 'Mumbai', code: 'BOM' },
  { city: 'Bengaluru', code: 'BLR' }, { city: 'Chennai', code: 'MAA' },
  { city: 'Hyderabad', code: 'HYD' }, { city: 'Kolkata', code: 'CCU' },
  { city: 'Goa', code: 'GOI' }, { city: 'Dubai', code: 'DXB' },
  { city: 'London', code: 'LHR' }, { city: 'Singapore', code: 'SIN' },
  { city: 'Bangkok', code: 'BKK' }, { city: 'Jaipur', code: 'JAI' },
]

const TRENDING = [
  { city: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=75', price: 3299 },
  { city: 'Dubai', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=75', price: 12500 },
  { city: 'Bangkok', img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=75', price: 9800 },
  { city: 'London', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=75', price: 32000 },
  { city: 'Singapore', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&q=75', price: 15500 },
]

export default function BookHomePage() {
  const router = useRouter()
  const { user, profile } = useAuth()
  const [tripType, setTripType] = useState('one-way')
  const [from, setFrom] = useState('Delhi')
  const [to, setTo] = useState('')
  const [depDate, setDepDate] = useState('2026-04-26')
  const [retDate, setRetDate] = useState('')
  const [travellers, setTravellers] = useState(1)
  const [cabin, setCabin] = useState('economy')
  const [fare, setFare] = useState('Regular')
  const [fromSugg, setFromSugg] = useState(false)
  const [toSugg, setToSugg] = useState(false)

  const handleSearch = () => {
    const params = new URLSearchParams({ from, to: to || 'Bengaluru', dep: depDate, ret: retDate, trav: String(travellers), cabin, trip: tripType })
    router.push(`/book/search?${params.toString()}`)
  }

  const filteredAirports = (q: string) => AIRPORTS.filter(a => a.city.toLowerCase().includes(q.toLowerCase()) || a.code.toLowerCase().includes(q.toLowerCase()))

  const inputBox: React.CSSProperties = { padding: 14, border: '1px solid #E5E7EB', borderRadius: 12, background: '#fff', flex: '1 1 160px', position: 'relative' }
  const label: React.CSSProperties = { fontSize: 11, color: '#6B7280', marginBottom: 4, display: 'block', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }
  const inputField: React.CSSProperties = { width: '100%', fontSize: 16, fontWeight: 600, color: '#1A1A2E', border: 'none', outline: 'none', background: 'transparent' }

  return (
    <div>
      <AlertBanner />

      {/* HERO */}
      <section style={{
        minHeight: 480, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '52px 16px 72px',
        background: `linear-gradient(to bottom, rgba(6,9,26,0.25), rgba(6,9,26,0.88)), url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1600&q=80') center/cover no-repeat`,
      }}>
        {user && (
          <div style={{ background: 'rgba(0,180,216,0.15)', backdropFilter: 'blur(8px)', padding: '6px 16px', borderRadius: 50, marginBottom: 16, border: '1px solid rgba(0,180,216,0.3)', color: '#00B4D8', fontSize: 13, fontWeight: 600 }}>
            Welcome back, {profile?.full_name?.split(' ')[0] || user.email?.split('@')[0]}! 👋
          </div>
        )}
        <h1 style={{ color: '#fff', fontSize: 44, fontWeight: 700, textAlign: 'center', margin: '0 0 8px' }}>Where will you fly next?</h1>
        <p style={{ color: '#9CA3AF', fontSize: 16, textAlign: 'center', marginBottom: 28 }}>Search 500+ airlines. Best fares. Zero hidden fees.</p>

        {/* SEARCH CARD */}
        <div style={{ background: '#fff', borderRadius: 20, maxWidth: 960, width: '100%', padding: '28px 28px 20px', boxShadow: '0 16px 48px rgba(0,0,0,0.18)' }}>
          {/* Trip type */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {['One Way', 'Round Trip', 'Multi-City'].map(t => {
              const v = t.toLowerCase().replace(/\s/g, '-')
              return <button key={t} onClick={() => setTripType(v)} style={{ padding: '7px 18px', borderRadius: 50, fontSize: 13, fontWeight: 500, border: tripType === v ? 'none' : '1px solid #D1D5DB', background: tripType === v ? '#0057FF' : 'transparent', color: tripType === v ? '#fff' : '#6B7280', cursor: 'pointer' }}>{t}</button>
            })}
          </div>

          {/* Inputs */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
            {/* FROM */}
            <div style={inputBox}>
              <span style={label}>From</span>
              <input value={from} onChange={e => { setFrom(e.target.value); setFromSugg(true) }} onFocus={() => setFromSugg(true)} onBlur={() => setTimeout(() => setFromSugg(false), 200)} style={inputField} placeholder="City or airport" />
              {fromSugg && from && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', borderRadius: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.1)', zIndex: 50, maxHeight: 200, overflowY: 'auto' }}>
                  {filteredAirports(from).map(a => (
                    <div key={a.code} onMouseDown={() => { setFrom(a.city); setFromSugg(false) }} style={{ padding: '10px 14px', cursor: 'pointer', fontSize: 14, color: '#1A1A2E', borderBottom: '1px solid #f5f5f5' }}>
                      {a.city} <span style={{ color: '#6B7280', fontSize: 12 }}>({a.code})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* TO */}
            <div style={inputBox}>
              <span style={label}>To</span>
              <input value={to} onChange={e => { setTo(e.target.value); setToSugg(true) }} onFocus={() => setToSugg(true)} onBlur={() => setTimeout(() => setToSugg(false), 200)} style={inputField} placeholder="Where to?" />
              {toSugg && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', borderRadius: 10, boxShadow: '0 4px 16px rgba(0,0,0,0.1)', zIndex: 50, maxHeight: 200, overflowY: 'auto' }}>
                  {filteredAirports(to || '').map(a => (
                    <div key={a.code} onMouseDown={() => { setTo(a.city); setToSugg(false) }} style={{ padding: '10px 14px', cursor: 'pointer', fontSize: 14, color: '#1A1A2E', borderBottom: '1px solid #f5f5f5' }}>
                      {a.city} <span style={{ color: '#6B7280', fontSize: 12 }}>({a.code})</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DATE */}
            <div style={{ ...inputBox, flex: '1 1 130px' }}>
              <span style={label}>Departure</span>
              <input type="date" value={depDate} onChange={e => setDepDate(e.target.value)} style={{ ...inputField, fontSize: 15 }} />
            </div>

            {tripType === 'round-trip' && (
              <div style={{ ...inputBox, flex: '1 1 130px' }}>
                <span style={label}>Return</span>
                <input type="date" value={retDate} onChange={e => setRetDate(e.target.value)} style={{ ...inputField, fontSize: 15 }} />
              </div>
            )}

            {/* TRAVELLERS */}
            <div style={{ ...inputBox, flex: '1 1 120px' }}>
              <span style={label}>Travellers & Class</span>
              <select value={`${travellers}-${cabin}`} onChange={e => { const [t, c] = e.target.value.split('-'); setTravellers(Number(t)); setCabin(c) }}
                style={{ ...inputField, fontSize: 14, cursor: 'pointer' }}>
                {[1,2,3,4,5,6].map(n => ['economy','business'].map(c => (
                  <option key={`${n}-${c}`} value={`${n}-${c}`}>{n} Traveller{n > 1 ? 's' : ''} · {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                )))}
              </select>
            </div>
          </div>

          {/* Special fares */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap', overflowX: 'auto' }}>
            {['Regular', 'Student', 'Armed Forces', 'Senior Citizen', 'Doctor / Nurse'].map(f => (
              <button key={f} onClick={() => setFare(f)} style={{ padding: '5px 14px', borderRadius: 50, fontSize: 12, border: fare === f ? 'none' : '1px solid #D1D5DB', background: fare === f ? '#0057FF' : 'transparent', color: fare === f ? '#fff' : '#6B7280', cursor: 'pointer', whiteSpace: 'nowrap' }}>{f}</button>
            ))}
          </div>

          {/* Search button */}
          <button onClick={handleSearch} style={{
            width: '100%', height: 54, borderRadius: 14, border: 'none',
            background: 'linear-gradient(135deg, #0057FF, #00B4D8)',
            color: '#fff', fontSize: 17, fontWeight: 700, cursor: 'pointer', transition: 'all 0.25s',
          }}
            onMouseEnter={e => { (e.target as HTMLElement).style.transform = 'scale(1.005)'; (e.target as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,87,255,0.4)' }}
            onMouseLeave={e => { (e.target as HTMLElement).style.transform = 'scale(1)'; (e.target as HTMLElement).style.boxShadow = 'none' }}
          >🔍&nbsp; SEARCH FLIGHTS</button>
        </div>

        {/* Trust stats */}
        <div style={{ display: 'flex', gap: 24, marginTop: 28, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[{ i: '✈️', t: '500+ Airlines' }, { i: '🌍', t: '190+ Countries' }, { i: '💰', t: 'Best Price Guarantee' }, { i: '⭐', t: '4.8 / 5 (2M+ Reviews)' }].map(s => (
            <span key={s.t} style={{ color: '#fff', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: '#00B4D8' }}>{s.i}</span> {s.t}</span>
          ))}
        </div>
      </section>

      {/* TRENDING DESTINATIONS */}
      <section style={{ padding: '48px 24px', background: '#F8FAFF', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 24 }}>Trending Destinations ✈️</h2>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
          {TRENDING.map(d => (
            <div key={d.city} onClick={() => { setTo(d.city); window.scrollTo({ top: 0, behavior: 'smooth' }) }} style={{
              minWidth: 200, borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)', transition: 'transform 0.25s', flexShrink: 0,
            }}
              onMouseEnter={e => (e.currentTarget).style.transform = 'translateY(-4px)'}
              onMouseLeave={e => (e.currentTarget).style.transform = 'translateY(0)'}
            >
              <img src={d.img} alt={d.city} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
              <div style={{ padding: '12px 16px', background: '#fff' }}>
                <p style={{ fontWeight: 600, color: '#1A1A2E', fontSize: 15 }}>{d.city}</p>
                <p style={{ color: '#0057FF', fontSize: 13, fontWeight: 600 }}>from ₹{d.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Airline logos */}
      <section style={{ padding: '32px 24px', textAlign: 'center' }}>
        <p style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 16 }}>Trusted by top airlines</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap', opacity: 0.6 }}>
          {['IndiGo', 'Air India', 'Vistara', 'SpiceJet', 'Akasa', 'GoFirst'].map(a => (
            <span key={a} style={{ fontSize: 15, fontWeight: 600, color: '#6B7280' }}>{a}</span>
          ))}
        </div>
      </section>

      <ReviewsSection />
    </div>
  )
}
