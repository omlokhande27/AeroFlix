'use client'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import FlightResults from '@/components/booking/FlightResults'

export interface Flight {
  id: number; airline: string; logo: string; flightNo: string
  depTime: string; depCode: string; arrTime: string; arrCode: string
  duration: string; stops: string; stopCode?: string
  baggage: string; price: number; refundable: boolean
}

const MOCK_FLIGHTS: Flight[] = [
  { id: 1, airline: 'IndiGo', logo: '6E', flightNo: '6E-204', depTime: '06:15', depCode: 'DEL', arrTime: '08:30', arrCode: 'BOM', duration: '2h 15m', stops: 'Non-stop', price: 3499, refundable: false, baggage: '15kg' },
  { id: 2, airline: 'Air India', logo: 'AI', flightNo: 'AI-505', depTime: '07:00', depCode: 'DEL', arrTime: '09:15', arrCode: 'BOM', duration: '2h 15m', stops: 'Non-stop', price: 4100, refundable: true, baggage: '25kg' },
  { id: 3, airline: 'Vistara', logo: 'UK', flightNo: 'UK-850', depTime: '09:20', depCode: 'DEL', arrTime: '11:30', arrCode: 'BOM', duration: '2h 10m', stops: 'Non-stop', price: 4800, refundable: true, baggage: '20kg' },
  { id: 4, airline: 'SpiceJet', logo: 'SG', flightNo: 'SG-161', depTime: '11:00', depCode: 'DEL', arrTime: '13:05', arrCode: 'BOM', duration: '2h 05m', stops: 'Non-stop', price: 3299, refundable: false, baggage: '15kg' },
  { id: 5, airline: 'Akasa Air', logo: 'QP', flightNo: 'QP-1302', depTime: '14:30', depCode: 'DEL', arrTime: '18:40', arrCode: 'BOM', duration: '4h 10m', stops: '1 Stop', stopCode: 'AMD', price: 3100, refundable: true, baggage: '15kg' },
  { id: 6, airline: 'IndiGo', logo: '6E', flightNo: '6E-988', depTime: '18:00', depCode: 'DEL', arrTime: '20:15', arrCode: 'BOM', duration: '2h 15m', stops: 'Non-stop', price: 3850, refundable: true, baggage: '15kg' },
  { id: 7, airline: 'Vistara', logo: 'UK', flightNo: 'UK-995', depTime: '20:30', depCode: 'DEL', arrTime: '22:45', arrCode: 'BOM', duration: '2h 15m', stops: 'Non-stop', price: 5200, refundable: true, baggage: '20kg' },
  { id: 8, airline: 'Air India', logo: 'AI', flightNo: 'AI-888', depTime: '22:15', depCode: 'DEL', arrTime: '00:30', arrCode: 'BOM', duration: '2h 15m', stops: 'Non-stop', price: 3900, refundable: false, baggage: '25kg' },
]

