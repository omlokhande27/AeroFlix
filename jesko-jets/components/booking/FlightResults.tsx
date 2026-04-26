'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import type { Flight } from '@/app/book/search/page'

interface Props {
  flights: Flight[]
}

export default function FlightResults({ flights }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [alerts, setAlerts] = useState<Record<number, boolean>>({})

  useEffect(() => {
    // Show skeletons for 1.5s on mount
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const toggleAlert = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    setAlerts(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSelect = (f: Flight, fareClass: string, priceOffset: number) => {
    const finalPrice = f.price + priceOffset
    const p = new URLSearchParams({
      fn: f.flightNo, airline: f.airline, fromCode: f.depCode, toCode: f.arrCode,
      price: String(finalPrice), cabin: fareClass,
    })
    router.push(`/book/booking?${p.toString()}`)
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse flex flex-col md:flex-row gap-6 items-center">
             <div className="h-12 w-12 bg-gray-100 rounded-xl shrink-0"></div>
             <div className="flex-1 space-y-4 w-full">
               <div className="h-4 bg-gray-100 rounded-full w-1/4"></div>
               <div className="h-3 bg-gray-100 rounded-full w-3/4"></div>
             </div>
             <div className="w-24 space-y-3 shrink-0">
               <div className="h-6 bg-gray-100 rounded-full w-full"></div>
               <div className="h-8 bg-gray-100 rounded-xl w-full"></div>
             </div>
          </div>
        ))}
      </div>
    )
  }

  if (flights.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-gray-100">
        <div className="text-5xl mb-6 opacity-80">✈️</div>
        <h3 className="text-xl font-black text-[#0A0F1E] mb-2">No flights match your filters</h3>
        <p className="text-gray-500 font-medium">Try adjusting your sidebar filters or picking another date.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {flights.map(f => (
        <div key={f.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-all duration-300 ${expandedId === f.id ? 'border-[#2563EB] shadow-md' : 'border-gray-200 hover:border-[#2563EB] hover:shadow-md'}`}>
          <div className="p-5 relative cursor-pointer" onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}>
            
            {/* Alert Bell */}
            <button 
              onClick={(e) => toggleAlert(e, f.id)} 
              className={`absolute top-4 right-4 transition-colors z-10 ${alerts[f.id] ? 'text-amber-500' : 'text-gray-300 hover:text-amber-400'}`}
              title="Set Price Alert"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={alerts[f.id] ? "#f59e0b" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
            </button>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pr-6">
              
              {/* Airline Info */}
              <div className="flex items-center gap-4 w-48 shrink-0">
                <div className="w-11 h-11 rounded-xl bg-[#EBF0FF] border border-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-black text-sm">
                  {f.logo}
                </div>
                <div>
                  <div className="font-bold text-[#0A0F1E] text-sm">{f.airline}</div>
                  <div className="text-xs text-gray-500 font-medium mt-0.5">{f.flightNo}</div>
                </div>
              </div>

              {/* Flight Timeline */}
              <div className="flex-1 flex items-center justify-center gap-4 w-full py-2 md:py-0">
                <div className="text-right">
                  <div className="text-2xl font-black text-[#0A0F1E]">{f.depTime}</div>
                  <div className="text-xs text-gray-500 font-bold tracking-wider">{f.depCode}</div>
                </div>
                
                <div className="flex-1 flex flex-col items-center max-w-[200px]">
                  <div className="text-xs text-gray-500 mb-1.5 font-semibold">{f.duration}</div>
                  <div className="w-full relative flex items-center">
                    <div className="h-[2px] bg-gray-200 w-full rounded-full"></div>
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-[2.5px] border-white shadow-sm ${f.stops === 'Non-stop' ? 'bg-[#00C48C]' : 'bg-amber-500'}`}></div>
                  </div>
                  <div className={`text-[10px] mt-1.5 font-bold tracking-wide uppercase ${f.stops === 'Non-stop' ? 'text-[#00C48C]' : 'text-amber-600'}`}>
                    {f.stops} {f.stopCode && `via ${f.stopCode}`}
                  </div>
                </div>

                <div className="text-left">
                  <div className="text-2xl font-black text-[#0A0F1E]">{f.arrTime}</div>
                  <div className="text-xs text-gray-500 font-bold tracking-wider">{f.arrCode}</div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="md:text-right shrink-0 min-w-[140px] flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center w-full md:w-auto">
                <div>
                  <div className="text-[26px] font-black text-[#0A0F1E] tracking-tight">₹{f.price.toLocaleString()}</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2 mt-0.5">per adult</div>
                </div>
                <button className={`transition-colors text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 ${expandedId === f.id ? 'bg-[#0A0F1E] text-white' : 'bg-[#EBF0FF] text-[#2563EB] hover:bg-[#2563EB] hover:text-white'}`}>
                  View Fares 
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`transform transition-transform ${expandedId === f.id ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
              </div>

            </div>
          </div>

          {/* Accordion */}
          <AnimatePresence>
            {expandedId === f.id && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-gray-50 border-t border-gray-100 overflow-hidden"
              >
                <div className="p-5 flex flex-col gap-3">
                  {/* Economy Saver */}
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 hover:border-[#2563EB] transition-colors group">
                    <div>
                      <div className="font-bold text-sm text-[#0A0F1E]">Economy Saver</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2 mt-1 font-medium">
                        <span>🧳 {f.baggage}</span>
                        <span>•</span>
                        <span className="text-red-500 flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Non-refundable</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="font-black text-lg text-[#0A0F1E]">₹{f.price.toLocaleString()}</div>
                      <button onClick={() => handleSelect(f, 'Economy Saver', 0)} className="bg-[#0A0F1E] text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#2563EB] transition-colors shadow-sm">Select</button>
                    </div>
                  </div>
                  
                  {/* Economy Flex */}
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200 hover:border-[#2563EB] transition-colors group">
                    <div>
                      <div className="font-bold text-sm text-[#0A0F1E]">Economy Flex</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2 mt-1 font-medium">
                        <span>🧳 {f.baggage} + 5kg</span>
                        <span>•</span>
                        <span className="text-[#00C48C] flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Free Cancellation</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="font-black text-lg text-[#0A0F1E]">₹{(f.price + 1500).toLocaleString()}</div>
                      <button onClick={() => handleSelect(f, 'Economy Flex', 1500)} className="bg-[#0A0F1E] text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#2563EB] transition-colors shadow-sm">Select</button>
                    </div>
                  </div>

                  {/* Business */}
                  <div className="flex items-center justify-between bg-[#0A0F1E] p-4 rounded-xl shadow-lg group">
                    <div>
                      <div className="font-bold text-sm text-white">Business Class</div>
                      <div className="text-xs text-gray-300 flex items-center gap-2 mt-1 font-medium">
                        <span>🧳 35kg + 10kg</span>
                        <span>•</span>
                        <span className="text-[#38BDF8] flex items-center gap-1"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Fully Refundable + Priority Meals</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="font-black text-lg text-white">₹{(f.price * 3).toLocaleString()}</div>
                      <button onClick={() => handleSelect(f, 'Business', f.price * 2)} className="bg-white text-[#0A0F1E] px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#2563EB] hover:text-white transition-colors shadow-sm">Select</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
