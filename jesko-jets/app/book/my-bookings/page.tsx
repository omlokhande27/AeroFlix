'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { supabase } from '@/lib/supabase'

interface Booking {
  id: string; pnr: string; flight_number: string; airline: string
  from_city: string; to_city: string; departure_time: string
  cabin_class: string; total_price: number; status: string; created_at: string
}

export default function MyBookingsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => { if (!authLoading && !user) router.push('/book/login') }, [user, authLoading, router])

  useEffect(() => {
    if (!user) return
    const userId = user.id // Capture ID here to satisfy TypeScript
    async function fetch() {
      const { data } = await supabase.from('bookings').select('*').eq('user_id', userId).order('created_at', { ascending: false })
      if (data) setBookings(data)
      setLoading(false)
    }
    fetch()
  }, [user])

  const handleCancel = async (b: Booking) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return
    
    // 1. Update booking status
    await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', b.id)
    
    // 2. Find and free the seat
    const { data: passengers } = await supabase.from('passengers').select('seat_number').eq('booking_id', b.id)
    if (passengers && passengers.length > 0) {
      const seatNum = passengers[0].seat_number
      if (seatNum) {
        await supabase.from('seats').update({ is_booked: false }).eq('flight_number', b.flight_number).eq('seat_number', seatNum)
      }
    }

    setBookings(prev => prev.map(x => x.id === b.id ? { ...x, status: 'cancelled' } : x))
  }

  const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter.toLowerCase())
  const statusColor = (s: string) => s === 'upcoming' ? '#0057FF' : s === 'completed' ? '#00C48C' : '#FF4C4C'

  if (authLoading || !user) return <div style={{ padding: 64, textAlign: 'center', color: '#6B7280' }}>Loading...</div>

  return (
    <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>My Bookings</h1>
      <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 24 }}>Your flight booking history</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {['All', 'Upcoming', 'Completed', 'Cancelled'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 18px', borderRadius: 50, fontSize: 13, border: filter === f ? 'none' : '1px solid #D1D5DB', background: filter === f ? '#0057FF' : '#fff', color: filter === f ? '#fff' : '#6B7280', cursor: 'pointer' }}>{f}</button>
        ))}
      </div>

      {loading ? (
        <div>{[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 100, marginBottom: 12 }} />)}</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 64 }}>
          <p style={{ fontSize: 48, marginBottom: 12 }}>🎫</p>
          <p style={{ fontSize: 18, fontWeight: 600, color: '#1A1A2E' }}>No bookings found</p>
          <p style={{ color: '#6B7280', fontSize: 14 }}>Book your first flight!</p>
        </div>
      ) : filtered.map(b => (
        <div key={b.id} style={{ background: '#fff', borderRadius: 14, border: '1px solid #E5E7EB', padding: '20px 24px', marginBottom: 12, transition: 'all 0.25s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#1A1A2E' }}>{b.from_city} → {b.to_city}</span>
                <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 50, fontWeight: 600, color: statusColor(b.status), background: `${statusColor(b.status)}15` }}>{b.status}</span>
              </div>
              <p style={{ color: '#6B7280', fontSize: 13 }}>{b.airline} · {b.flight_number} · {b.cabin_class}</p>
              <p style={{ color: '#6B7280', fontSize: 13 }}>PNR: <strong style={{ color: '#1A1A2E' }}>{b.pnr}</strong></p>
              <p style={{ color: '#6B7280', fontSize: 12 }}>Booked: {new Date(b.created_at).toLocaleDateString()}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 20, fontWeight: 700, color: '#0057FF' }}>₹{b.total_price.toLocaleString()}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                {b.status === 'upcoming' && (
                  <button onClick={() => handleCancel(b)} style={{ padding: '6px 14px', borderRadius: 50, border: '1px solid #FF4C4C', background: 'transparent', color: '#FF4C4C', fontSize: 12, cursor: 'pointer' }}>Cancel</button>
                )}
                <button style={{ padding: '6px 14px', borderRadius: 50, border: '1px solid #0057FF', background: 'transparent', color: '#0057FF', fontSize: 12, cursor: 'pointer' }}>⬇ Ticket</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
