'use client'
import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { supabase } from '@/lib/supabase'

function PaymentContent() {
  const router = useRouter()
  const { user } = useAuth()
  const p = useSearchParams()
  const fn = p.get('fn') || ''; const airline = p.get('airline') || ''
  const from = p.get('from') || ''; const fromCode = p.get('fromCode') || ''
  const to = p.get('to') || ''; const toCode = p.get('toCode') || ''
  const depTime = p.get('depTime') || ''; const arrTime = p.get('arrTime') || ''; 
  const dur = p.get('dur') || ''; const depDate = p.get('depDate') || new Date().toISOString().split('T')[0]
  const price = Number(p.get('price') || 0); const total = Number(p.get('total') || 0)
  const seat = p.get('seat') || ''; const name = p.get('name') || ''
  const age = p.get('age') || ''; const gender = p.get('gender') || ''
  const email = p.get('email') || ''; const phone = p.get('phone') || ''
  const meal = p.get('meal') || ''; const bag = p.get('bag') || ''
  const bagCost = Number(p.get('bagCost') || 0); const cabin = p.get('cabin') || 'economy'

  const [payTab, setPayTab] = useState('UPI')
  const [processing, setProcessing] = useState(false)

  const handleConfirm = async () => {
    if (!user) return
    setProcessing(true)
    const pnr = 'AF' + Math.floor(100000 + Math.random() * 900000)

    try {
      // Construct proper timestamps
      const departure_time = new Date(`${depDate}T${depTime}:00`).toISOString()
      // For arrival, we'll use departure + some duration or just the same date for now
      // Simpler: just use the same date if arrTime >= depTime, else next day
      let arrival_time = new Date(`${depDate}T${arrTime}:00`).toISOString()
      if (arrTime < depTime) {
        const nextDay = new Date(new Date(`${depDate}T00:00:00`).getTime() + 86400000).toISOString().split('T')[0]
        arrival_time = new Date(`${nextDay}T${arrTime}:00`).toISOString()
      }

      const { data: booking, error: bErr } = await supabase.from('bookings').insert({
        user_id: user.id, pnr, flight_number: fn, airline,
        from_city: from, to_city: to,
        departure_time, arrival_time,
        cabin_class: cabin, total_price: total, status: 'upcoming',
      }).select().single()

      if (bErr) console.error('Booking error:', bErr.message)

      if (booking) {
        await supabase.from('passengers').insert({
          booking_id: booking.id, full_name: name, age: Number(age) || null,
          gender, seat_number: seat, meal_preference: meal,
          extra_baggage: !!bag,
        })
        if (seat) {
          await supabase.from('seats').update({ is_booked: true }).eq('flight_number', fn).eq('seat_number', seat)
        }
      }

      const cp = new URLSearchParams({ 
        pnr, fn, airline, from, fromCode, to, toCode, 
        depTime, arrTime, depDate, name, seat, total: String(total), email 
      })
      router.push(`/book/confirmation?${cp.toString()}`)
    } catch (err) {
      console.error(err)
      setProcessing(false)
    }
  }

  const inputStyle: React.CSSProperties = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none' }

  return (
    <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1A2E', marginBottom: 24 }}>Payment</h1>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1.5 1 400px' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {['UPI', 'Card', 'Net Banking', 'Wallets'].map(t => (
              <button key={t} onClick={() => setPayTab(t)} style={{ padding: '7px 16px', borderRadius: 50, fontSize: 13, border: payTab === t ? 'none' : '1px solid #D1D5DB', background: payTab === t ? '#0057FF' : '#fff', color: payTab === t ? '#fff' : '#6B7280', cursor: 'pointer' }}>{t}</button>
            ))}
          </div>
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 24 }}>
            {payTab === 'UPI' && <div><label style={{ fontSize: 12, color: '#6B7280' }}>UPI ID</label><input placeholder="yourname@upi" style={{ ...inputStyle, marginTop: 4 }} /></div>}
            {payTab === 'Card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div><label style={{ fontSize: 12, color: '#6B7280' }}>Card Number</label><input placeholder="1234 5678 9012 3456" style={{ ...inputStyle, marginTop: 4 }} /></div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: '#6B7280' }}>Expiry</label><input placeholder="MM/YY" style={{ ...inputStyle, marginTop: 4 }} /></div>
                  <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: '#6B7280' }}>CVV</label><input type="password" placeholder="•••" style={{ ...inputStyle, marginTop: 4 }} /></div>
                </div>
              </div>
            )}
            {payTab === 'Net Banking' && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{['SBI','HDFC','ICICI','Axis','Kotak'].map(b => <button key={b} style={{ padding: '10px 20px', borderRadius: 10, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 13 }}>{b}</button>)}</div>}
            {payTab === 'Wallets' && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{['Paytm','PhonePe','Amazon Pay','Mobikwik'].map(w => <button key={w} style={{ padding: '10px 20px', borderRadius: 10, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 13 }}>{w}</button>)}</div>}
          </div>
          <button onClick={handleConfirm} disabled={processing} style={{
            width: '100%', height: 54, borderRadius: 14, border: 'none', marginTop: 20,
            background: 'linear-gradient(135deg, #0057FF, #00B4D8)',
            color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer', opacity: processing ? 0.7 : 1,
          }}>{processing ? '⏳ Processing...' : `🔒 Confirm & Pay ₹${total.toLocaleString()}`}</button>
        </div>

        {/* Summary */}
        <div style={{ width: 280, flexShrink: 0, background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 20, position: 'sticky', top: 80 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Order Summary</h3>
          <p style={{ fontSize: 14, fontWeight: 600 }}>{airline} {fn}</p>
          <p style={{ color: '#6B7280', fontSize: 13 }}>{from} → {to}</p>
          <p style={{ color: '#6B7280', fontSize: 13 }}>{depDate} · {depTime} – {arrTime}</p>
          <p style={{ color: '#6B7280', fontSize: 13 }}>Seat: {seat} · {name}</p>
          <div style={{ borderTop: '1px solid #E5E7EB', marginTop: 12, paddingTop: 12, fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ color: '#6B7280' }}>Base Fare</span><span>₹{price.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ color: '#6B7280' }}>Taxes</span><span>₹700</span></div>
            {bagCost > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ color: '#6B7280' }}>Baggage</span><span>₹{bagCost}</span></div>}
            <div style={{ borderTop: '1px solid #E5E7EB', marginTop: 8, paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}><span>Total</span><span style={{ color: '#0057FF' }}>₹{total.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return <Suspense fallback={<div style={{ padding: 64, textAlign: 'center' }}>Loading...</div>}><PaymentContent /></Suspense>
}
