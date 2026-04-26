'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FlightStatusPage() {
  const [searchMode, setSearchMode] = useState<'flight' | 'route'>('flight')
  const [isSearching, setIsSearching] = useState(false)
  const [showResult, setShowResult] = useState(false)
  
  const [notifyToggle, setNotifyToggle] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setShowResult(false)
    setTimeout(() => {
      setIsSearching(false)
      setShowResult(true)
    }, 1200)
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-32">
      
      {/* --- HEADER --- */}
      <div className="bg-[#0A0F1E] pt-28 pb-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#38BDF8] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
        <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-[#2563EB] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-[56px] font-black text-white tracking-tight leading-tight mb-4">
            Live Flight Tracker
          </h1>
          <p className="text-[#38BDF8] font-black uppercase tracking-widest text-sm md:text-base">
            Get real-time updates and delay predictions
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-20">
        
        {/* --- SEARCH SECTION --- */}
        <div className="bg-white rounded-[32px] p-6 md:p-10 shadow-xl border border-gray-100 mb-8 relative">
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-gray-50 p-2 rounded-2xl border border-gray-100">
            <button onClick={() => setSearchMode('flight')} className={`flex-1 py-3.5 font-black text-xs uppercase tracking-widest rounded-xl transition-all ${searchMode === 'flight' ? 'bg-white text-[#2563EB] shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#0A0F1E]'}`}>By Flight Number</button>
            <button onClick={() => setSearchMode('route')} className={`flex-1 py-3.5 font-black text-xs uppercase tracking-widest rounded-xl transition-all ${searchMode === 'route' ? 'bg-white text-[#2563EB] shadow-sm' : 'bg-transparent text-gray-500 hover:text-[#0A0F1E]'}`}>By Route</button>
          </div>
          
          <form onSubmit={handleSearch}>
            <AnimatePresence mode="wait">
              {searchMode === 'flight' ? (
                <motion.div key="flight" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">Airline</label>
                    <select className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] focus:bg-white cursor-pointer appearance-none transition-colors">
                      <option>IndiGo (6E)</option>
                      <option>Air India (AI)</option>
                      <option>Vistara (UK)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">Flight Number</label>
                    <input type="text" placeholder="e.g. 204" required className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">Date</label>
                    <input type="date" required defaultValue="2026-04-26" className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] transition-colors" />
                  </div>
                </motion.div>
              ) : (
                <motion.div key="route" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">From</label>
                    <select className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] cursor-pointer appearance-none transition-colors">
                      <option>New Delhi (DEL)</option>
                      <option>Mumbai (BOM)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">To</label>
                    <select className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] cursor-pointer appearance-none transition-colors">
                      <option>Mumbai (BOM)</option>
                      <option>Bengaluru (BLR)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">Date</label>
                    <input type="date" required defaultValue="2026-04-26" className="w-full border-2 border-gray-100 bg-white rounded-xl px-4 py-4 font-bold text-[#0A0F1E] focus:outline-none focus:border-[#2563EB] transition-colors" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="flex justify-end pt-2 border-t border-gray-100">
              <button type="submit" disabled={isSearching} className="w-full md:w-auto bg-[#0A0F1E] hover:bg-[#2563EB] text-white font-black px-12 py-4 rounded-xl shadow-lg transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3 disabled:opacity-70 mt-4 md:mt-6">
                {isSearching ? <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span> : 'Track Flight'}
              </button>
            </div>
          </form>
        </div>

        {/* --- RESULT CARD --- */}
        <AnimatePresence>
          {showResult && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[32px] p-6 md:p-12 shadow-2xl shadow-blue-900/5 border border-gray-100 mb-12 relative overflow-hidden">
              
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-[#00C48C] to-transparent opacity-80"></div>

              {/* HEADER & BADGE */}
              <div className="text-center mb-16 mt-4 relative z-10">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="inline-block bg-[#ECFDF5] border border-[#A7F3D0] px-6 py-2.5 rounded-full mb-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center">
                      <div className="w-3.5 h-3.5 bg-[#00C48C] rounded-full animate-ping absolute opacity-60"></div>
                      <div className="w-2.5 h-2.5 bg-[#00C48C] rounded-full relative z-10 shadow-sm"></div>
                    </div>
                    <span className="text-[#00C48C] font-black tracking-widest uppercase text-xs">ON TIME</span>
                  </div>
                </motion.div>
                
                <h2 className="text-4xl md:text-[44px] font-black text-[#0A0F1E] tracking-tight mb-2">IndiGo 6E-204</h2>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">New Delhi (DEL) → Mumbai (BOM)</p>
              </div>

              {/* ANIMATED FLIGHT PATH */}
              <div className="w-full max-w-2xl mx-auto overflow-hidden relative pb-12">
                <svg viewBox="0 0 500 120" className="w-full h-auto overflow-visible relative z-0">
                  <path d="M 50 90 Q 250 10 450 90" fill="none" stroke="#E5E7EB" strokeWidth="4" strokeDasharray="12 12" strokeLinecap="round" />
                  
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 0.6 }}
                    transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
                    d="M 50 90 Q 250 10 450 90" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" 
                  />
                  
                  <circle cx="50" cy="90" r="10" fill="#fff" stroke="#38BDF8" strokeWidth="5" className="drop-shadow-sm" />
                  <circle cx="450" cy="90" r="10" fill="#fff" stroke="#E5E7EB" strokeWidth="5" className="drop-shadow-sm" />
                  
                  <text x="50" y="130" textAnchor="middle" fill="#0A0F1E" fontSize="18" fontWeight="900" className="drop-shadow-sm">DEL</text>
                  <text x="450" y="130" textAnchor="middle" fill="#9CA3AF" fontSize="18" fontWeight="900">BOM</text>
                  
                  {/* Plane Icon Group animated via CSS offsetPath logic natively handled by framer motion */}
                  <motion.g
                    initial={{ offsetDistance: "0%" }}
                    animate={{ offsetDistance: "60%" }}
                    transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
                    style={{ offsetPath: `path('M 50 90 Q 250 10 450 90')`, offsetRotate: "auto" }}
                  >
                    <circle cx="0" cy="0" r="22" fill="#EBF0FF" className="drop-shadow-md" />
                    {/* Rotated plane natively to face East initially so offsetRotate aligns it perfectly */}
                    <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#2563EB" transform="translate(-12, -12) rotate(90 12 12)" />
                  </motion.g>
                </svg>
              </div>

              {/* DETAILS GRID */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 mt-8 relative z-10">
                <div className="bg-[#F8FAFC] rounded-[24px] p-6 border border-gray-100 shadow-sm text-center flex flex-col justify-center transition-transform hover:-translate-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">Scheduled Dep</p>
                  <p className="font-black text-[#0A0F1E] text-[28px] mb-1 leading-none">06:20</p>
                  <p className="text-[11px] text-[#00C48C] font-black uppercase tracking-widest mt-2">Act: 06:20</p>
                </div>
                <div className="bg-[#F8FAFC] rounded-[24px] p-6 border border-gray-100 shadow-sm text-center flex flex-col justify-center transition-transform hover:-translate-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">Scheduled Arr</p>
                  <p className="font-black text-[#0A0F1E] text-[28px] mb-1 leading-none">08:10</p>
                  <p className="text-[11px] text-[#F59E0B] font-black uppercase tracking-widest mt-2">Est: 08:25</p>
                </div>
                <div className="bg-[#F8FAFC] rounded-[24px] p-6 border border-gray-100 shadow-sm text-center flex flex-col justify-center transition-transform hover:-translate-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-3">Terminal / Gate</p>
                  <p className="font-black text-[#0A0F1E] text-2xl mb-1 leading-none">T2 <span className="text-gray-300 mx-1.5 font-light">|</span> B14</p>
                  <p className="text-[10px] text-[#2563EB] bg-[#EBF0FF] px-2 py-1 rounded mx-auto mt-2 font-black uppercase tracking-widest">Boarding Open</p>
                </div>
                <div className="bg-[#F8FAFC] rounded-[24px] p-6 border border-gray-100 shadow-sm text-center flex flex-col justify-center transition-transform hover:-translate-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-2">Aircraft</p>
                  <p className="font-black text-[#0A0F1E] text-lg mb-1 mt-1 leading-none">Airbus A320</p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-3">Duration 1h 55m</p>
                </div>
              </motion.div>

              {/* ON-TIME CONFIDENCE METER */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mb-10 bg-[#F8FAFC] rounded-[24px] p-6 md:p-8 border border-gray-100">
                <div className="flex justify-between items-end mb-5">
                  <p className="text-sm font-black text-[#0A0F1E] flex items-center gap-2 uppercase tracking-widest"><span className="text-xl">📊</span> On-time Confidence</p>
                  <p className="text-lg font-black text-[#00C48C] bg-[#ECFDF5] px-3 py-1 rounded-lg border border-[#A7F3D0]">87%</p>
                </div>
                <div className="h-3.5 w-full bg-gray-200 rounded-full overflow-hidden mb-4 shadow-inner">
                  <motion.div initial={{ width: 0 }} animate={{ width: '87%' }} transition={{ duration: 1.5, delay: 1.2, ease: "easeOut" }} className="h-full bg-gradient-to-r from-[#00C48C] to-[#10B981] rounded-full relative">
                    <div className="absolute top-0 bottom-0 right-0 w-10 bg-gradient-to-l from-white/30 to-transparent"></div>
                  </motion.div>
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Calculated based on the last 90 days of historic flight data</p>
              </motion.div>

              {/* NOTIFICATION SUBSCRIBE */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="border-2 border-gray-100 rounded-[24px] p-6 bg-white shadow-sm hover:border-[#2563EB]/30 transition-colors">
                <div className="flex justify-between items-center cursor-pointer group" onClick={() => setNotifyToggle(!notifyToggle)}>
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${notifyToggle ? 'bg-[#2563EB] text-white shadow-md' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                    </div>
                    <span className="font-black text-[#0A0F1E] text-sm md:text-base">Notify me about updates for this flight</span>
                  </div>
                  <div className="relative">
                    <div className={`w-14 h-8 rounded-full transition-colors ${notifyToggle ? 'bg-[#2563EB]' : 'bg-gray-200'}`}></div>
                    <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm transition-transform ${notifyToggle ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </div>
                </div>
                
                <AnimatePresence>
                  {notifyToggle && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        {isSubscribed ? (
                          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl p-5 flex items-center justify-center gap-3">
                            <div className="w-8 h-8 bg-[#00C48C] text-white rounded-full flex items-center justify-center font-black">✓</div>
                            <span className="text-[#00C48C] font-black uppercase tracking-widest text-xs">You're subscribed! We'll notify you of any changes.</span>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-4">
                            <input type="email" placeholder="Enter your email address" className="flex-1 bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-4 focus:border-[#2563EB] focus:bg-white outline-none font-bold text-sm transition-colors" />
                            <button onClick={() => setIsSubscribed(true)} className="bg-[#0A0F1E] hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-colors shadow-md w-full sm:w-auto">Subscribe</button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
