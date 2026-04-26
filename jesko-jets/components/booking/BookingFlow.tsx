'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Flight } from './FlightResults'

interface Props { flight: Flight }

export default function BookingFlow({ flight }: Props) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [addons, setAddons] = useState({ meal: false, baggage: false, insurance: false, seat: false })
  const [form, setForm] = useState({ title: 'Mr', firstName: '', lastName: '', dob: '', gender: 'Male', email: '', phone: '', gst: false, gstCompany: '', gstNumber: '', save: false })
  const [payMethod, setPayMethod] = useState('Card')
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [paying, setPaying] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [pnr, setPnr] = useState('AF7829X4')

  const addonCost = (addons.meal ? 250 : 0) + (addons.baggage ? 499 : 0) + (addons.insurance ? 199 : 0)
  const discount = couponApplied ? 100 : 0
  const taxes = 700
  const total = flight.price + taxes + addonCost - discount

  const validateForm = () => {
    const e: Record<string, boolean> = {}
    if (!form.firstName.trim()) e.firstName = true
    if (!form.lastName.trim()) e.lastName = true
    if (!form.email.trim()) e.email = true
    if (!form.phone.trim()) e.phone = true
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handlePay = async () => {
    setPaying(true)
    const generatedPnr = 'AF' + Math.random().toString(36).substring(2, 8).toUpperCase()

    try {
      // Insert booking into Supabase
      const { data: bookingData, error: bookingError } = await supabase
        .from('bookings')
        .insert({
          pnr: generatedPnr,
          flight_id: flight.id,
          airline: flight.airline,
          flight_no: flight.flightNo,
          dep_code: flight.depCode,
          arr_code: flight.arrCode,
          dep_time: flight.depTime,
          arr_time: flight.arrTime,
          travel_date: '2026-04-26',
          travel_class: 'Economy',
          total_travellers: 1,
          base_fare: flight.price,
          taxes: taxes,
          addon_meal: addons.meal,
          addon_baggage: addons.baggage,
          addon_insurance: addons.insurance,
          coupon_code: couponApplied ? coupon : null,
          discount: discount,
          total_amount: total,
          status: 'confirmed',
        })
        .select()
        .single()

      if (bookingError) {
        console.error('Booking save error:', bookingError.message)
      }

      // Insert passenger details
      if (bookingData) {
        const { error: passengerError } = await supabase
          .from('passengers')
          .insert({
            booking_id: bookingData.id,
            title: form.title,
            first_name: form.firstName,
            last_name: form.lastName,
            date_of_birth: form.dob || null,
            gender: form.gender,
            email: form.email,
            phone: form.phone,
            gst_company: form.gst ? form.gstCompany : null,
            gst_number: form.gst ? form.gstNumber : null,
          })

        if (passengerError) {
          console.error('Passenger save error:', passengerError.message)
        }
      }
    } catch (err) {
      console.error('Supabase error (booking still confirmed locally):', err)
    }

    setPnr(generatedPnr)
    setPaying(false)
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <section className="fade-in-up" style={{ padding: '80px 24px', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
        <div className="confirm-check" style={{ width: 80, height: 80, borderRadius: '50%', background: '#00C48C', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36, color: '#fff' }}>✓</div>
        <h2 style={{ fontSize: 34, fontWeight: 700, color: '#1A1A2E', marginBottom: 8 }}>Booking Confirmed! 🎉</h2>
        <div style={{ display: 'inline-block', padding: '12px 24px', border: '2px dashed #D1D5DB', borderRadius: 8, margin: '16px 0', fontSize: 18, fontWeight: 600, color: '#1A1A2E', letterSpacing: 2 }}>
          PNR: {pnr}
          <button onClick={() => navigator.clipboard.writeText(pnr)} style={{ marginLeft: 8, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#6B7280' }}>📋</button>
        </div>
        <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 32 }}>E-ticket sent to {form.email || 'user@email.com'}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{ padding: '12px 28px', borderRadius: 50, border: '2px solid #0057FF', background: 'transparent', color: '#0057FF', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>⬇ Download Ticket</button>
          <button onClick={() => router.push('/')} style={{ padding: '12px 28px', borderRadius: 50, border: 'none', background: '#0057FF', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>🏠 Back to Home</button>
        </div>
      </section>
    )
  }

  const stepLabels = ['Review Flight', 'Passenger Details', 'Payment']
  const inputStyle = (key: string): React.CSSProperties => ({
    width: '100%', padding: '10px 14px', borderRadius: 10, border: `1px solid ${errors[key] ? '#FF4C4C' : '#E5E7EB'}`,
    fontSize: 14, color: '#1A1A2E', outline: 'none', transition: 'border 0.25s',
  })

  return (
    <section className="fade-in-up" style={{ padding: '48px 24px', maxWidth: 960, margin: '0 auto' }}>
      {/* Progress Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
        {stepLabels.map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600,
                background: i + 1 < step ? '#00C48C' : i + 1 === step ? '#0057FF' : '#E5E7EB',
                color: i + 1 <= step ? '#fff' : '#6B7280',
              }}>{i + 1 < step ? '✓' : i + 1}</div>
              <span style={{ fontSize: 11, fontWeight: i + 1 === step ? 700 : 400, color: i + 1 === step ? '#0057FF' : '#6B7280' }}>{label}</span>
            </div>
            {i < 2 && <div style={{ width: 60, height: 2, background: i + 1 < step ? '#00C48C' : '#E5E7EB', margin: '0 8px', marginBottom: 18 }} />}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div>
          <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 28, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: '#EBF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#0057FF' }}>{flight.logo}</div>
              <div><div style={{ fontWeight: 600, color: '#1A1A2E' }}>{flight.airline} {flight.flightNo}</div></div>
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: '#1A1A2E', marginBottom: 4 }}>
              {flight.depTime} {flight.depCode} ——— {flight.duration} ——— {flight.arrTime} {flight.arrCode}
            </div>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 4 }}>Saturday, 26 Apr 2026</p>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>1 Traveller · Economy</p>
            <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 16, fontSize: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Base Fare</span><span>₹{flight.price.toLocaleString()}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Taxes & Fees</span><span>₹{taxes}</span></div>
              {addons.meal && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Meal Add-on</span><span>₹250</span></div>}
              {addons.baggage && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Extra Baggage 10kg</span><span>₹499</span></div>}
              {addons.insurance && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Travel Insurance</span><span>₹199</span></div>}
              <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 8, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}><span>Total</span><span>₹{total.toLocaleString()}</span></div>
            </div>
          </div>
          {/* Add-ons */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
            {[
              { key: 'meal' as const, label: '+ Add Meal ₹250' },
              { key: 'baggage' as const, label: '+ Extra Baggage 10kg ₹499' },
              { key: 'insurance' as const, label: '+ Travel Insurance ₹199' },
              { key: 'seat' as const, label: '+ Select Seat →' },
            ].map(a => (
              <button key={a.key} onClick={() => setAddons(p => ({ ...p, [a.key]: !p[a.key] }))} style={{
                padding: '10px 18px', borderRadius: 12, fontSize: 13,
                border: addons[a.key] ? '2px solid #0057FF' : '1px solid #E5E7EB',
                background: addons[a.key] ? '#EBF0FF' : '#fff',
                color: addons[a.key] ? '#0057FF' : '#6B7280', cursor: 'pointer',
              }}>{a.label}</button>
            ))}
          </div>
          <button onClick={() => setStep(2)} style={{ width: '100%', padding: 16, borderRadius: 14, border: 'none', background: '#0057FF', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>CONTINUE →</button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Title</label>
              <select value={form.title} onChange={e => setForm(p => ({...p, title: e.target.value}))} style={{ ...inputStyle('title'), width: 80 }}>
                <option>Mr</option><option>Mrs</option><option>Ms</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>First Name *</label>
              <input value={form.firstName} onChange={e => setForm(p => ({...p, firstName: e.target.value}))} style={inputStyle('firstName')} />
              {errors.firstName && <span style={{ fontSize: 11, color: '#FF4C4C' }}>Required</span>}
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Last Name *</label>
              <input value={form.lastName} onChange={e => setForm(p => ({...p, lastName: e.target.value}))} style={inputStyle('lastName')} />
              {errors.lastName && <span style={{ fontSize: 11, color: '#FF4C4C' }}>Required</span>}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Date of Birth</label>
              <input type="date" value={form.dob} onChange={e => setForm(p => ({...p, dob: e.target.value}))} style={inputStyle('dob')} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Gender</label>
              <div style={{ display: 'flex', gap: 16, paddingTop: 8 }}>
                {['Male', 'Female', 'Other'].map(g => (
                  <label key={g} style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', color: '#1A1A2E' }}>
                    <input type="radio" name="gender" checked={form.gender === g} onChange={() => setForm(p => ({...p, gender: g}))} /> {g}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Email *</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} style={inputStyle('email')} />
              {errors.email && <span style={{ fontSize: 11, color: '#FF4C4C' }}>Required</span>}
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Phone *</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, color: '#6B7280', background: '#F9FAFB' }}>+91</span>
                <input type="tel" value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} style={inputStyle('phone')} />
              </div>
              {errors.phone && <span style={{ fontSize: 11, color: '#FF4C4C' }}>Required</span>}
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', color: '#1A1A2E' }}>
              <input type="checkbox" checked={form.gst} onChange={e => setForm(p => ({...p, gst: e.target.checked}))} /> I have a GST number
            </label>
            {form.gst && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 12 }}>
                <input placeholder="Company Name" value={form.gstCompany} onChange={e => setForm(p => ({...p, gstCompany: e.target.value}))} style={inputStyle('')} />
                <input placeholder="GST Number" value={form.gstNumber} onChange={e => setForm(p => ({...p, gstNumber: e.target.value}))} style={inputStyle('')} />
              </div>
            )}
          </div>
          <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', color: '#6B7280', marginBottom: 24 }}>
            <input type="checkbox" checked={form.save} onChange={e => setForm(p => ({...p, save: e.target.checked}))} /> Save this passenger for future trips
          </label>
          <button onClick={() => { if (validateForm()) setStep(3) }} style={{ width: '100%', padding: 16, borderRadius: 14, border: 'none', background: '#0057FF', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>CONTINUE TO PAYMENT →</button>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {/* Payment Methods */}
          <div style={{ flex: '1.5 1 400px' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              {['Card', 'UPI', 'Net Banking', 'Wallet', 'EMI'].map(m => (
                <button key={m} onClick={() => setPayMethod(m)} style={{
                  padding: '8px 18px', borderRadius: 50, fontSize: 13,
                  border: payMethod === m ? 'none' : '1px solid #D1D5DB',
                  background: payMethod === m ? '#0057FF' : 'transparent',
                  color: payMethod === m ? '#fff' : '#6B7280', cursor: 'pointer',
                }}>{m}</button>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 24 }}>
              {payMethod === 'Card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div><label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Card Number</label><input placeholder="1234  5678  ____  ____" style={inputStyle('')} /></div>
                  <div><label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Name on Card</label><input style={inputStyle('')} /></div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>Expiry</label><input placeholder="MM/YY" style={inputStyle('')} /></div>
                    <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: '#6B7280', display: 'block', marginBottom: 4 }}>CVV</label><input type="password" placeholder="•••" style={inputStyle('')} /></div>
                  </div>
                  <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, color: '#6B7280', cursor: 'pointer' }}><input type="checkbox" /> Save card for future use</label>
                </div>
              )}
              {payMethod === 'UPI' && (
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                    <input placeholder="user@paytm" style={{ ...inputStyle(''), flex: 1 }} />
                    <button style={{ padding: '10px 20px', borderRadius: 10, background: '#0057FF', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13 }}>Verify</button>
                  </div>
                  <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 8 }}>OR quick pay:</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(u => (
                      <button key={u} style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #E5E7EB', background: '#F9FAFB', fontSize: 13, cursor: 'pointer', color: '#1A1A2E' }}>{u}</button>
                    ))}
                  </div>
                </div>
              )}
              {payMethod === 'Net Banking' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak'].map(b => (
                    <button key={b} style={{ padding: '12px 20px', borderRadius: 10, border: '1px solid #E5E7EB', background: '#fff', cursor: 'pointer', fontSize: 13, color: '#1A1A2E' }}>{b}</button>
                  ))}
                </div>
              )}
              {payMethod === 'Wallet' && (
                <div style={{ textAlign: 'center', padding: 20 }}>
                  <p style={{ fontSize: 15, color: '#1A1A2E', marginBottom: 8 }}>AEROFLIX Wallet Balance: <strong>₹1,240</strong></p>
                  <button style={{ padding: '12px 28px', borderRadius: 50, background: '#0057FF', color: '#fff', border: 'none', fontSize: 14, cursor: 'pointer' }}>Use Wallet Balance</button>
                </div>
              )}
              {payMethod === 'EMI' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[{ m: 3, emi: Math.ceil(total/3) }, { m: 6, emi: Math.ceil(total/6) }, { m: 12, emi: Math.ceil(total/12) }].map(e => (
                    <div key={e.m} style={{ padding: 14, borderRadius: 10, border: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }}>
                      <span style={{ fontSize: 14, color: '#1A1A2E' }}>{e.m} months</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#0057FF' }}>₹{e.emi.toLocaleString()}/mo</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Coupon */}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <input placeholder="Enter coupon code" value={coupon} onChange={e => setCoupon(e.target.value)} style={{ ...inputStyle(''), flex: 1 }} />
              <button onClick={() => { if (coupon.toUpperCase() === 'AERO100') setCouponApplied(true) }} style={{ padding: '10px 20px', borderRadius: 10, background: '#0057FF', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>APPLY</button>
            </div>
            {couponApplied && <p style={{ fontSize: 12, color: '#00C48C', marginTop: 6 }}>✓ Coupon AERO100 applied — ₹100 off!</p>}
          </div>

          {/* Order Summary */}
          <div style={{ width: 300, flexShrink: 0, position: 'sticky', top: 80 }}>
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E', marginBottom: 16 }}>Order Summary</h3>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#1A1A2E' }}>{flight.airline} {flight.flightNo}</p>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 4 }}>{flight.depCode} → {flight.arrCode}, 26 Apr</p>
              <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>1 Traveller · Economy</p>
              <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 12, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Base Fare</span><span>₹{flight.price.toLocaleString()}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Taxes</span><span>₹{taxes}</span></div>
                {addons.meal && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Meal Add-on</span><span>₹250</span></div>}
                {addons.baggage && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Extra Baggage</span><span>₹499</span></div>}
                {addons.insurance && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ color: '#6B7280' }}>Insurance</span><span>₹199</span></div>}
                {couponApplied && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: '#00C48C' }}><span>Coupon -AERO100</span><span>-₹100</span></div>}
                <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 8, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}><span>Total</span><span>₹{total.toLocaleString()}</span></div>
              </div>
            </div>
            <button onClick={handlePay} disabled={paying} style={{
              width: '100%', height: 56, borderRadius: 14, border: 'none', marginTop: 16,
              background: 'linear-gradient(135deg, #0057FF, #00CFFF)',
              color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer',
              opacity: paying ? 0.7 : 1,
            }}>
              {paying ? '⏳ Processing...' : `🔒  PAY ₹${total.toLocaleString()} SECURELY`}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