function SearchContent() {
  const params = useSearchParams()
  const from = params.get('from') || 'Delhi'
  const to = params.get('to') || 'Mumbai'
  const cabin = params.get('cabin') || 'Economy'
  const trav = params.get('trav') || '1'
  const depDate = params.get('dep') || '26 Apr'

  // State
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  
  // Filters
  const [priceRange, setPriceRange] = useState(50000)
  const [airlines, setAirlines] = useState<string[]>([])
  const [stops, setStops] = useState<string[]>([])
  const [depTimes, setDepTimes] = useState<string[]>([])
  const [duration, setDuration] = useState(24)
  const [refundable, setRefundable] = useState(false)
  const [sort, setSort] = useState('Cheapest')

  const resetFilters = () => {
    setPriceRange(50000)
    setAirlines([])
    setStops([])
    setDepTimes([])
    setDuration(24)
    setRefundable(false)
  }

  const uniqueAirlines = Array.from(new Set(MOCK_FLIGHTS.map(f => f.airline)))

  // Filter Logic
  const filteredFlights = MOCK_FLIGHTS.filter(f => {
    if (f.price > priceRange) return false
    if (airlines.length > 0 && !airlines.includes(f.airline)) return false
    if (stops.length > 0 && !stops.includes(f.stops)) return false
    if (refundable && !f.refundable) return false
    
    const durHours = parseInt(f.duration.split('h')[0])
    if (durHours > duration) return false
    
    if (depTimes.length > 0) {
      const h = parseInt(f.depTime.split(':')[0])
      let period = ''
      if (h >= 6 && h < 12) period = 'Morning 6-12'
      else if (h >= 12 && h < 18) period = 'Afternoon 12-18'
      else if (h >= 18 && h <= 24) period = 'Evening 18-24'
      else period = 'Night 0-6'
      if (!depTimes.includes(period)) return false
    }
    return true
  })

  // Sort Logic
  if (sort === 'Cheapest') filteredFlights.sort((a,b) => a.price - b.price)
  if (sort === 'Fastest') {
    const parseMins = (d: string) => parseInt(d.split('h')[0]) * 60 + parseInt(d.split('m')[0] || '0')
    filteredFlights.sort((a,b) => parseMins(a.duration) - parseMins(b.duration))
  }
  if (sort === 'Earliest') filteredFlights.sort((a,b) => a.depTime.localeCompare(b.depTime))
  if (sort === 'Best Value') filteredFlights.sort((a,b) => a.price - b.price) // simplistic best value mock

  const toggleArr = (arr: string[], val: string, setter: any) => {
    setter(arr.includes(val) ? arr.filter((x: string) => x !== val) : [...arr, val])
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 flex flex-col md:flex-row gap-6">
        
        {/* Mobile Filters Button */}
        <div className="md:hidden flex justify-between items-center mb-2">
          <button onClick={() => setShowMobileFilters(true)} className="bg-white border border-gray-300 rounded-lg px-4 py-2 font-medium text-[#0A0F1E] shadow-sm flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
            Filters
          </button>
        </div>

        {/* Left Sidebar */}
        <aside className={`fixed inset-0 z-50 bg-black/50 md:bg-transparent md:static md:block md:w-72 flex-shrink-0 transition-opacity ${showMobileFilters ? 'opacity-100' : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'}`}>
          <div className={`absolute bottom-0 left-0 right-0 max-h-[85vh] md:max-h-none top-auto md:top-20 bg-white rounded-t-3xl p-6 md:p-6 md:rounded-2xl md:static border border-gray-200 shadow-2xl md:shadow-sm overflow-y-auto transform transition-transform ${showMobileFilters ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}`}>
            <div className="flex justify-between items-center mb-6 md:mb-4">
              <h2 className="text-lg font-bold text-[#0A0F1E]">Filters</h2>
              <button className="md:hidden text-gray-500 bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center" onClick={() => setShowMobileFilters(false)}>✕</button>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-[#0A0F1E] mb-3 block">Price Range (up to ₹{priceRange.toLocaleString()})</label>
              <input type="range" min="0" max="50000" step="500" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full accent-[#2563EB]" />
              <div className="flex justify-between text-xs text-gray-500 mt-1"><span>₹0</span><span>₹50,000</span></div>
            </div>

            {/* Stops */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-[#0A0F1E] mb-3 block">Stops</label>
              <div className="flex flex-wrap gap-2">
                {['Non-stop', '1 Stop', '2+'].map(s => (
                  <button key={s} onClick={() => toggleArr(stops, s, setStops)} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${stops.includes(s) ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Departure Time */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-[#0A0F1E] mb-3 block">Departure Time</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Morning 6-12', icon: '🌅' },
                  { label: 'Afternoon 12-18', icon: '☀️' },
                  { label: 'Evening 18-24', icon: '🌆' },
                  { label: 'Night 0-6', icon: '🌙' }
                ].map(t => (
                  <button key={t.label} onClick={() => toggleArr(depTimes, t.label, setDepTimes)} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-colors ${depTimes.includes(t.label) ? 'bg-[#EBF0FF] border-[#2563EB] text-[#2563EB]' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                    <span className="text-2xl mb-1">{t.icon}</span>
                    <span className="text-[10px] font-bold text-center leading-tight uppercase tracking-wider">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Airlines */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-[#0A0F1E] mb-3 block">Airlines</label>
              <div className="space-y-3">
                {uniqueAirlines.map(a => {
                  const logo = MOCK_FLIGHTS.find(f => f.airline === a)?.logo
                  return (
                    <label key={a} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" checked={airlines.includes(a)} onChange={() => toggleArr(airlines, a, setAirlines)} className="w-4 h-4 text-[#2563EB] rounded border-gray-300 focus:ring-[#2563EB]" />
                      <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[10px] font-bold text-[#2563EB] group-hover:scale-105 transition-transform">{logo}</div>
                      <span className="text-sm font-medium text-gray-700">{a}</span>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Duration */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-[#0A0F1E] mb-3 block">Max Duration ({duration}h)</label>
              <input type="range" min="2" max="24" step="1" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full accent-[#2563EB]" />
            </div>

            {/* Refundable */}
            <div className="mb-8 flex items-center justify-between">
              <label className="text-sm font-semibold text-[#0A0F1E]">Refundable only</label>
              <button onClick={() => setRefundable(!refundable)} className={`w-11 h-6 rounded-full relative transition-colors ${refundable ? 'bg-[#2563EB]' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${refundable ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>

            <button onClick={resetFilters} className="w-full text-center text-[#2563EB] font-bold text-sm hover:underline py-2">
              Reset All Filters
            </button>
          </div>
        </aside>

        {/* Right Results Column */}
        <div className="flex-1">
          {/* Top Bar */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-black text-[#0A0F1E] flex items-center gap-3">
                  {from} 
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg> 
                  {to}
                </h1>
                <p className="text-sm text-gray-500 mt-1.5 font-medium">{depDate} • {trav} Traveller{parseInt(trav) > 1 ? 's' : ''} • {cabin}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Cheapest', 'Fastest', 'Earliest', 'Best Value'].map(s => (
                  <button key={s} onClick={() => setSort(s)} className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${sort === s ? 'bg-[#0A0F1E] text-white border-[#0A0F1E]' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mb-4 text-sm font-semibold text-gray-600">
            Showing {filteredFlights.length} flights
          </div>

          {/* Results List */}
          <FlightResults flights={filteredFlights} />
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-lg font-bold text-[#0A0F1E]">Loading your perfect flights...</div>}>
      <SearchContent />
    </Suspense>
  )
}
