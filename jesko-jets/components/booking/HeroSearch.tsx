'use client'
import { useState, useRef, useEffect } from 'react'

interface HeroSearchProps {
  onSearch: () => void
  compact?: boolean
}

const GLOBAL_AIRPORTS = [
  { city: 'Delhi', code: 'DEL', airport: 'Indira Gandhi Intl.', country: 'India' },
  { city: 'Mumbai', code: 'BOM', airport: 'Chhatrapati Shivaji Intl.', country: 'India' },
  { city: 'Bengaluru', code: 'BLR', airport: 'Kempegowda Intl.', country: 'India' },
  { city: 'Chennai', code: 'MAA', airport: 'Chennai Intl.', country: 'India' },
  { city: 'Hyderabad', code: 'HYD', airport: 'Rajiv Gandhi Intl.', country: 'India' },
  { city: 'Kolkata', code: 'CCU', airport: 'Netaji Subhash Intl.', country: 'India' },
  { city: 'Ahmedabad', code: 'AMD', airport: 'Sardar Vallabhbhai Patel Intl.', country: 'India' },
  { city: 'Pune', code: 'PNQ', airport: 'Pune Intl.', country: 'India' },
  { city: 'Dubai', code: 'DXB', airport: 'Dubai Intl.', country: 'UAE' },
  { city: 'London', code: 'LHR', airport: 'Heathrow', country: 'UK' },
  { city: 'Singapore', code: 'SIN', airport: 'Changi', country: 'Singapore' },
  { city: 'Bangkok', code: 'BKK', airport: 'Suvarnabhumi', country: 'Thailand' },
  { city: 'New York', code: 'JFK', airport: 'John F. Kennedy Intl.', country: 'USA' },
  { city: 'Paris', code: 'CDG', airport: 'Charles de Gaulle', country: 'France' },
  { city: 'Tokyo', code: 'HND', airport: 'Haneda', country: 'Japan' },
  { city: 'Sydney', code: 'SYD', airport: 'Sydney Kingsford Smith', country: 'Australia' },
  { city: 'Frankfurt', code: 'FRA', airport: 'Frankfurt am Main', country: 'Germany' },
  { city: 'Amsterdam', code: 'AMS', airport: 'Schiphol', country: 'Netherlands' },
  { city: 'Toronto', code: 'YYZ', airport: 'Toronto Pearson Intl.', country: 'Canada' },
  { city: 'Hong Kong', code: 'HKG', airport: 'Hong Kong Intl.', country: 'Hong Kong' },
  { city: 'Kuala Lumpur', code: 'KUL', airport: 'Kuala Lumpur Intl.', country: 'Malaysia' },
  { city: 'Bali', code: 'DPS', airport: 'Ngurah Rai Intl.', country: 'Indonesia' },
  { city: 'Doha', code: 'DOH', airport: 'Hamad Intl.', country: 'Qatar' },
  { city: 'Istanbul', code: 'IST', airport: 'Istanbul Intl.', country: 'Turkey' },
  { city: 'Seoul', code: 'ICN', airport: 'Incheon Intl.', country: 'South Korea' },
]

