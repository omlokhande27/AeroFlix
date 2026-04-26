'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { supabase } from '@/lib/supabase'

interface Seat { seat_number: string; is_booked: boolean; cabin_class: string; seat_type: string }

function BookingContent() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const p = useSearchParams()

  const flight = {
    fn: p.get('fn') || '', airline: p.get('airline') || '', logo: p.get('logo') || '',
    from: p.get('from') || '', fromCode: p.get('fromCode') || '',
    to: p.get('to') || '', toCode: p.get('toCode') || '',
    depTime: p.get('depTime') || '', arrTime: p.get('arrTime') || '', 
    dur: p.get('dur') || '', depDate: p.get('depDate') || '',
    price: Number(p.get('price') || 0), cabin: p.get('cabin') || 'economy',
    trav: Number(p.get('trav') || 1), stops: p.get('stops') || '',
    baggage: p.get('baggage') || '', meal: p.get('meal') || '',
  }

  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('Male')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const [seats, setSeats] = useState<Seat[]>([])
  const [selectedSeat, setSelectedSeat] = useState('')
  const [seatsLoading, setSeatsLoading] = useState(true)

  const [mealPref, setMealPref] = useState('no_meal')
  const [extraBag, setExtraBag] = useState('')

  useEffect(() => {
    if (!authLoading && !user) router.push('/book/login')
  }, [user, authLoading, router])

  // Generate & fetch seats
  useEffect(() => {
    if (!flight.fn) return
    async function loadSeats() {
      // Try to generate seats via RPC
      const { error: rpcErr } = await supabase.rpc('generate_seats', { p_flight_number: flight.fn })
      if (rpcErr) console.warn('RPC Note:', rpcErr.message)
      
      const { data } = await supabase.from('seats').select('*').eq('flight_number', flight.fn).order('seat_number')
      if (data) setSeats(data)
      setSeatsLoading(false)
    }
    loadSeats()
  }, [flight.fn])

  // Pre-fill from profile
  const { profile } = useAuth()
  useEffect(() => {
    if (profile) {
      setName(profile.full_name || '')
      setEmail(profile.email || '')
      setPhone(profile.phone || '')
    }
  }, [profile])

  const bagPrices: Record<string, number> = { '15kg': 499, '23kg': 799, '32kg': 1099 }
  const bagCost = extraBag ? bagPrices[extraBag] || 0 : 0
  const taxes = 700
  const total = flight.price + taxes + bagCost

  const STEPS = ['Traveller Details', 'Seat Selection', 'Extras', 'Fare Summary']

  const handleProceedToPayment = () => {
    const pp = new URLSearchParams({
      fn: flight.fn, airline: flight.airline, from: flight.from, fromCode: flight.fromCode,
      to: flight.to, toCode: flight.toCode, 
      depTime: flight.depTime, arrTime: flight.arrTime, depDate: flight.depDate,
      price: String(flight.price), total: String(total), seat: selectedSeat,
      name, age, gender, email, phone, meal: mealPref, bag: extraBag,
      bagCost: String(bagCost), cabin: flight.cabin, dur: flight.dur,
    })
    router.push(`/book/payment?${pp.toString()}`)
  }

  if (authLoading) return <div style={{ padding: 64, textAlign: 'center', color: '#6B7280' }}>Loading...</div>
  if (!user) return null

  // Parse seat map
  const businessRows = [1, 2, 3, 4]
  const economyRows = Array.from({ length: 26 }, (_, i) => i + 5)
  const emergencyRows = [12, 13]

  // Optimize seat lookup with a Map
  const seatMap = new Map(seats.map(s => [s.seat_number, s]))

  const renderSeat = (row: number, letter: string) => {
    const seatNum = `${row}${letter}`
    const seat = seatMap.get(seatNum)
    const isBooked = seat?.is_booked
    const isSelected = selectedSeat === seatNum
    const bg = isSelected ? '#00B4D8' : isBooked ? '#FF4C4C' : '#F3F4F6'
    const color = isSelected ? '#fff' : isBooked ? '#fff' : '#1A1A2E'

    return (
      <button 
        key={seatNum} 
        disabled={isBooked} 
        onClick={() => setSelectedSeat(isSelected ? '' : seatNum)}
        aria-label={`Seat ${seatNum}${isBooked ? ' - Booked' : ''}`}
        style={{
          width: 38, height: 38, borderRadius: 8, border: isSelected ? '2px solid #0057FF' : '1px solid #E5E7EB',
          background: bg, color, fontSize: 11, fontWeight: 600,
          cursor: isBooked ? 'not-allowed' : 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: isSelected ? '0 0 12px rgba(0, 180, 216, 0.4)' : 'none',
          transform: isSelected ? 'scale(1.05)' : 'none',
        }}
        onMouseEnter={e => { if(!isBooked && !isSelected) e.currentTarget.style.borderColor = '#00B4D8' }}
        onMouseLeave={e => { if(!isBooked && !isSelected) e.currentTarget.style.borderColor = '#E5E7EB' }}
        title={isBooked ? 'Already Booked' : `Seat ${seatNum} (${seat?.seat_type || 'Standard'})`}
      >{seatNum}</button>
    )
  }

  return (
    <div style={{ padding: '32px 24px', maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Book: {flight.airline} {flight.fn}</h1>
      <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 28 }}>{flight.from} → {flight.to} · {flight.depDate} · {flight.depTime} – {flight.arrTime}</p>

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 36, gap: 0 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, background: i + 1 < step ? '#00C48C' : i + 1 === step ? '#0057FF' : '#E5E7EB', color: i + 1 <= step ? '#fff' : '#6B7280' }}>{i + 1 < step ? '✓' : i + 1}</div>
              <span className="hidden md:block" style={{ fontSize: 10, fontWeight: i + 1 === step ? 700 : 400, color: i + 1 === step ? '#0057FF' : '#6B7280', maxWidth: 80, textAlign: 'center' }}>{s}</span>
            </div>
            {i < 3 && <div style={{ width: 40, height: 2, background: i + 1 < step ? '#00C48C' : '#E5E7EB', margin: '0 4px', marginBottom: 16 }} />}
          </div>
        ))}
      </div>

      {/* STEP 1 - Traveller */}
      {step === 1 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Traveller Details</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ gridColumn: '1 / -1' }}><label style={{ fontSize: 12, color: '#6B7280' }}>Full Name *</label><input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Age</label><input value={age} onChange={e => setAge(e.target.value)} type="number" style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Gender</label><select value={gender} onChange={e => setGender(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }}><option>Male</option><option>Female</option><option>Other</option></select></div>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Email *</label><input value={email} onChange={e => setEmail(e.target.value)} type="email" style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Phone *</label><input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
          </div>
          <button onClick={() => { if (name && email) setStep(2) }} style={{ width: '100%', padding: 14, borderRadius: 12, border: 'none', background: '#0057FF', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 24 }}>Continue to Seat Selection →</button>
        </div>
      )}

      {/* STEP 2 - Seat Map */}
      {step === 2 && (
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 500px', background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 24, overflowX: 'auto' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 8 }}>Select Your Seat</h2>
            <div style={{ display: 'flex', gap: 16, marginBottom: 20, fontSize: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 14, height: 14, borderRadius: 3, background: '#E5E7EB', display: 'inline-block' }} /> Available</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 14, height: 14, borderRadius: 3, background: '#FF4C4C', display: 'inline-block' }} /> Booked</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 14, height: 14, borderRadius: 3, background: '#00B4D8', display: 'inline-block' }} /> Selected</span>
            </div>

            {seatsLoading ? (
              <div style={{ padding: 48, textAlign: 'center', color: '#6B7280' }}>Loading seat map...</div>
            ) : (
              <div style={{ maxWidth: 380, margin: '0 auto' }}>
                {/* Airplane nose */}
                <div style={{ width: 60, height: 30, borderRadius: '50% 50% 0 0', background: '#0A0F2E', margin: '0 auto 12px' }} />

                {/* Business Class */}
                <p style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: '#0057FF', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Business Class</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 4, fontSize: 10, color: '#9CA3AF' }}>
                  <span style={{ width: 36, textAlign: 'center' }}>A</span><span style={{ width: 36, textAlign: 'center' }}>B</span>
                  <span style={{ width: 20 }} />
                  <span style={{ width: 36, textAlign: 'center' }}>C</span><span style={{ width: 36, textAlign: 'center' }}>D</span>
                </div>
                {businessRows.map(row => (
                  <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 4 }}>
                    {renderSeat(row, 'A')}{renderSeat(row, 'B')}
                    <div style={{ width: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#9CA3AF' }}>{row}</div>
                    {renderSeat(row, 'C')}{renderSeat(row, 'D')}
                  </div>
                ))}

                <div style={{ height: 2, background: '#E5E7EB', margin: '16px 0' }} />

                {/* Economy */}
                <p style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: '#059669', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Economy Class</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 4, fontSize: 10, color: '#9CA3AF' }}>
                  <span style={{ width: 36, textAlign: 'center' }}>A</span><span style={{ width: 36, textAlign: 'center' }}>B</span><span style={{ width: 36, textAlign: 'center' }}>C</span>
                  <span style={{ width: 20 }} />
                  <span style={{ width: 36, textAlign: 'center' }}>D</span><span style={{ width: 36, textAlign: 'center' }}>E</span><span style={{ width: 36, textAlign: 'center' }}>F</span>
                </div>
                {economyRows.map(row => (
                  <div key={row}>
                    {emergencyRows.includes(row) && (
                      <div style={{ textAlign: 'center', fontSize: 10, color: '#D97706', marginBottom: 2 }}>⚠️ Emergency Exit</div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 4 }}>
                      {renderSeat(row, 'A')}{renderSeat(row, 'B')}{renderSeat(row, 'C')}
                      <div style={{ width: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#9CA3AF' }}>{row}</div>
                      {renderSeat(row, 'D')}{renderSeat(row, 'E')}{renderSeat(row, 'F')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary sidebar */}
          <div style={{ width: 260, flexShrink: 0 }}>
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 20, position: 'sticky', top: 80 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Selected Seat</h3>
              {selectedSeat ? (
                <div style={{ fontSize: 32, fontWeight: 700, color: '#0057FF', textAlign: 'center', padding: 16 }}>{selectedSeat}</div>
              ) : (
                <p style={{ color: '#6B7280', fontSize: 13, textAlign: 'center', padding: 16 }}>Click a seat to select</p>
              )}
              <button onClick={() => { if (selectedSeat) setStep(3) }} disabled={!selectedSeat}
                style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: selectedSeat ? '#0057FF' : '#E5E7EB', color: selectedSeat ? '#fff' : '#9CA3AF', fontSize: 14, fontWeight: 600, cursor: selectedSeat ? 'pointer' : 'default' }}>
                Continue →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 - Extras */}
      {step === 3 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 28, maxWidth: 600 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Extras</h2>
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Meal Preference</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[{ v: 'veg', l: '🥬 Veg' }, { v: 'non-veg', l: '🍗 Non-Veg' }, { v: 'vegan', l: '🌱 Vegan' }, { v: 'no_meal', l: '❌ No Meal' }].map(m => (
                <button key={m.v} onClick={() => setMealPref(m.v)} style={{ padding: '8px 18px', borderRadius: 50, fontSize: 13, border: mealPref === m.v ? '2px solid #0057FF' : '1px solid #E5E7EB', background: mealPref === m.v ? '#EBF0FF' : '#fff', color: mealPref === m.v ? '#0057FF' : '#1A1A2E', cursor: 'pointer' }}>{m.l}</button>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Extra Baggage</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[{ v: '', l: 'No Extra', p: 0 }, { v: '15kg', l: '+15kg', p: 499 }, { v: '23kg', l: '+23kg', p: 799 }, { v: '32kg', l: '+32kg', p: 1099 }].map(b => (
                <button key={b.v} onClick={() => setExtraBag(b.v)} style={{ padding: '8px 18px', borderRadius: 50, fontSize: 13, border: extraBag === b.v ? '2px solid #0057FF' : '1px solid #E5E7EB', background: extraBag === b.v ? '#EBF0FF' : '#fff', color: extraBag === b.v ? '#0057FF' : '#1A1A2E', cursor: 'pointer' }}>
                  {b.l}{b.p > 0 && <span style={{ color: '#6B7280', marginLeft: 4 }}>₹{b.p}</span>}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setStep(4)} style={{ width: '100%', padding: 14, borderRadius: 12, border: 'none', background: '#0057FF', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Continue to Summary →</button>
        </div>
      )}

      {/* STEP 4 - Summary */}
      {step === 4 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 28, maxWidth: 600 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1A1A2E', marginBottom: 20 }}>Fare Summary</h2>
          <div style={{ fontSize: 14, marginBottom: 16 }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>{flight.airline} {flight.fn}</p>
            <p style={{ color: '#6B7280' }}>{flight.from} → {flight.to} · {flight.depDate} · {flight.depTime} – {flight.arrTime}</p>
            <p style={{ color: '#6B7280' }}>Passenger: {name} · Seat: {selectedSeat}</p>
            <p style={{ color: '#6B7280' }}>Meal: {mealPref} · Extra Bag: {extraBag || 'None'}</p>
          </div>
          <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 16, fontSize: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Base Fare</span><span>₹{flight.price.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Taxes & Fees</span><span>₹{taxes}</span></div>
            {bagCost > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Extra Baggage ({extraBag})</span><span>₹{bagCost}</span></div>}
            <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 8, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 20 }}><span>Total</span><span style={{ color: '#0057FF' }}>₹{total.toLocaleString()}</span></div>
          </div>
          <button onClick={handleProceedToPayment} style={{ width: '100%', padding: 14, borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, #0057FF, #00B4D8)', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer', marginTop: 24 }}>Proceed to Payment →</button>
        </div>
      )}
    </div>
  )
}

export default function BookingPage() {
  return <Suspense fallback={<div style={{ padding: 64, textAlign: 'center' }}>Loading...</div>}><BookingContent /></Suspense>
}
