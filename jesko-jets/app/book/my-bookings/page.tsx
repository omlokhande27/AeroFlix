'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

// --- Mock Bookings Data ---
const MOCK_BOOKINGS = {
  Upcoming: [
    { id: '1', pnr: "AX7K29", route: "DEL → BOM", date: "26 Apr 2026", airline: "IndiGo", flightNo: "6E-204", passenger: "Rahul Sharma", seat: "14A", status: "confirmed", checkin: true }
  ],
  Past: [
    { id: '2', pnr: "BX4M11", route: "BOM → DXB", date: "10 Mar 2026", airline: "Emirates", flightNo: "EK-500", passenger: "Rahul Sharma", status: "completed", checkin: false }
  ],
  Cancelled: [
    { id: '3', pnr: "CX9P33", route: "BLR → SIN", date: "01 Feb 2026", airline: "Singapore Airlines", flightNo: "SQ-422", passenger: "Rahul Sharma", status: "cancelled", refund: "₹3,200 credited", checkin: false }
  ]
}

type TabType = 'Upcoming' | 'Past' | 'Cancelled'
type ViewMode = 'list' | 'timeline'

export default function MyBookingsPage() {
  const router = useRouter()

  // --- Auth Guard ---
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!session) {
          router.push('/book/login')
        }
      } catch (err) {
        console.error("Auth check failed:", err)
        router.push('/book/login') // Fallback redirect if error occurs
      }
    }
    checkAuth()
  }, [router])

  // --- State ---
  const [activeTab, setActiveTab] = useState<TabType>('Upcoming')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const tabs: TabType[] = ['Upcoming', 'Past', 'Cancelled']
  
  // Modal State
  const [isRatingModalOpen, setRatingModalOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  const activeBookings = MOCK_BOOKINGS[activeTab]

  // --- Helper Components ---
  const getStatusBadge = (b: any) => {
    if (b.status === 'cancelled') return <span className="bg-red-50 text-red-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-red-100 shadow-sm">Cancelled</span>
    if (b.status === 'completed') return <span className="bg-gray-100 text-gray-500 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-200 shadow-sm">Completed</span>
    if (b.status === 'confirmed' && b.checkin) return (
      <span className="bg-[#EBF0FF] text-[#2563EB] px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-blue-200 shadow-sm flex items-center gap-2">
        <span className="w-2 h-2 bg-[#2563EB] rounded-full animate-ping absolute"></span>
        <span className="w-2 h-2 bg-[#2563EB] rounded-full relative z-10"></span>
        Check-in Open
      </span>
    )
    if (b.status === 'confirmed') return <span className="bg-[#ECFDF5] text-[#00C48C] px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-[#A7F3D0] shadow-sm">Confirmed</span>
    return null
  }

  const BookingCard = ({ b }: { b: any }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all group">
      <div className="p-6 md:p-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gray-50 text-[#0A0F1E] flex items-center justify-center font-black text-2xl shadow-inner border border-gray-100 group-hover:bg-[#EBF0FF] group-hover:text-[#2563EB] group-hover:border-blue-100 transition-colors">
              {b.airline[0]}
            </div>
            <div>
              <p className="font-black text-[#0A0F1E] text-lg leading-tight">{b.airline}</p>
              <p className="text-gray-400 font-bold text-sm tracking-wide">{b.flightNo}</p>
            </div>
          </div>
          <div className="flex-shrink-0">
            {getStatusBadge(b)}
          </div>
        </div>

        {/* Details Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end pb-8 border-b border-gray-100 border-dashed gap-6">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1.5">Route</p>
            <p className="font-black text-[28px] text-[#0A0F1E] tracking-tight leading-none mb-1">{b.route}</p>
            <p className="font-bold text-gray-500 text-sm">{b.date}</p>
          </div>
          <div className="sm:text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1.5">Booking Ref (PNR)</p>
            <p className="font-mono font-black text-xl tracking-widest text-[#0A0F1E] bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 shadow-inner w-max sm:ml-auto">{b.pnr}</p>
          </div>
        </div>

        {/* Info & Actions */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex gap-6">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Passenger</p>
              <p className="font-black text-[#0A0F1E] text-sm">{b.passenger}</p>
            </div>
            {b.seat && (
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Seat</p>
                <p className="font-black text-[#0A0F1E] text-sm">{b.seat}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {b.status === 'confirmed' && (
              <>
                <button className="bg-gray-50 border border-gray-200 hover:border-gray-300 hover:bg-gray-100 text-[#0A0F1E] font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors flex-1 md:flex-none text-center">Download</button>
                {b.checkin && <button className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm flex-1 md:flex-none text-center">Web Check-In</button>}
                <div className="w-full hidden md:block"></div>
                <button className="bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors flex-1 md:flex-none text-center">Modify Date</button>
                <button className="bg-white border-2 border-red-100 hover:border-red-200 hover:bg-red-50 text-red-600 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors flex-1 md:flex-none text-center">Cancel Trip</button>
              </>
            )}
            {b.status === 'completed' && (
              <>
                <button className="bg-gray-50 border border-gray-200 hover:bg-gray-100 text-[#0A0F1E] font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors flex-1 md:flex-none text-center">Receipt</button>
                <button onClick={() => setRatingModalOpen(true)} className="bg-[#FFFBEB] hover:bg-amber-100 text-[#D97706] border border-amber-200 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm flex-1 md:flex-none text-center">Rate Flight</button>
              </>
            )}
            {b.status === 'cancelled' && (
              <>
                <div className="bg-[#ECFDF5] text-[#00C48C] font-black px-4 py-3 rounded-xl text-xs uppercase tracking-widest border border-[#A7F3D0] flex items-center justify-center gap-2 flex-1 md:flex-none text-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> {b.refund}
                </div>
                <button className="bg-[#0A0F1E] hover:bg-gray-800 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm flex-1 md:flex-none text-center">Rebook Now</button>
              </>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  )

  const EmptyState = () => (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-24 bg-white rounded-[32px] border border-gray-100 shadow-sm mt-8">
      <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
      </div>
      <h3 className="text-[28px] font-black text-[#0A0F1E] mb-2 tracking-tight">No trips here yet</h3>
      <p className="text-gray-500 font-bold mb-10 text-center max-w-sm leading-relaxed">Looks like you haven't booked any flights in this category. Time to start planning your next getaway!</p>
      <Link href="/book/search">
        <button className="bg-[#2563EB] hover:bg-blue-700 text-white font-black px-10 py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-200/50 flex items-center gap-2 uppercase tracking-widest text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> Search Flights
        </button>
      </Link>
    </motion.div>
  )

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24">
      
      {/* --- PAGE HEADER --- */}
      <div className="bg-[#0A0F1E] pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB] rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">My Trips</h1>
          <div className="bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] px-6 py-3 rounded-full flex items-center gap-2 backdrop-blur-md shadow-lg shadow-amber-900/20">
            <span className="text-xl leading-none">✦</span>
            <span className="font-black text-sm uppercase tracking-widest">4,250 PTS</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-8 relative z-20">
        
        {/* --- TABS & VIEW TOGGLE --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 mb-8 gap-4 bg-white md:bg-transparent p-4 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none">
          <div className="flex gap-6 overflow-x-auto hide-scrollbar w-full md:w-auto px-2">
            {tabs.map(tab => {
              const isActive = activeTab === tab
              const count = MOCK_BOOKINGS[tab].length
              return (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`relative py-4 font-black text-sm uppercase tracking-widest transition-colors whitespace-nowrap ${isActive ? 'text-[#0A0F1E]' : 'text-gray-400 hover:text-[#0A0F1E]'}`}
                >
                  <span className="flex items-center gap-2">
                    {tab} <span className={`px-2 py-0.5 rounded-lg text-[10px] transition-colors ${isActive ? 'bg-[#0A0F1E] text-white' : 'bg-gray-100 text-gray-500'}`}>({count})</span>
                  </span>
                  {isActive && (
                    <motion.div layoutId="underline" className="absolute bottom-[-2px] md:bottom-[-1px] left-0 right-0 h-[4px] bg-[#2563EB] rounded-t-full" />
                  )}
                </button>
              )
            })}
          </div>
          
          <div className="hidden md:flex bg-white border border-gray-200 p-1 rounded-xl shadow-sm gap-1 self-end mb-3">
            <button onClick={() => setViewMode('list')} className={`p-2.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#f8fafc] shadow-sm text-[#2563EB]' : 'text-gray-400 hover:text-[#0A0F1E]'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </button>
            <button onClick={() => setViewMode('timeline')} className={`p-2.5 rounded-lg transition-colors ${viewMode === 'timeline' ? 'bg-[#f8fafc] shadow-sm text-[#2563EB]' : 'text-gray-400 hover:text-[#0A0F1E]'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="5" r="3"></circle><line x1="12" y1="8" x2="12" y2="16"></line><circle cx="12" cy="19" r="3"></circle></svg>
            </button>
          </div>
        </div>

        {/* --- BOOKINGS CONTENT --- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${viewMode}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeBookings.length === 0 ? (
              <EmptyState />
            ) : (
              viewMode === 'list' ? (
                <div className="space-y-6">
                  {activeBookings.map(b => (
                    <BookingCard key={b.id} b={b} />
                  ))}
                </div>
              ) : (
                <div className="mt-12 relative max-w-4xl mx-auto pl-4 md:pl-0">
                  <div className="absolute left-10 md:left-40 top-8 bottom-8 w-1.5 bg-gray-200 rounded-full"></div>
                  {activeBookings.map((b, i) => (
                    <div key={b.id} className="relative flex flex-col md:flex-row items-start mb-20 group">
                      
                      {/* Date Left Side (Desktop) */}
                      <div className="md:w-40 text-right pr-10 shrink-0 hidden md:block pt-6">
                        <div className="font-black text-[#0A0F1E] text-[22px] leading-tight">{b.date.split(' ')[0]} {b.date.split(' ')[1]}</div>
                        <div className="text-gray-400 font-bold text-sm tracking-widest uppercase">{b.date.split(' ')[2]}</div>
                      </div>
                      
                      {/* Node icon */}
                      <div className="absolute left-10 md:left-40 -translate-x-1/2 w-14 h-14 bg-white rounded-full border-[5px] border-gray-200 flex items-center justify-center group-hover:border-[#2563EB] group-hover:shadow-lg group-hover:shadow-blue-200 transition-all z-10 shadow-sm mt-3 md:mt-4">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400 group-hover:text-[#2563EB] transition-colors" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                      </div>

                      {/* Content Right Side */}
                      <div className="w-full md:flex-1 pl-20 md:pl-12 pt-0">
                        <div className="md:hidden text-left mb-6 mt-4">
                          <div className="font-black text-[#0A0F1E] text-xl bg-gray-100 px-4 py-2 rounded-xl w-max">{b.date}</div>
                        </div>
                        <BookingCard b={b} />
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- RATING MODAL --- */}
      <AnimatePresence>
        {isRatingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-[#0A0F1E]/60 backdrop-blur-md"
              onClick={() => setRatingModalOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl relative z-10 border border-gray-100"
            >
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              <h3 className="text-[26px] font-black text-[#0A0F1E] mb-2 text-center tracking-tight">Rate your flight</h3>
              <p className="text-gray-500 font-bold text-sm text-center mb-8">How was your journey with us?</p>
              
              <div className="flex justify-center gap-3 mb-10">
                {[1,2,3,4,5].map(star => (
                  <button 
                    key={star} 
                    onMouseEnter={() => setHoveredRating(star)} 
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(star)}
                    className="text-4xl transition-transform hover:scale-125 focus:outline-none drop-shadow-sm"
                  >
                    <span className={star <= (hoveredRating || rating) ? 'text-amber-400' : 'text-gray-200'}>★</span>
                  </button>
                ))}
              </div>
              
              <button 
                onClick={() => { setRatingModalOpen(false); setRating(0) }} 
                disabled={rating === 0}
                className="w-full bg-[#0A0F1E] hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl transition-colors uppercase tracking-widest text-sm shadow-md"
              >
                Submit Rating
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
