'use client'
import { Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

function ConfirmContent() {
  const p = useSearchParams()
  const router = useRouter()
  const pnr = p.get('pnr') || 'AF000000'
  const fn = p.get('fn') || ''; const airline = p.get('airline') || ''
  const from = p.get('from') || ''; const to = p.get('to') || ''
  const depTime = p.get('depTime') || ''; const arrTime = p.get('arrTime') || ''
  const depDate = p.get('depDate') || ''
  const name = p.get('name') || ''; const seat = p.get('seat') || ''
  const total = p.get('total') || '0'; const email = p.get('email') || ''

  return (
    <div className="fade-in-up" style={{ padding: '64px 24px', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
      <div className="confirm-check" style={{ width: 80, height: 80, borderRadius: '50%', background: '#00C48C', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: 36, color: '#fff' }}>✓</div>
      <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1A1A2E', marginBottom: 8 }}>Booking Confirmed! 🎉</h1>
      <div style={{ display: 'inline-block', padding: '14px 28px', border: '2px dashed #D1D5DB', borderRadius: 10, margin: '16px 0', fontSize: 20, fontWeight: 700, color: '#1A1A2E', letterSpacing: 3 }}>
        PNR: {pnr}
        <button onClick={() => navigator.clipboard.writeText(pnr)} style={{ marginLeft: 10, background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#6B7280' }}>📋</button>
      </div>
      <div style={{ background: '#F8FAFF', borderRadius: 16, padding: 24, marginTop: 20, marginBottom: 24, textAlign: 'left', fontSize: 14, color: '#1A1A2E' }}>
        <p style={{ fontWeight: 600, marginBottom: 8 }}>{airline} {fn}</p>
        <p style={{ color: '#6B7280' }}>{from} → {to}</p>
        <p style={{ color: '#6B7280' }}>{depDate} · {depTime} – {arrTime}</p>
        <p style={{ color: '#6B7280' }}>Passenger: {name} · Seat: {seat}</p>
        <p style={{ color: '#0057FF', fontWeight: 700, fontSize: 18, marginTop: 12 }}>Total Paid: ₹{Number(total).toLocaleString()}</p>
      </div>
      <p style={{ color: '#6B7280', fontSize: 13, marginBottom: 24 }}>E-ticket sent to {email}</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button style={{ padding: '12px 24px', borderRadius: 50, border: '2px solid #0057FF', background: 'transparent', color: '#0057FF', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>⬇ Download E-Ticket</button>
        <Link href="/book/my-bookings" style={{ padding: '12px 24px', borderRadius: 50, border: 'none', background: '#0057FF', color: '#fff', fontSize: 14, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>🎫 View My Bookings</Link>
      </div>
    </div>
  )
}

export default function ConfirmationPage() {
  return <Suspense fallback={<div style={{ padding: 64, textAlign: 'center' }}>Loading...</div>}><ConfirmContent /></Suspense>
}
