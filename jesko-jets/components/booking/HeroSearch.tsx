'use client'
import { useState } from 'react'

interface HeroSearchProps {
  onSearch: () => void
}

export default function HeroSearch({ onSearch }: HeroSearchProps) {
  const [tripType, setTripType] = useState('one-way')
  const [from, setFrom] = useState({ city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi Intl.' })
  const [to, setTo] = useState({ city: '', code: '', airport: '' })
  const [toInput, setToInput] = useState('')
  const [depDate] = useState('26 Apr \'26')
  const [depDay] = useState('Sunday')
  const [travellers, setTravellers] = useState({ adults: 1, children: 0, infants: 0 })
  const [travelClass, setTravelClass] = useState('Economy')
  const [showTravModal, setShowTravModal] = useState(false)
  const [specialFare, setSpecialFare] = useState('Regular')
  const [swapRotation, setSwapRotation] = useState(0)

  const totalTrav = travellers.adults + travellers.children + travellers.infants

  const AIRPORTS: Record<string, { code: string; airport: string }> = {
    'Mumbai': { code: 'BOM', airport: 'Chhatrapati Shivaji Intl.' },
    'Bengaluru': { code: 'BLR', airport: 'Kempegowda Intl.' },
    'Chennai': { code: 'MAA', airport: 'Chennai Intl.' },
    'Hyderabad': { code: 'HYD', airport: 'Rajiv Gandhi Intl.' },
    'Kolkata': { code: 'CCU', airport: 'Netaji Subhash Intl.' },
    'Dubai': { code: 'DXB', airport: 'Dubai Intl.' },
    'London': { code: 'LHR', airport: 'Heathrow' },
    'Singapore': { code: 'SIN', airport: 'Changi' },
    'Bangkok': { code: 'BKK', airport: 'Suvarnabhumi' },
  }

  const handleToChange = (val: string) => {
    setToInput(val)
    const match = Object.entries(AIRPORTS).find(([city]) => city.toLowerCase() === val.toLowerCase())
    if (match) setTo({ city: match[0], code: match[1].code, airport: match[1].airport })
    else setTo({ city: val, code: '', airport: '' })
  }

  const handleSwap = () => {
    setSwapRotation(prev => prev + 180)
    const oldFrom = { ...from }
    if (to.city) {
      setFrom({ city: to.city, code: to.code, airport: to.airport })
      setTo({ city: oldFrom.city, code: oldFrom.code, airport: oldFrom.airport })
      setToInput(oldFrom.city)
    }
  }

  const tripTypes = ['One Way', 'Round Trip', 'Multi-City']
  const fares = ['Regular', 'Student', 'Armed Forces', 'Senior Citizen', 'Doctor / Nurse']
  const classes = ['Economy', 'Premium Eco', 'Business', 'First']

  return (
    <section style={{
      width: '100%', minHeight: 420, position: 'relative',
      background: `linear-gradient(to bottom, rgba(6,9,26,0.3), rgba(6,9,26,0.85)), url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1600&q=80') center/cover no-repeat`,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '48px 16px 64px',
    }}>
      <h1 style={{ color: '#fff', fontSize: 42, fontWeight: 700, textAlign: 'center', margin: 0 }}>
        Where will you fly next?
      </h1>
      <p style={{ color: '#9CA3AF', fontSize: 16, textAlign: 'center', marginTop: 8, marginBottom: 24 }}>
        Search 500+ airlines. Best fares. Zero hidden fees.
      </p>

      {/* Search Card */}
      <div style={{
        background: '#fff', borderRadius: 20, maxWidth: 900, width: '100%',
        padding: 32, boxShadow: '0 12px 48px rgba(0,0,0,0.15)',
      }}>
        {/* Trip Type */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {tripTypes.map(t => {
            const val = t.toLowerCase().replace(/\s/g, '-')
            return (
              <button key={t} onClick={() => setTripType(val)} style={{
                padding: '8px 20px', borderRadius: 50, fontSize: 13, fontWeight: 500,
                border: tripType === val ? 'none' : '1px solid #D1D5DB',
                background: tripType === val ? '#0057FF' : 'transparent',
                color: tripType === val ? '#fff' : '#6B7280',
                cursor: 'pointer', transition: 'all 0.25s',
              }}>{t}</button>
            )
          })}
        </div>

        {/* Input Fields Row */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20, alignItems: 'center' }}>
          {/* FROM */}
          <div style={{ flex: '1 1 160px', padding: 12, border: '1px solid #E5E7EB', borderRadius: 10 }}>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#0057FF"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
              From
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>{from.city}</div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>{from.code}, {from.airport}</div>
          </div>

          {/* SWAP */}
          <button onClick={handleSwap} style={{
            width: 40, height: 40, borderRadius: '50%', border: '2px solid #0057FF',
            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', fontSize: 18, color: '#0057FF', flexShrink: 0,
            transform: `rotate(${swapRotation}deg)`, transition: 'transform 0.3s',
          }}>⇄</button>

          {/* TO */}
          <div style={{ flex: '1 1 160px', padding: 12, border: '1px solid #E5E7EB', borderRadius: 10 }}>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#0057FF"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(180 12 12)"/></svg>
              To
            </div>
            <input value={toInput} onChange={e => handleToChange(e.target.value)}
              placeholder="Where to?" style={{
                fontSize: 20, fontWeight: 700, color: '#1A1A2E', border: 'none', outline: 'none',
                width: '100%', background: 'transparent',
              }} />
            {to.code && <div style={{ fontSize: 12, color: '#6B7280' }}>{to.code}, {to.airport}</div>}
          </div>

          {/* DATE */}
          <div style={{ flex: '1 1 130px', padding: 12, border: '1px solid #E5E7EB', borderRadius: 10 }}>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              📅 Departure
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>{depDate}</div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>{depDay}</div>
          </div>

          {/* TRAVELLERS */}
          <div onClick={() => setShowTravModal(!showTravModal)} style={{
            flex: '1 1 140px', padding: 12, border: '1px solid #E5E7EB', borderRadius: 10,
            cursor: 'pointer', position: 'relative',
          }}>
            <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              👤 Travellers & Class
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>{totalTrav} Traveller{totalTrav > 1 ? 's' : ''}</div>
            <div style={{ fontSize: 12, color: '#6B7280' }}>{travelClass}</div>

            {/* Travellers Modal */}
            {showTravModal && (
              <div onClick={e => e.stopPropagation()} style={{
                position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff',
                borderRadius: 16, boxShadow: '0 8px 32px rgba(0,0,0,0.15)', padding: 20,
                zIndex: 50, minWidth: 260,
              }}>
                {([
                  { label: 'Adults (18+)', key: 'adults' as const },
                  { label: 'Children (2-12)', key: 'children' as const },
                  { label: 'Infants (<2)', key: 'infants' as const },
                ] as const).map(item => (
                  <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ fontSize: 14, color: '#1A1A2E' }}>{item.label}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button onClick={() => setTravellers(p => ({ ...p, [item.key]: Math.max(item.key === 'adults' ? 1 : 0, p[item.key] - 1) }))}
                        style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #D1D5DB', background: '#fff', cursor: 'pointer', fontSize: 16 }}>−</button>
                      <span style={{ fontSize: 16, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{travellers[item.key]}</span>
                      <button onClick={() => setTravellers(p => ({ ...p, [item.key]: p[item.key] + 1 }))}
                        style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid #D1D5DB', background: '#fff', cursor: 'pointer', fontSize: 16 }}>+</button>
                    </div>
                  </div>
                ))}
                <div style={{ marginBottom: 14 }}>
                  <span style={{ fontSize: 13, color: '#6B7280', display: 'block', marginBottom: 8 }}>Class</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {classes.map(c => (
                      <button key={c} onClick={() => setTravelClass(c)} style={{
                        padding: '6px 14px', borderRadius: 50, fontSize: 12,
                        border: travelClass === c ? 'none' : '1px solid #D1D5DB',
                        background: travelClass === c ? '#0057FF' : 'transparent',
                        color: travelClass === c ? '#fff' : '#6B7280', cursor: 'pointer',
                      }}>{c}</button>
                    ))}
                  </div>
                </div>
                <button onClick={() => setShowTravModal(false)} style={{
                  width: '100%', padding: '10px', borderRadius: 10,
                  background: '#0057FF', color: '#fff', border: 'none',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                }}>Done</button>
              </div>
            )}
          </div>
        </div>

        {/* Special Fares */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap', overflowX: 'auto' }}>
          {fares.map(f => (
            <button key={f} onClick={() => setSpecialFare(f)} style={{
              padding: '6px 16px', borderRadius: 50, fontSize: 12, whiteSpace: 'nowrap',
              border: specialFare === f ? 'none' : '1px solid #D1D5DB',
              background: specialFare === f ? '#0057FF' : 'transparent',
              color: specialFare === f ? '#fff' : '#6B7280', cursor: 'pointer',
              transition: 'all 0.25s',
            }}>{specialFare === f ? '● ' : ''}{f}</button>
          ))}
        </div>

        {/* Search Button */}
        <button onClick={onSearch} style={{
          width: '100%', height: 56, borderRadius: 14, border: 'none',
          background: 'linear-gradient(135deg, #0057FF, #00CFFF)',
          color: '#fff', fontSize: 18, fontWeight: 700, cursor: 'pointer',
          transition: 'all 0.25s',
        }}
          onMouseEnter={e => { (e.target as HTMLElement).style.transform = 'scale(1.01)'; (e.target as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,87,255,0.4)' }}
          onMouseLeave={e => { (e.target as HTMLElement).style.transform = 'scale(1)'; (e.target as HTMLElement).style.boxShadow = 'none' }}
        >
          🔍&nbsp; SEARCH FLIGHTS
        </button>
      </div>

      {/* Trust Stats */}
      <div style={{
        display: 'flex', gap: 24, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {[
          { icon: '✈️', text: '500+ Airlines' },
          { icon: '🌍', text: '190+ Countries' },
          { icon: '💰', text: 'Best Price Guarantee' },
          { icon: '⭐', text: '4.8 / 5 (2M+ Reviews)' },
        ].map(s => (
          <span key={s.text} style={{ color: '#fff', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#00CFFF' }}>{s.icon}</span> {s.text}
          </span>
        ))}
      </div>
    </section>
  )
}
