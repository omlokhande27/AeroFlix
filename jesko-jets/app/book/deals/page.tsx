'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

// --- Types & Mock Data ---
type Deal = {
  id: string
  route: string
  airline: string
  originalPrice: number
  salePrice: number
  type: 'Domestic' | 'International'
  depCity: string
  month: string
  discount: string
  seatsLeft?: number
}

const mockDeals: Deal[] = [
  { id: '1', route: 'DEL → BOM', airline: 'IndiGo', originalPrice: 5000, salePrice: 3499, type: 'Domestic', depCity: 'Delhi', month: 'May', discount: '30% OFF' },
  { id: '2', route: 'BOM → DXB', airline: 'Emirates', originalPrice: 22000, salePrice: 16999, type: 'International', depCity: 'Mumbai', month: 'Jun', discount: '22% OFF' },
  { id: '3', route: 'BLR → SIN', airline: 'Singapore Airlines', originalPrice: 18000, salePrice: 13500, type: 'International', depCity: 'Bengaluru', month: 'Jul', discount: '25% OFF' },
  { id: '4', route: 'DEL → GOI', airline: 'Air India', originalPrice: 6500, salePrice: 4200, type: 'Domestic', depCity: 'Delhi', month: 'May', discount: '35% OFF' },
  { id: '5', route: 'HYD → MAA', airline: 'Vistara', originalPrice: 4000, salePrice: 2800, type: 'Domestic', depCity: 'Hyderabad', month: 'Aug', discount: '30% OFF' },
  { id: '6', route: 'MAA → LHR', airline: 'British Airways', originalPrice: 55000, salePrice: 48000, type: 'International', depCity: 'Chennai', month: 'Sep', discount: '12% OFF' },
  { id: '7', route: 'DEL → BKK', airline: 'AirAsia', originalPrice: 15000, salePrice: 10500, type: 'International', depCity: 'Delhi', month: 'Jun', discount: '30% OFF' },
  { id: '8', route: 'BOM → LHR', airline: 'Virgin Atlantic', originalPrice: 62000, salePrice: 54000, type: 'International', depCity: 'Mumbai', month: 'Jul', discount: '12% OFF' },
  { id: '9', route: 'BLR → DEL', airline: 'Akasa Air', originalPrice: 5500, salePrice: 3999, type: 'Domestic', depCity: 'Bengaluru', month: 'Aug', discount: '27% OFF' },
  { id: '10', route: 'DEL → CCU', airline: 'IndiGo', originalPrice: 4500, salePrice: 3100, type: 'Domestic', depCity: 'Delhi', month: 'Sep', discount: '31% OFF' },
  { id: '11', route: 'HYD → DXB', airline: 'Flydubai', originalPrice: 19000, salePrice: 14500, type: 'International', depCity: 'Hyderabad', month: 'May', discount: '23% OFF' },
  { id: '12', route: 'MAA → SIN', airline: 'Scoot', originalPrice: 12000, salePrice: 8500, type: 'International', depCity: 'Chennai', month: 'Jun', discount: '29% OFF' },
]

const flashSales: Deal[] = [
  { id: 'f1', route: 'DEL → MLE', airline: 'Maldivian', originalPrice: 28000, salePrice: 18999, type: 'International', depCity: 'Delhi', month: 'May', discount: '32% OFF', seatsLeft: 3 },
  { id: 'f2', route: 'BOM → GOI', airline: 'Vistara', originalPrice: 7500, salePrice: 3999, type: 'Domestic', depCity: 'Mumbai', month: 'May', discount: '46% OFF', seatsLeft: 5 },
  { id: 'f3', route: 'BLR → HKT', airline: 'IndiGo', originalPrice: 22000, salePrice: 14500, type: 'International', depCity: 'Bengaluru', month: 'Jun', discount: '34% OFF', seatsLeft: 2 },
  { id: 'f4', route: 'DEL → IXB', airline: 'Air India', originalPrice: 8000, salePrice: 4500, type: 'Domestic', depCity: 'Delhi', month: 'Jul', discount: '43% OFF', seatsLeft: 4 },
]

