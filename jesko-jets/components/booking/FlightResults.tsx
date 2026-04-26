'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export interface Flight {
  id: number; airline: string; logo: string; flightNo: string
  depTime: string; depCode: string; arrTime: string; arrCode: string
  duration: string; stops: string; stopCode?: string
  baggage: string; price: number; refundable: boolean
  meal: string; cancellation: string
}

const FALLBACK_FLIGHTS: Flight[] = [
  { id:1, airline:'IndiGo', logo:'6E', flightNo:'6E-204', depTime:'06:15', depCode:'DEL', arrTime:'08:30', arrCode:'BLR', duration:'2h 15m', stops:'Non-stop', baggage:'15kg + 7kg', price:3299, refundable:true, meal:'₹250 add-on', cancellation:'₹1,500 fee before 24h' },
  { id:2, airline:'Air India', logo:'AI', flightNo:'AI-505', depTime:'07:00', depCode:'DEL', arrTime:'09:45', arrCode:'BLR', duration:'2h 45m', stops:'Non-stop', baggage:'25kg + 7kg', price:4100, refundable:true, meal:'Included', cancellation:'₹2,000 fee before 24h' },
  { id:3, airline:'Vistara', logo:'UK', flightNo:'UK-850', depTime:'09:20', depCode:'DEL', arrTime:'12:30', arrCode:'BLR', duration:'3h 10m', stops:'1 Stop', stopCode:'BOM', baggage:'20kg + 7kg', price:4800, refundable:true, meal:'Included', cancellation:'₹1,800 fee before 24h' },
  { id:4, airline:'SpiceJet', logo:'SG', flightNo:'SG-161', depTime:'11:00', depCode:'DEL', arrTime:'13:05', arrCode:'BLR', duration:'2h 05m', stops:'Non-stop', baggage:'15kg + 7kg', price:2999, refundable:false, meal:'₹250 add-on', cancellation:'₹1,500 fee before 24h' },
  { id:5, airline:'Akasa', logo:'QP', flightNo:'QP-1302', depTime:'14:30', depCode:'DEL', arrTime:'16:40', arrCode:'BLR', duration:'2h 10m', stops:'Non-stop', baggage:'15kg + 7kg', price:3100, refundable:true, meal:'₹200 add-on', cancellation:'₹1,200 fee before 24h' },
  { id:6, airline:'IndiGo', logo:'6E', flightNo:'6E-988', depTime:'18:00', depCode:'DEL', arrTime:'20:15', arrCode:'BLR', duration:'2h 15m', stops:'Non-stop', baggage:'15kg + 7kg', price:3450, refundable:true, meal:'₹250 add-on', cancellation:'₹1,500 fee before 24h' },
]

const AIRLINES_FILTER = [
  { name: 'IndiGo', from: 3299 }, { name: 'Air India', from: 4100 },
  { name: 'Vistara', from: 4800 }, { name: 'SpiceJet', from: 2999 },
  { name: 'Akasa', from: 3100 },
]

interface Props { onSelect: (f: Flight) => void }

