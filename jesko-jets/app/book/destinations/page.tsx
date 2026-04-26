'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

// --- Safe dynamic import of the Globe component ---
const Globe = dynamic(() => 
  import('../../../components/Globe').catch(() => {
    return function Fallback() {
      return (
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] mx-auto flex items-center justify-center bg-white/5 border-2 border-dashed border-white/20 rounded-full">
          <span className="text-white/50 font-black tracking-widest uppercase text-xs">Globe Visualization</span>
        </div>
      )
    }
  }), 
  { ssr: false }
)

// --- Types & Mocks ---
type Destination = {
  id: string
  city: string
  country: string
  price: number
  tags: string[]
  img: string
}

const mockDestinations: Destination[] = [
  { id: '1', city: 'Goa', country: 'India', price: 4500, tags: ['Domestic', 'Beach', 'Trending'], img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80' },
  { id: '2', city: 'Dubai', country: 'UAE', price: 12000, tags: ['International', 'Business', 'Trending'], img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80' },
  { id: '3', city: 'Bangkok', country: 'Thailand', price: 10500, tags: ['International', 'Trending'], img: 'https://images.unsplash.com/photo-1583248369069-9d91f1640fe6?w=800&q=80' },
  { id: '4', city: 'Singapore', country: 'Singapore', price: 14000, tags: ['International', 'Business'], img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80' },
  { id: '5', city: 'Paris', country: 'France', price: 42000, tags: ['International'], img: 'https://images.unsplash.com/photo-1502602881462-8c973415eb4b?w=800&q=80' },
  { id: '6', city: 'London', country: 'UK', price: 48000, tags: ['International', 'Business'], img: 'https://images.unsplash.com/photo-1513635269975-5969336ac1fc?w=800&q=80' },
  { id: '7', city: 'Maldives', country: 'Maldives', price: 18000, tags: ['International', 'Beach', 'Trending'], img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80' },
  { id: '8', city: 'Bali', country: 'Indonesia', price: 16500, tags: ['International', 'Beach'], img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80' },
  { id: '9', city: 'New York', country: 'USA', price: 65000, tags: ['International', 'Business'], img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80' },
  { id: '10', city: 'Tokyo', country: 'Japan', price: 45000, tags: ['International', 'Trending'], img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80' },
  { id: '11', city: 'Sydney', country: 'Australia', price: 55000, tags: ['International', 'Beach'], img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80' },
  { id: '12', city: 'Phuket', country: 'Thailand', price: 11500, tags: ['International', 'Beach'], img: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=800&q=80' },
]

const filters = ['All', 'Domestic', 'International', 'Beach', 'Mountains', 'Business', 'Trending']

const mapDots = [
  { left: '68%', top: '34%', city: 'Delhi (DEL)', price: 'Departure Hub', isOrigin: true },
  { left: '60%', top: '36%', city: 'Dubai', price: '₹12,000' },
  { left: '48%', top: '20%', city: 'London', price: '₹48,000' },
  { left: '75%', top: '50%', city: 'Singapore', price: '₹14,000' },
  { left: '88%', top: '30%', city: 'Tokyo', price: '₹45,000' },
  { left: '88%', top: '72%', city: 'Sydney', price: '₹55,000' },
]

const seasonalPicks = [
  { title: 'Escape to Goa', price: '₹4,500', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80' },
  { title: 'Experience Dubai', price: '₹12,000', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80' },
  { title: 'Spring in Paris', price: '₹42,000', img: 'https://images.unsplash.com/photo-1502602881462-8c973415eb4b?w=800&q=80' },
]

// --- Simple SVG World Map Outline ---
const WorldMap = () => (
  <svg viewBox="0 0 1000 500" className="w-full h-auto text-gray-200 fill-current drop-shadow-sm" preserveAspectRatio="xMidYMid meet">
    {/* Simplified paths approximating continents for visual reference */}
    <path d="M180,100 C200,80 250,50 300,70 C350,90 380,150 320,200 C280,250 200,280 180,200 C160,150 150,120 180,100 Z" /> 
    <path d="M280,250 C300,240 330,260 340,300 C350,340 320,400 280,450 C240,400 220,350 250,290 C260,270 270,260 280,250 Z" /> 
    <path d="M480,80 C500,60 550,50 600,60 C650,70 630,120 580,150 C540,180 480,160 460,130 C440,100 460,90 480,80 Z" /> 
    <path d="M480,170 C530,160 580,180 600,220 C620,260 580,350 520,380 C470,410 430,320 450,250 C460,210 470,180 480,170 Z" /> 
    <path d="M630,80 C700,50 850,50 900,100 C950,150 920,250 850,280 C780,310 700,280 650,200 C620,150 610,100 630,80 Z" /> 
    <path d="M820,320 C850,300 900,310 920,350 C940,390 880,430 840,400 C800,380 790,340 820,320 Z" /> 
  </svg>
)

export default function DestinationsPage() {
  const router = useRouter()
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Stagger animation setup
  const headingText = "Where will you go next?"
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.1 } }
  }
  const child = {
    visible: { opacity: 1, y: 0 },
    hidden: { opacity: 0, y: 20 }
  }

  // Filter Logic
  const filteredDestinations = mockDestinations.filter(d => {
    const matchesSearch = d.city.toLowerCase().includes(searchQuery.toLowerCase()) || d.country.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === 'All' || d.tags.includes(activeFilter)
    return matchesSearch && matchesFilter
  })

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24">
      
      {/* --- HERO SECTION --- */}
      <div className="bg-[#0A0F1E] w-full pt-28 pb-16 px-4 flex flex-col items-center relative overflow-hidden shadow-2xl z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-[#0A0F1E] to-[#0A0F1E] pointer-events-none"></div>

        <motion.div 
          variants={container} 
          initial="hidden" 
          animate="visible" 
          className="relative z-10 flex flex-wrap justify-center text-[38px] md:text-6xl font-black text-white tracking-tight mb-5 text-center"
        >
          {headingText.split('').map((char, index) => (
            <motion.span key={index} variants={child} className={char === ' ' ? 'mx-1.5' : ''}>
              {char}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="text-[#38BDF8] text-base md:text-xl font-black uppercase tracking-widest mb-10 relative z-10 text-center max-w-2xl drop-shadow">
          Explore flights to 190+ destinations worldwide
        </motion.p>
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }} className="w-full max-w-2xl relative z-20 mb-8 px-4">
          <div className="relative flex items-center">
            <svg className="absolute left-6 w-6 h-6 text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search a destination..." 
              className="w-full bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white placeholder-white/50 font-bold text-lg rounded-2xl py-5 pl-16 pr-6 focus:outline-none focus:border-[#38BDF8] focus:bg-white/20 transition-all shadow-2xl"
            />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1.5 }} className="w-full relative z-10 -mb-16 pointer-events-none">
          <Globe />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-12 pb-24 space-y-20 relative z-20">
        
        {/* --- FILTER TABS --- */}
        <div className="flex bg-white/80 backdrop-blur-xl border border-gray-200 p-2 rounded-2xl overflow-x-auto hide-scrollbar shadow-sm sticky top-4 z-40 mx-auto w-max max-w-full">
          {filters.map(filter => (
            <button 
              key={filter} 
              onClick={() => setActiveFilter(filter)} 
              className={`px-6 py-3.5 rounded-xl font-black text-sm uppercase tracking-widest whitespace-nowrap transition-all flex-shrink-0 ${activeFilter === filter ? 'bg-[#0A0F1E] text-[#38BDF8] shadow-md' : 'text-gray-500 hover:bg-gray-100 hover:text-[#0A0F1E]'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* --- DESTINATIONS GRID --- */}
        <div>
          {filteredDestinations.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <span className="text-5xl mb-4 block">🌍</span>
              <h3 className="text-xl font-black text-[#0A0F1E] mb-2">No destinations found</h3>
              <p className="text-gray-500 font-bold mb-6">Try adjusting your search or filter.</p>
              <button onClick={() => { setActiveFilter('All'); setSearchQuery('') }} className="text-[#2563EB] font-bold hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDestinations.map((dest, i) => (
                <motion.div 
                  key={dest.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % 6) * 0.05 }}
                  whileHover="hover"
                  onClick={() => router.push(`/book/search?toCode=${dest.city}`)}
                  className={`aspect-[3/4] relative rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-900/20 cursor-pointer bg-gray-200 transition-shadow duration-300 group`}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                    style={{ backgroundImage: `url('${dest.img}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-[#0A0F1E]/30 to-transparent"></div>
                  
                  <motion.div 
                    variants={{ hover: { opacity: 1 } }}
                    initial={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0A0F1E]/40 backdrop-blur-[2px] transition-opacity duration-300 z-10"
                  />

                  <motion.div 
                    variants={{ hover: { opacity: 1, scale: 1 } }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                  >
                    <span className="text-[#0A0F1E] font-black text-sm uppercase tracking-widest bg-white px-6 py-3.5 rounded-xl shadow-xl transform transition-transform">
                      Explore Flights →
                    </span>
                  </motion.div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex justify-between items-end gap-2">
                    <div className="flex-1 overflow-hidden">
                      <h3 className="text-[32px] font-black text-white leading-none mb-1.5 drop-shadow-md truncate">{dest.city}</h3>
                      <p className="text-white/80 font-bold text-xs uppercase tracking-widest truncate">{dest.country}</p>
                    </div>
                    <div className="shrink-0 mb-1">
                      <span className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl text-white font-black text-[11px] uppercase tracking-widest shadow-sm border border-white/20">
                        From ₹{dest.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* --- MAP SECTION --- */}
        <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-[#0A0F1E] mb-3 tracking-tight">Popular Flight Routes</h2>
            <p className="text-gray-500 font-bold text-sm uppercase tracking-widest">Non-stop connections from New Delhi (DEL)</p>
          </div>
          
          <div className="relative w-full max-w-4xl mx-auto pb-8">
            <WorldMap />

            {mapDots.map((dot, i) => (
              <div key={i} className="absolute group" style={{ left: dot.left, top: dot.top }}>
                <div className={`w-6 h-6 rounded-full animate-ping absolute -left-3 -top-3 opacity-60 ${dot.isOrigin ? 'bg-[#00C48C]' : 'bg-[#38BDF8]'}`}></div>
                <div className={`w-4 h-4 rounded-full absolute -left-2 -top-2 z-10 border-2 border-white cursor-pointer shadow-md transition-transform group-hover:scale-125 ${dot.isOrigin ? 'bg-[#00C48C]' : 'bg-[#2563EB]'}`}></div>
                
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-[#0A0F1E] text-white text-xs font-bold px-4 py-3 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-y-2 whitespace-nowrap pointer-events-none z-20 shadow-2xl border border-white/10">
                  <div className={`text-[9px] uppercase tracking-widest mb-1 ${dot.isOrigin ? 'text-[#00C48C]' : 'text-gray-400'}`}>
                    {dot.isOrigin ? 'Departure Hub' : 'Direct Flight To'}
                  </div>
                  <div className="text-base font-black tracking-tight">{dot.city}</div>
                  {!dot.isOrigin && <div className="text-[#38BDF8] mt-1 font-black">{dot.price}</div>}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#0A0F1E]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- SEASONAL SECTION --- */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
            <h2 className="text-3xl font-black text-[#0A0F1E] tracking-tight">Best time to fly</h2>
            <span className="bg-[#EBF0FF] text-[#2563EB] px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border border-blue-100 w-max">April Picks</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seasonalPicks.map((pick, i) => (
              <div key={i} className={`rounded-[32px] p-8 text-white relative overflow-hidden group cursor-pointer bg-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`} onClick={() => router.push('/book/search')}>
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: `url('${pick.img}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-[#0A0F1E]/40 to-transparent"></div>
                <div className="relative z-10 h-full flex flex-col justify-between min-h-[220px]">
                  <div>
                    <h3 className="text-3xl font-black mb-2 leading-tight drop-shadow-md">{pick.title}</h3>
                    <p className="text-white/80 font-bold text-sm tracking-wide">Flights from {pick.price}</p>
                  </div>
                  <div className="mt-8 flex justify-end transform transition-transform group-hover:translate-x-1">
                    <span className="bg-white/20 hover:bg-white text-white hover:text-[#0A0F1E] backdrop-blur-md px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all w-max border border-white/20 shadow-sm flex items-center gap-2">
                      Explore <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </span>
                  </div>
                </div>
              </div>
            ))}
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
