'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const DESTINATIONS = [
  { city: 'Goa', country: 'India', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=75', price: 3299, cat: ['Domestic', 'Beach'] },
  { city: 'Jaipur', country: 'India', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&q=75', price: 2499, cat: ['Domestic', 'City'] },
  { city: 'Mumbai', country: 'India', img: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400&q=75', price: 2899, cat: ['Domestic', 'City'] },
  { city: 'Manali', country: 'India', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&q=75', price: 3999, cat: ['Domestic', 'Mountains'] },
  { city: 'Chennai', country: 'India', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=75', price: 3599, cat: ['Domestic', 'Beach'] },
  { city: 'Dubai', country: 'UAE', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=75', price: 12500, cat: ['International', 'City'] },
  { city: 'Bangkok', country: 'Thailand', img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=75', price: 9800, cat: ['International', 'City'] },
  { city: 'London', country: 'UK', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=75', price: 32000, cat: ['International', 'City'] },
  { city: 'Singapore', country: 'Singapore', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&q=75', price: 15500, cat: ['International', 'City'] },
  { city: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=75', price: 18000, cat: ['International', 'Beach'] },
  { city: 'Shimla', country: 'India', img: 'https://images.unsplash.com/photo-1597074866923-dc0589150a32?w=400&q=75', price: 3799, cat: ['Domestic', 'Mountains'] },
  { city: 'Maldives', country: 'Maldives', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=75', price: 25000, cat: ['International', 'Beach'] },
]

const FILTERS = ['All', 'Domestic', 'International', 'Beach', 'Mountains', 'City']

export default function DestinationsPage() {
  const router = useRouter()
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? DESTINATIONS : DESTINATIONS.filter(d => d.cat.includes(filter))

  const handleClick = (city: string) => {
    const params = new URLSearchParams({ from: 'Delhi', to: city, dep: '2026-04-26', trav: '1', cabin: 'economy', trip: 'one-way' })
    router.push(`/book/search?${params.toString()}`)
  }

  return (
    <div style={{ padding: '32px 24px', maxWidth: 1100, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>Popular Destinations ✈️</h1>
      <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 24 }}>Click a destination to search flights from Delhi</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '7px 18px', borderRadius: 50, fontSize: 13, border: filter === f ? 'none' : '1px solid #D1D5DB', background: filter === f ? '#0057FF' : '#fff', color: filter === f ? '#fff' : '#6B7280', cursor: 'pointer' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {filtered.map(d => (
          <div key={d.city} onClick={() => handleClick(d.city)} style={{
            borderRadius: 16, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            transition: 'all 0.25s', border: '1px solid #E5E7EB',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)' }}
          >
            <img src={d.img} alt={d.city} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            <div style={{ padding: '14px 16px', background: '#fff' }}>
              <p style={{ fontWeight: 700, color: '#1A1A2E', fontSize: 16 }}>{d.city}</p>
              <p style={{ color: '#6B7280', fontSize: 13 }}>{d.country}</p>
              <p style={{ color: '#0057FF', fontSize: 15, fontWeight: 700, marginTop: 4 }}>Flights from ₹{d.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