const carouselSlides = [
  { id: 1, discount: 'Up to 40% OFF', route: 'Delhi to Maldives', airline: 'Maldivian Airlines', price: 18999, bg: 'from-blue-900 to-[#0A0F1E]' },
  { id: 2, discount: 'Early Bird Summer', route: 'Mumbai to Paris', airline: 'Air France', price: 42500, bg: 'from-purple-900 to-[#0A0F1E]' },
  { id: 3, discount: 'Weekend Getaway', route: 'Bengaluru to Goa', airline: 'Vistara', price: 3999, bg: 'from-emerald-900 to-[#0A0F1E]' },
]

export default function DealsPage() {
  // --- Timers ---
  const [timeLeft, setTimeLeft] = useState(2 * 3600 + 14 * 60 + 33) // 02:14:33
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  // --- Carousel State ---
  const [currentSlide, setCurrentSlide] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % carouselSlides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // --- Filter State ---
  const [typeFilter, setTypeFilter] = useState<'All' | 'Domestic' | 'International'>('All')
  const [cityFilter, setCityFilter] = useState('All')
  const [monthFilter, setMonthFilter] = useState('All')
  
  // --- Pagination ---
  const [visibleCount, setVisibleCount] = useState(9)

  // --- Newsletter ---
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  // --- Computed ---
  const filteredDeals = mockDeals.filter(deal => {
    if (typeFilter !== 'All' && deal.type !== typeFilter) return false
    if (cityFilter !== 'All' && deal.depCity !== cityFilter) return false
    if (monthFilter !== 'All' && deal.month !== monthFilter) return false
    return true
  })

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24 relative">
      
      {/* --- HERO CAROUSEL --- */}
      <div className="relative w-full h-[500px] overflow-hidden bg-[#0A0F1E]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`absolute inset-0 bg-gradient-to-br ${carouselSlides[currentSlide].bg} flex flex-col items-center justify-center text-center p-6 pt-16`}
          >
            {/* Ambient pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwek0yMCAyMGMwLTExLjA0NiA4Ljk1NC0yMCAyMC0yMHY0MGMtMTEuMDQ2IDAtMjAtOC45NTQtMjAtMjB6IiBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')]"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-[#38BDF8] mb-6 border border-white/20 inline-block shadow-lg">
                {carouselSlides[currentSlide].discount}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight drop-shadow-lg">
                {carouselSlides[currentSlide].route}
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 font-bold mb-10 drop-shadow">
                Fly {carouselSlides[currentSlide].airline} • <span className="text-white text-2xl md:text-3xl font-black bg-white/10 px-3 py-1 rounded-xl">From ₹{carouselSlides[currentSlide].price.toLocaleString()}</span>
              </p>
              
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-widest text-white/60 font-black mb-2">Deal expires in</span>
                <div className="flex gap-2 sm:gap-3 text-2xl sm:text-3xl font-mono font-black text-white">
                  <div className="bg-[#0A0F1E]/60 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl">{formatTime(timeLeft).split(':')[0]}</div><span className="self-center text-white/50">:</span>
                  <div className="bg-[#0A0F1E]/60 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl">{formatTime(timeLeft).split(':')[1]}</div><span className="self-center text-white/50">:</span>
                  <div className="bg-[#0A0F1E]/60 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl text-[#F59E0B]">{formatTime(timeLeft).split(':')[2]}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <button onClick={() => setCurrentSlide((prev) => (prev - 1 + 3) % 3)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white flex items-center justify-center transition-all border border-white/10 z-20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button onClick={() => setCurrentSlide((prev) => (prev + 1) % 3)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white flex items-center justify-center transition-all border border-white/10 z-20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {carouselSlides.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentSlide(idx)} className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-white w-8' : 'bg-white/40 w-2 hover:bg-white/60'}`}></button>
          ))}
        </div>
      </div>

      {/* --- STICKY FILTER BAR --- */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="flex bg-gray-100/80 p-1.5 rounded-2xl w-full md:w-auto overflow-x-auto hide-scrollbar border border-gray-200">
            {['All', 'Domestic', 'International'].map(type => (
              <button key={type} onClick={() => setTypeFilter(type as any)} className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${typeFilter === type ? 'bg-white text-[#2563EB] shadow-sm' : 'text-gray-500 hover:text-[#0A0F1E]'}`}>
                {type}
              </button>
            ))}
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className="flex-1 md:w-48 bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-[#0A0F1E] outline-none focus:border-[#2563EB] transition-colors cursor-pointer hover:border-gray-300">
              {['All', 'Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Hyderabad'].map(c => (
                <option key={c} value={c}>{c === 'All' ? 'Any Origin' : c}</option>
              ))}
            </select>
            <select value={monthFilter} onChange={e => setMonthFilter(e.target.value)} className="flex-1 md:w-48 bg-white border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-[#0A0F1E] outline-none focus:border-[#2563EB] transition-colors cursor-pointer hover:border-gray-300">
              {['All', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'].map(m => (
                <option key={m} value={m}>{m === 'All' ? 'Any Month' : `${m} 2026`}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 space-y-20">
        
        {/* --- FLASH SALE SECTION --- */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-red-100/50 border border-red-100">
          <div className="bg-gradient-to-r from-[#DC2626] to-[#F59E0B] p-5 md:p-6 text-center text-white flex flex-col md:flex-row items-center justify-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')] opacity-30"></div>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest flex items-center gap-2 relative z-10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> 
              Flash Sale
            </h2>
            <div className="hidden md:block w-px h-6 bg-white/30 relative z-10"></div>
            <p className="font-bold text-lg relative z-10 flex items-center gap-3">
              Ends in <span className="font-mono bg-[#0A0F1E]/80 backdrop-blur-md px-4 py-1.5 rounded-xl tracking-wider text-[#F59E0B]">{formatTime(timeLeft)}</span>
            </p>
          </div>
          
          <div className="p-6 md:p-8 bg-red-50/10">
            <div className="flex overflow-x-auto gap-6 pb-6 snap-x hide-scrollbar">
              {flashSales.map(sale => (
                <div key={sale.id} className="snap-center shrink-0 w-72 md:w-80 border-2 border-red-100 rounded-3xl p-6 relative bg-white hover:border-red-300 hover:shadow-lg transition-all group">
                  <div className="absolute -top-3 -right-3 bg-[#DC2626] text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg animate-pulse border border-red-400">
                    Only {sale.seatsLeft} seats left!
                  </div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs font-black text-[#0A0F1E] bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200">{sale.airline}</span>
                    <span className="text-xs font-black text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">{sale.discount}</span>
                  </div>
                  <h3 className="text-[22px] font-black text-[#0A0F1E] mb-6 tracking-tight">{sale.route}</h3>
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <p className="text-xs text-gray-400 line-through font-bold uppercase tracking-widest mb-1">₹{sale.originalPrice.toLocaleString()}</p>
                      <p className="text-3xl font-black text-[#DC2626] leading-none">₹{sale.salePrice.toLocaleString()}</p>
                    </div>
                  </div>
                  <Link href={`/book/search?fromCode=${sale.route.split(' ')[0]}&toCode=${sale.route.split(' ')[2]}&airline=${sale.airline}`}>
                    <button className="w-full bg-[#0A0F1E] hover:bg-[#DC2626] text-white font-black py-3.5 rounded-xl transition-colors text-sm shadow-sm group-hover:shadow-md">
                      Book Now →
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- REGULAR DEALS GRID --- */}
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-[#0A0F1E] tracking-tight">Top Flight Offers</h2>
              <p className="text-gray-500 font-bold mt-2">Explore the best fares curated across our global network.</p>
            </div>
            <p className="bg-blue-50 text-[#2563EB] px-4 py-2 rounded-xl font-black text-sm uppercase tracking-widest border border-blue-100 shadow-sm">{filteredDeals.length} Deals Found</p>
          </div>

          <AnimatePresence mode="wait">
            {filteredDeals.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-24 bg-white rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-6xl mb-6 block drop-shadow-sm">✈️</span>
                <h3 className="text-2xl font-black text-[#0A0F1E] mb-2">No deals match your filters</h3>
                <p className="text-gray-500 font-bold mb-8">Try selecting a different route type or month.</p>
                <button onClick={() => { setTypeFilter('All'); setCityFilter('All'); setMonthFilter('All') }} className="bg-gray-100 hover:bg-[#2563EB] hover:text-white text-[#0A0F1E] font-black px-6 py-3 rounded-xl transition-colors">
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredDeals.slice(0, visibleCount).map((deal, i) => (
                    <motion.div 
                      key={deal.id} 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (i % 9) * 0.05 }}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col"
                    >
                      {/* Abstract Gradient Destination Placeholder */}
                      <div className="h-44 w-full relative overflow-hidden bg-gradient-to-tr from-[#0A0F1E] to-[#2563EB] group-hover:to-[#38BDF8] transition-colors duration-500">
                        <div className="absolute inset-0 opacity-[0.15] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwek0yMCAyMGMwLTExLjA0NiA4Ljk1NC0yMCAyMC0yMHY0MGMtMTEuMDQ2IDAtMjAtOC45NTQtMjAtMjB6IiBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')] mix-blend-overlay"></div>
                        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/20 shadow-sm">
                          {deal.month} 2026
                        </div>
                        <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
                          <h3 className="text-[26px] font-black text-white leading-none drop-shadow-md">{deal.route}</h3>
                          <div className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center font-black text-[#2563EB] text-2xl transform rotate-3 group-hover:-rotate-3 transition-transform">
                            {deal.airline[0]}
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1.5">{deal.airline}</p>
                              <div className="flex items-end gap-3">
                                <span className="text-2xl font-black text-[#0A0F1E] leading-none">₹{deal.salePrice.toLocaleString()}</span>
                                <span className="text-sm font-bold text-gray-400 line-through pb-0.5">₹{deal.originalPrice.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="bg-[#ECFDF5] text-[#00C48C] px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-[#A7F3D0] shadow-sm">
                              {deal.discount}
                            </div>
                          </div>
                        </div>
                        
                        <Link href={`/book/search?fromCode=${deal.route.split(' ')[0]}&toCode=${deal.route.split(' ')[2]}&airline=${deal.airline}`} className="mt-auto">
                          <button className="w-full bg-gray-50 text-[#0A0F1E] hover:bg-[#2563EB] hover:text-white font-black py-4 rounded-xl transition-colors text-sm border-2 border-gray-100 group-hover:border-transparent group-hover:shadow-md">
                            View Deal
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {visibleCount < filteredDeals.length && (
                  <div className="text-center">
                    <button onClick={() => setVisibleCount(prev => prev + 3)} className="bg-white border-2 border-gray-200 hover:border-[#0A0F1E] hover:bg-[#0A0F1E] hover:text-white text-[#0A0F1E] font-black px-10 py-4 rounded-2xl transition-all shadow-sm text-sm uppercase tracking-widest">
                      Load More Deals
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- NEWSLETTER WIDGET --- */}
        <div className="bg-[#0A0F1E] rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#2563EB] rounded-full blur-[80px] opacity-40 pointer-events-none"></div>
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#38BDF8] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-[40px] font-black text-white mb-4 tracking-tight leading-tight">Get deals before anyone else <span className="inline-block animate-bounce">🔔</span></h2>
            <p className="text-blue-200 font-bold mb-10 text-sm md:text-base">Join 5,00,000+ travelers getting secret deal alerts straight to their inbox.</p>
            
            {subscribed ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#00C48C]/10 border-2 border-[#00C48C] text-[#00C48C] rounded-2xl p-6 flex flex-col items-center gap-2 backdrop-blur-md">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span className="font-black text-2xl tracking-tight">You're in!</span>
                <span className="text-sm font-bold opacity-80">We'll email you the next big drop.</span>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true) }} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address" 
                  required
                  className="flex-1 rounded-2xl bg-white/5 border-2 border-white/10 text-white placeholder-blue-200/50 px-6 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-white/10 transition-all font-bold text-sm"
                />
                <button type="submit" className="bg-[#38BDF8] hover:bg-cyan-400 text-[#0A0F1E] font-black px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-cyan-400/30 whitespace-nowrap text-sm uppercase tracking-widest">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}
