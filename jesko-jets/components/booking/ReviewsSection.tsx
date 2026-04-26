'use client'
import { useRef } from 'react'

const REVIEWS = [
  { name: 'Priya M.', route: 'Delhi → Dubai ✈️', stars: 5, quote: 'Found my Delhi-Dubai ticket ₹1,400 cheaper than other sites! Booked in 3 minutes flat.', date: 'March 2026', initials: 'PM' },
  { name: 'Rahul S.', route: 'Mumbai → London ✈️', stars: 5, quote: 'Seamless booking experience. The fare comparison saved me thousands on my London trip!', date: 'February 2026', initials: 'RS' },
  { name: 'Ananya K.', route: 'Bengaluru → Singapore ✈️', stars: 4, quote: 'Great prices and easy interface. Wish they had more filter options but overall amazing.', date: 'January 2026', initials: 'AK' },
  { name: 'Vikram T.', route: 'Delhi → Mumbai ✈️', stars: 5, quote: 'Best platform for domestic flights. Got an unbeatable deal on my business class ticket.', date: 'March 2026', initials: 'VT' },
  { name: 'Sneha R.', route: 'Chennai → Bangkok ✈️', stars: 5, quote: 'International bookings made super easy. Love the add-on options for meals and baggage!', date: 'February 2026', initials: 'SR' },
  { name: 'Arjun P.', route: 'Hyderabad → Dubai ✈️', stars: 4, quote: 'Reliable service with transparent pricing. The coupon codes are a nice touch for savings.', date: 'January 2026', initials: 'AP' },
]

export default function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: number) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }

  return (
    <section style={{ background: '#F8FAFF', padding: '64px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: '#1A1A2E', marginBottom: 8 }}>What travelers say ✈️</h2>
        <p style={{ fontSize: 15, color: '#6B7280', marginBottom: 12 }}>2 million+ happy passengers</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#FFB800', fontSize: 18 }}>⭐⭐⭐⭐⭐</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#1A1A2E' }}>4.8 out of 5</span>
        </div>
        <p style={{ fontSize: 13, color: '#6B7280' }}>Based on 2,100,000 reviews</p>
      </div>

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto' }}>
        <button onClick={() => scroll(-1)} style={{
          position: 'absolute', left: -16, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
          width: 36, height: 36, borderRadius: '50%', border: '1px solid #E5E7EB',
          background: '#fff', cursor: 'pointer', fontSize: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>‹</button>
        <button onClick={() => scroll(1)} style={{
          position: 'absolute', right: -16, top: '50%', transform: 'translateY(-50%)', zIndex: 10,
          width: 36, height: 36, borderRadius: '50%', border: '1px solid #E5E7EB',
          background: '#fff', cursor: 'pointer', fontSize: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>›</button>

        <div ref={scrollRef} style={{
          display: 'flex', gap: 16, overflowX: 'auto', scrollSnapType: 'x mandatory',
          padding: '8px 0', scrollbarWidth: 'none',
        }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{
              minWidth: 280, maxWidth: 280, background: '#fff', borderRadius: 16,
              border: '0.5px solid #E5E7EB', padding: 20, scrollSnapAlign: 'start', flexShrink: 0,
            }}>
              <div style={{ color: '#FFB800', fontSize: 14, marginBottom: 12 }}>
                {'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}
              </div>
              <p style={{ fontSize: 14, color: '#6B7280', fontStyle: 'italic', lineHeight: 1.6, marginBottom: 16,
                display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}>
                &ldquo;{r.quote}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', background: '#0057FF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 13, fontWeight: 600,
                }}>{r.initials}</div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E' }}>{r.name}</p>
                  <p style={{ fontSize: 12, color: '#0057FF' }}>{r.route}</p>
                  <p style={{ fontSize: 12, color: '#9CA3AF' }}>{r.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
