'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

interface FlightData {
  id: number; airline: string; logo: string; flight_number: string
  from_city: string; from_code: string; to_city: string; to_code: string
  dep_time: string; arr_time: string; duration: string
  stops: string; stop_code: string | null; price: number
  cabin_class: string; baggage: string; refundable: boolean; meal: string
}

function SearchContent() {
  const router = useRouter()
  const params = useSearchParams()
  const from = params.get('from') || 'Delhi'
  const to = params.get('to') || 'Bengaluru'
  const cabin = params.get('cabin') || 'economy'
  const trav = Number(params.get('trav') || 1)
  const depDate = params.get('dep') || new Date().toISOString().split('T')[0]

  const [flights, setFlights] = useState<FlightData[]>([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('Cheapest')
  const [stopFilter, setStopFilter] = useState<string[]>([])
  const [airlineFilter, setAirlineFilter] = useState<string[]>([])

  useEffect(() => {
    async function fetch() {
      const { data, error } = await supabase.from('flights').select('*').ilike('from_city', `%${from}%`).ilike('to_city', `%${to}%`)
      if (!error && data && data.length > 0) setFlights(data)
      else {
        // Fallback: get all flights
        const { data: all } = await supabase.from('flights').select('*')
        setFlights(all || [])
      }
      setLoading(false)
    }
    fetch()
  }, [from, to])

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) => set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v])
  const uniqueAirlines = [...new Set(flights.map(f => f.airline))]

  let filtered = flights.filter(f => {
    if (stopFilter.length && !stopFilter.some(s => f.stops.includes(s))) return false
    if (airlineFilter.length && !airlineFilter.includes(f.airline)) return false
    return true
  })
  const parseDuration = (s: string) => {
    const hours = parseInt(s.match(/(\d+)h/)?.[1] || '0')
    const mins = parseInt(s.match(/(\d+)m/)?.[1] || '0')
    return hours * 60 + mins
  }

  if (sort === 'Cheapest') filtered.sort((a, b) => a.price - b.price)
  else if (sort === 'Fastest') filtered.sort((a, b) => parseDuration(a.duration) - parseDuration(b.duration))
  else if (sort === 'Earliest') filtered.sort((a, b) => a.dep_time.localeCompare(b.dep_time))

  const handleBook = (f: FlightData) => {
    const p = new URLSearchParams({
      fn: f.flight_number, airline: f.airline, logo: f.logo,
      from: f.from_city, fromCode: f.from_code, to: f.to_city, toCode: f.to_code,
      depTime: f.dep_time, arrTime: f.arr_time, dur: f.duration,
      depDate: depDate,
      price: String(f.price), cabin: f.cabin_class, trav: String(trav),
      stops: f.stops, baggage: f.baggage, meal: f.meal,
    })
    router.push(`/book/booking?${p.toString()}`)
  }

  if (loading) return (
    <div style={{ padding: '48px 24px', maxWidth: 1100, margin: '0 auto' }}>
      {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 100, marginBottom: 16 }} />)}
    </div>
  )

  return (
    <div style={{ padding: '32px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1A1A2E', marginBottom: 4 }}>
        Flights: {from} → {to}
      </h1>
      <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>{filtered.length} flights found · {trav} traveller{trav > 1 ? 's' : ''} · {cabin}</p>

      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {/* Sidebar */}
        <aside className="hidden md:block" style={{ width: 240, flexShrink: 0, background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 20, position: 'sticky', top: 80 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1A1A2E' }}>Filters</h3>
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#6B7280', marginBottom: 8, textTransform: 'uppercase' }}>Stops</p>
            {['Non-stop', '1 Stop', '2+'].map(s => (
              <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#1A1A2E', marginBottom: 6, cursor: 'pointer' }}>
                <input type="checkbox" checked={stopFilter.includes(s)} onChange={() => toggle(stopFilter, s, setStopFilter)} /> {s}
              </label>
            ))}
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#6B7280', marginBottom: 8, textTransform: 'uppercase' }}>Airlines</p>
            {uniqueAirlines.map(a => (
              <label key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#1A1A2E', marginBottom: 6, cursor: 'pointer' }}>
                <input type="checkbox" checked={airlineFilter.includes(a)} onChange={() => toggle(airlineFilter, a, setAirlineFilter)} /> {a}
              </label>
            ))}
          </div>
          <button onClick={() => { setStopFilter([]); setAirlineFilter([]) }} style={{ marginTop: 16, background: 'none', border: 'none', color: '#0057FF', fontSize: 12, cursor: 'pointer', textDecoration: 'underline' }}>Clear all</button>
        </aside>

        {/* Results */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {['Cheapest', 'Fastest', 'Earliest'].map(s => (
              <button key={s} onClick={() => setSort(s)} style={{ padding: '6px 16px', borderRadius: 50, fontSize: 12, border: sort === s ? 'none' : '1px solid #D1D5DB', background: sort === s ? '#0057FF' : '#fff', color: sort === s ? '#fff' : '#6B7280', cursor: 'pointer' }}>{s}</button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 64 }}>
              <p style={{ fontSize: 48, marginBottom: 12 }}>✈️</p>
              <p style={{ fontSize: 18, fontWeight: 600, color: '#1A1A2E' }}>No flights found</p>
              <p style={{ color: '#6B7280', fontSize: 14 }}>Try different dates or airports</p>
            </div>
          ) : filtered.map(f => (
            <div key={f.id} style={{
              background: '#fff', borderRadius: 14, border: '1px solid #E5E7EB',
              padding: '16px 24px', marginBottom: 12, transition: 'all 0.25s', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#0057FF'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,87,255,0.08)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ minWidth: 70 }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: '#EBF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#0057FF', marginBottom: 4 }}>{f.logo}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#1A1A2E' }}>{f.airline}</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>{f.flight_number}</div>
              </div>
              <div style={{ textAlign: 'center', minWidth: 55 }}><div style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>{f.dep_time}</div><div style={{ fontSize: 12, color: '#6B7280' }}>{f.from_code}</div></div>
              <div style={{ flex: 1, textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontSize: 11, color: '#6B7280' }}>{f.duration}</div>
                <div style={{ height: 1, background: '#D1D5DB', margin: '4px auto', maxWidth: 100 }} />
                <span style={{ fontSize: 11, padding: '2px 10px', borderRadius: 50, background: f.stops === 'Non-stop' ? '#ECFDF5' : '#FFF7ED', color: f.stops === 'Non-stop' ? '#059669' : '#D97706' }}>{f.stops}{f.stop_code ? ` · ${f.stop_code}` : ''}</span>
              </div>
              <div style={{ textAlign: 'center', minWidth: 55 }}><div style={{ fontSize: 20, fontWeight: 700, color: '#1A1A2E' }}>{f.arr_time}</div><div style={{ fontSize: 12, color: '#6B7280' }}>{f.to_code}</div></div>
              <div style={{ textAlign: 'right', minWidth: 110 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#0057FF' }}>₹{f.price.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: '#6B7280' }}>per person</div>
                <button onClick={() => handleBook(f)} style={{ marginTop: 8, padding: '7px 20px', borderRadius: 50, border: 'none', background: 'linear-gradient(135deg, #0057FF, #00B4D8)', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Book Now →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return <Suspense fallback={<div style={{ padding: 48, textAlign: 'center' }}>Loading...</div>}><SearchContent /></Suspense>
}