export default function HeroSearch({ onSearch, compact = false }: HeroSearchProps) {
  const [tripType, setTripType] = useState('one-way')
  
  const [fromInput, setFromInput] = useState('Delhi')
  const [toInput, setToInput] = useState('')
  
  const [fromObj, setFromObj] = useState(GLOBAL_AIRPORTS[0])
  const [toObj, setToObj] = useState<{city: string; code: string; airport: string; country: string} | null>(null)
  
  const [showFromSuggestions, setShowFromSuggestions] = useState(false)
  const [showToSuggestions, setShowToSuggestions] = useState(false)
  
  const fromRef = useRef<HTMLDivElement>(null)
  const toRef = useRef<HTMLDivElement>(null)

  const [depDate] = useState('26 Apr \'26')
  const [depDay] = useState('Sunday')
  const [travellers, setTravellers] = useState({ adults: 1, children: 0, infants: 0 })
  const [travelClass, setTravelClass] = useState('Economy')
  const [showTravModal, setShowTravModal] = useState(false)
  const [specialFare, setSpecialFare] = useState('Regular')
  const [swapRotation, setSwapRotation] = useState(0)

  const totalTrav = travellers.adults + travellers.children + travellers.infants

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fromRef.current && !fromRef.current.contains(event.target as Node)) setShowFromSuggestions(false)
      if (toRef.current && !toRef.current.contains(event.target as Node)) setShowToSuggestions(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredFrom = GLOBAL_AIRPORTS.filter(a => 
    a.city.toLowerCase().includes(fromInput.toLowerCase()) || 
    a.code.toLowerCase().includes(fromInput.toLowerCase()) ||
    a.country.toLowerCase().includes(fromInput.toLowerCase())
  ).slice(0, 6)
  
  const filteredTo = GLOBAL_AIRPORTS.filter(a => 
    a.city.toLowerCase().includes(toInput.toLowerCase()) || 
    a.code.toLowerCase().includes(toInput.toLowerCase()) ||
    a.country.toLowerCase().includes(toInput.toLowerCase())
  ).slice(0, 6)

  const handleSwap = () => {
    setSwapRotation(prev => prev + 180)
    const oldFromInput = fromInput
    const oldFromObj = { ...fromObj }
    
    if (toObj) {
      setFromInput(toInput)
      setFromObj({ ...toObj })
      
      setToInput(oldFromInput)
      setToObj(oldFromObj)
    }
  }

  const tripTypes = ['One Way', 'Round Trip', 'Multi-City']
  const fares = ['Regular', 'Student', 'Armed Forces', 'Senior Citizen', 'Doctor / Nurse']
  const classes = ['Economy', 'Premium Eco', 'Business', 'First']

  return (
    <section style={{
      width: '100%', minHeight: compact ? 'auto' : 420, position: 'relative',
      background: compact 
        ? '#0A0F1E' 
        : `linear-gradient(to bottom, rgba(6,9,26,0.3), rgba(6,9,26,0.85)), url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1600&q=80') center/cover no-repeat`,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: compact ? '32px 16px' : '48px 16px 64px',
    }}>
      {!compact && (
        <>
          <h1 style={{ color: '#fff', fontSize: 42, fontWeight: 700, textAlign: 'center', margin: 0 }}>
            Where will you fly next?
          </h1>
          <p style={{ color: '#9CA3AF', fontSize: 16, textAlign: 'center', marginTop: 8, marginBottom: 24 }}>
            Search 500+ airlines. Best fares. Zero hidden fees.
          </p>
        </>
      )}

      {/* Search Card */}
      <div style={{
        background: '#fff', borderRadius: 20, maxWidth: 900, width: '100%',
        padding: compact ? 24 : 32, boxShadow: '0 12px 48px rgba(0,0,0,0.15)',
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
          <div ref={fromRef} style={{ flex: '1 1 160px', position: 'relative' }}>
            <div style={{ padding: 12, border: '1px solid #E5E7EB', borderRadius: 10, background: '#fff' }}>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#0057FF"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                From
              </div>
              <input 
                value={fromInput} 
                onChange={e => { setFromInput(e.target.value); setShowFromSuggestions(true) }}
                onFocus={() => setShowFromSuggestions(true)}
                placeholder="Origin" 
                style={{
                  fontSize: 20, fontWeight: 700, color: '#1A1A2E', border: 'none', outline: 'none',
                  width: '100%', background: 'transparent',
                }} 
              />
              <div style={{ fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {fromObj ? `${fromObj.code}, ${fromObj.airport}` : 'Select origin'}
              </div>
            </div>
            {showFromSuggestions && filteredFrom.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 8, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden' }}>
                {filteredFrom.map(a => (
                  <div key={a.code} onClick={() => { setFromInput(a.city); setFromObj(a); setShowFromSuggestions(false) }} style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #F3F4F6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: '#1A1A2E' }}>{a.city}, {a.country}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: '#0057FF' }}>{a.code}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#6B7280' }}>{a.airport}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SWAP */}
          <button onClick={handleSwap} style={{
            width: 40, height: 40, borderRadius: '50%', border: '2px solid #0057FF',
            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', fontSize: 18, color: '#0057FF', flexShrink: 0,
            transform: `rotate(${swapRotation}deg)`, transition: 'transform 0.3s',
          }}>⇄</button>

          {/* TO */}
          <div ref={toRef} style={{ flex: '1 1 160px', position: 'relative' }}>
            <div style={{ padding: 12, border: '1px solid #E5E7EB', borderRadius: 10, background: '#fff' }}>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#0057FF"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(180 12 12)"/></svg>
                To
              </div>
              <input 
                value={toInput} 
                onChange={e => { setToInput(e.target.value); setShowToSuggestions(true) }}
                onFocus={() => setShowToSuggestions(true)}
                placeholder="Where to?" 
                style={{
                  fontSize: 20, fontWeight: 700, color: '#1A1A2E', border: 'none', outline: 'none',
                  width: '100%', background: 'transparent',
                }} 
              />
              <div style={{ fontSize: 12, color: '#6B7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {toObj ? `${toObj.code}, ${toObj.airport}` : 'Select destination'}
              </div>
            </div>
            {showToSuggestions && filteredTo.length > 0 && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 8, background: '#fff', border: '1px solid #E5E7EB', borderRadius: 12, boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden' }}>
                {filteredTo.map(a => (
                  <div key={a.code} onClick={() => { setToInput(a.city); setToObj(a); setShowToSuggestions(false) }} style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #F3F4F6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: '#1A1A2E' }}>{a.city}, {a.country}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: '#0057FF' }}>{a.code}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#6B7280' }}>{a.airport}</div>
                  </div>
                ))}
              </div>
            )}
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
                zIndex: 50, minWidth: 260, marginTop: 8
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
      {!compact && (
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
      )}
    </section>
  )
}