export default function FlightResults({ onSelect }: Props) {
  const [loading, setLoading] = useState(true)
  const [flights, setFlights] = useState<Flight[]>([])
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [sort, setSort] = useState('Cheapest')
  const [stopFilter, setStopFilter] = useState<string[]>([])
  const [airlineFilter, setAirlineFilter] = useState<string[]>([])
  const [timeFilter, setTimeFilter] = useState<string[]>([])

  useEffect(() => {
    async function fetchFlights() {
      try {
        const { data, error } = await supabase
          .from('flights')
          .select('*')
          .order('price', { ascending: true })

        if (error || !data || data.length === 0) {
          console.log('Using fallback flight data:', error?.message)
          setFlights(FALLBACK_FLIGHTS)
        } else {
          // Map snake_case DB columns to camelCase interface
          setFlights(data.map((f: Record<string, unknown>) => ({
            id: f.id as number,
            airline: f.airline as string,
            logo: f.logo as string,
            flightNo: (f.flight_no as string) || '',
            depTime: (f.dep_time as string) || '',
            depCode: (f.dep_code as string) || '',
            arrTime: (f.arr_time as string) || '',
            arrCode: (f.arr_code as string) || '',
            duration: (f.duration as string) || '',
            stops: (f.stops as string) || '',
            stopCode: (f.stop_code as string) || undefined,
            baggage: (f.baggage as string) || '',
            price: f.price as number,
            refundable: f.refundable as boolean,
            meal: (f.meal as string) || '',
            cancellation: (f.cancellation as string) || '',
          })))
        }
      } catch {
        console.log('Supabase unreachable, using fallback data')
        setFlights(FALLBACK_FLIGHTS)
      }
      setLoading(false)
    }
    fetchFlights()
  }, [])

  const toggleFilter = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
  }

  const clearFilters = () => { setStopFilter([]); setAirlineFilter([]); setTimeFilter([]) }

  let filtered = flights.filter(f => {
    if (stopFilter.length) {
      if (stopFilter.includes('Non-stop') && f.stops !== 'Non-stop') return false
      if (stopFilter.includes('1 Stop') && !f.stops.includes('1 Stop')) return false
    }
    if (airlineFilter.length && !airlineFilter.includes(f.airline)) return false
    if (timeFilter.length) {
      const h = parseInt(f.depTime.split(':')[0])
      const period = h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : h < 22 ? 'Evening' : 'Night'
      if (!timeFilter.includes(period)) return false
    }
    return true
  })

  if (sort === 'Cheapest') filtered.sort((a, b) => a.price - b.price)
  else if (sort === 'Fastest') filtered.sort((a, b) => a.duration.localeCompare(b.duration))
  else if (sort === 'Departure') filtered.sort((a, b) => a.depTime.localeCompare(b.depTime))
  else if (sort === 'Arrival') filtered.sort((a, b) => a.arrTime.localeCompare(b.arrTime))

  const seatGrid = () => {
    const seats = ['green','green','gray','green','gray','green','green','green','gray','green','green','green','green','gray','green','green','green','green']
    return (
      <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:4, maxWidth:120 }}>
        {seats.map((c, i) => (
          <div key={i} style={{ width:14, height:14, borderRadius:'50%', background: c === 'green' ? '#00C48C' : '#D1D5DB' }} />
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <section id="results" style={{ padding: '48px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 24 }}>
          <div className="hidden md:block" style={{ width: 260, flexShrink: 0 }}>
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{ height: 80, marginBottom: 16 }} />)}
          </div>
          <div style={{ flex: 1 }}>
            {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 100, marginBottom: 16 }} />)}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="results" className="fade-in-up" style={{ padding: '48px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {/* LEFT SIDEBAR */}
        <aside className="hidden md:block" style={{
          width: 260, flexShrink: 0, position: 'sticky', top: 80,
          background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 20,
        }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1A1A2E' }}>Filter Results</h3>

          {/* Stops */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#6B7280', marginBottom: 8 }}>Stops</p>
            {['Non-stop', '1 Stop', '2+ Stops'].map(s => (
              <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#1A1A2E', marginBottom: 6, cursor: 'pointer' }}>
                <input type="checkbox" checked={stopFilter.includes(s)} onChange={() => toggleFilter(stopFilter, s, setStopFilter)} />
                {s}
              </label>
            ))}
          </div>

          {/* Departure Time */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#6B7280', marginBottom: 8 }}>Departure Time</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {[
                { icon: '🌅', label: 'Morning', sub: '6am–12pm' },
                { icon: '☀️', label: 'Afternoon', sub: '12–6pm' },
                { icon: '🌆', label: 'Evening', sub: '6–10pm' },
                { icon: '🌙', label: 'Night', sub: '10pm–6am' },
              ].map(t => (
                <button key={t.label} onClick={() => toggleFilter(timeFilter, t.label, setTimeFilter)} style={{
                  padding: '8px 6px', borderRadius: 8, fontSize: 11, textAlign: 'center',
                  border: timeFilter.includes(t.label) ? '2px solid #0057FF' : '1px solid #E5E7EB',
                  background: timeFilter.includes(t.label) ? '#EBF0FF' : '#fff', cursor: 'pointer',
                }}>
                  {t.icon}<br />{t.label}<br /><span style={{ color: '#9CA3AF', fontSize: 10 }}>{t.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Airlines */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#6B7280', marginBottom: 8 }}>Airlines</p>
            {AIRLINES_FILTER.map(a => (
              <label key={a.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: '#1A1A2E', marginBottom: 6, cursor: 'pointer' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input type="checkbox" checked={airlineFilter.includes(a.name)} onChange={() => toggleFilter(airlineFilter, a.name, setAirlineFilter)} />
                  {a.name}
                </span>
                <span style={{ fontSize: 11, color: '#6B7280' }}>from ₹{a.from.toLocaleString()}</span>
              </label>
            ))}
          </div>

          <button onClick={clearFilters} style={{
            background: 'none', border: 'none', color: '#0057FF', fontSize: 13,
            cursor: 'pointer', textDecoration: 'underline',
          }}>Clear All Filters</button>
        </aside>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1 }}>
          {/* Top bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontSize: 14, color: '#6B7280' }}>{filtered.length} flights found: Delhi → Bengaluru</p>
            <div style={{ display: 'flex', gap: 6 }}>
              {['Cheapest', 'Fastest', 'Departure', 'Arrival'].map(s => (
                <button key={s} onClick={() => setSort(s)} style={{
                  padding: '6px 14px', borderRadius: 50, fontSize: 12,
                  border: sort === s ? 'none' : '1px solid #D1D5DB',
                  background: sort === s ? '#0057FF' : 'transparent',
                  color: sort === s ? '#fff' : '#6B7280', cursor: 'pointer',
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Flight Cards */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 0' }}>
              <div style={{ fontSize: 48, color: '#D1D5DB', marginBottom: 16 }}>✈️</div>
              <p style={{ fontSize: 18, fontWeight: 600, color: '#1A1A2E', marginBottom: 8 }}>No flights match your filters</p>
              <button onClick={clearFilters} style={{ background: 'none', border: 'none', color: '#0057FF', fontSize: 14, cursor: 'pointer', textDecoration: 'underline' }}>
                Try adjusting the filters
              </button>
            </div>
          ) : filtered.map(f => (
            <div key={f.id} style={{
              background: '#fff', borderRadius: 12, border: '0.5px solid #E5E7EB',
              marginBottom: 12, transition: 'all 0.25s', cursor: 'pointer',
            }}
              onMouseEnter={e => { (e.currentTarget).style.borderColor = '#0057FF'; (e.currentTarget).style.transform = 'translateY(-2px)'; (e.currentTarget).style.boxShadow = '0 4px 16px rgba(0,87,255,0.1)' }}
              onMouseLeave={e => { (e.currentTarget).style.borderColor = '#E5E7EB'; (e.currentTarget).style.transform = 'translateY(0)'; (e.currentTarget).style.boxShadow = 'none' }}
            >
              <div onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}
                style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                {/* Airline */}
                <div style={{ minWidth: 80 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, background: '#EBF0FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 700, color: '#0057FF', marginBottom: 4,
                  }}>{f.logo}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E' }}>{f.airline}</div>
                  <div style={{ fontSize: 12, color: '#6B7280' }}>{f.flightNo}</div>
                </div>
                {/* Departure */}
                <div style={{ textAlign: 'center', minWidth: 60 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#1A1A2E' }}>{f.depTime}</div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>{f.depCode}</div>
                </div>
                {/* Duration */}
                <div style={{ flex: 1, textAlign: 'center', minWidth: 100 }}>
                  <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 4 }}>{f.duration}</div>
                  <div style={{ height: 1, background: '#D1D5DB', margin: '0 auto', maxWidth: 120 }} />
                  <span style={{
                    display: 'inline-block', marginTop: 6, fontSize: 11, padding: '2px 10px',
                    borderRadius: 50,
                    background: f.stops === 'Non-stop' ? '#ECFDF5' : '#FFF7ED',
                    color: f.stops === 'Non-stop' ? '#059669' : '#D97706',
                  }}>{f.stops}{f.stopCode ? ` · ${f.stopCode}` : ''}</span>
                </div>
                {/* Arrival */}
                <div style={{ textAlign: 'center', minWidth: 60 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#1A1A2E' }}>{f.arrTime}</div>
                  <div style={{ fontSize: 13, color: '#6B7280' }}>{f.arrCode}</div>
                </div>
                {/* Baggage */}
                <div className="hidden md:block" style={{ fontSize: 12, color: '#6B7280', minWidth: 80 }}>
                  🧳 {f.baggage}
                </div>
                {/* Price + Select */}
                <div style={{ textAlign: 'right', minWidth: 100 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#0057FF' }}>₹{f.price.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: '#6B7280' }}>per person</div>
                  <div style={{ fontSize: 11, color: f.refundable ? '#059669' : '#D97706' }}>
                    {f.refundable ? 'Refundable' : 'Non-refundable'}
                  </div>
                  <button onClick={e => { e.stopPropagation(); onSelect(f) }} style={{
                    marginTop: 8, padding: '6px 16px', borderRadius: 50, border: 'none',
                    background: '#0057FF', color: '#fff', fontSize: 12, fontWeight: 600,
                    cursor: 'pointer', transition: 'all 0.25s',
                  }}>SELECT →</button>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedId === f.id && (
                <div style={{
                  borderTop: '1px solid #E5E7EB', padding: '16px 24px',
                  display: 'flex', gap: 32, flexWrap: 'wrap', fontSize: 13, color: '#6B7280',
                }}>
                  <div><strong>Baggage:</strong> Check-in {f.baggage.split('+')[0].trim()}, Cabin {f.baggage.split('+')[1]?.trim()}</div>
                  <div><strong>Meal:</strong> {f.meal}</div>
                  <div><strong>Cancellation:</strong> {f.cancellation}</div>
                  <div>
                    <strong>Seat Preview:</strong>
                    <div style={{ marginTop: 6 }}>{seatGrid()}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
