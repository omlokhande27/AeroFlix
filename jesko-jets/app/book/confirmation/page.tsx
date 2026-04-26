'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function ConfirmationPage() {
  const [copied, setCopied] = useState(false)

  // --- Confetti Effect (Pure JS Canvas) ---
  useEffect(() => {
    const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const colors = ['#0A0F1E', '#2563EB', '#38BDF8', '#00C48C', '#F59E0B']
    const particles = Array.from({ length: 150 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.5 - canvas.height, // Start above screen
      w: Math.random() * 8 + 4,
      h: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 4 + 3,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 10 - 5
    }))

    let animationId: number
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.save()
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2)
        ctx.rotate((p.rotation * Math.PI) / 180)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()

        p.y += p.speedY
        p.x += p.speedX
        p.rotation += p.rotationSpeed
      })
      animationId = requestAnimationFrame(render)
    }
    render()

    const timer = setTimeout(() => {
      cancelAnimationFrame(animationId)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }, 3500)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(animationId)
    }
  }, [])

  const copyPnr = () => {
    navigator.clipboard.writeText('AX7K29')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // --- Mock QR Code Generation ---
  const QRCode = () => (
    <svg width="120" height="120" viewBox="0 0 100 100" className="mx-auto bg-white p-2 rounded-xl border border-gray-200 shadow-sm">
      <rect width="100" height="100" fill="white" />
      {Array.from({ length: 100 }).map((_, i) => {
        // Pseudo-random dark/light squares
        const isDark = Math.abs(Math.sin(i * 12.345 + 1)) > 0.5
        return (
          <rect key={i} x={(i % 10) * 10} y={Math.floor(i / 10) * 10} width="10" height="10" fill={isDark ? '#0A0F1E' : 'transparent'} />
        )
      })}
      {/* Target squares to mimic real QR code structure */}
      <rect x="0" y="0" width="30" height="30" fill="white" />
      <rect x="0" y="0" width="30" height="30" fill="#0A0F1E" />
      <rect x="10" y="10" width="10" height="10" fill="white" />
      
      <rect x="70" y="0" width="30" height="30" fill="white" />
      <rect x="70" y="0" width="30" height="30" fill="#0A0F1E" />
      <rect x="80" y="10" width="10" height="10" fill="white" />
      
      <rect x="0" y="70" width="30" height="30" fill="white" />
      <rect x="0" y="70" width="30" height="30" fill="#0A0F1E" />
      <rect x="10" y="80" width="10" height="10" fill="white" />
    </svg>
  )

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24 relative overflow-hidden flex flex-col items-center">
      
      {/* Canvas for Confetti */}
      <canvas id="confetti-canvas" className="fixed inset-0 z-50 pointer-events-none"></canvas>

      {/* Animated Plane Flyover */}
      <motion.div 
        initial={{ x: '-15vw', y: '50vh', opacity: 0 }}
        animate={{ x: '110vw', y: '10vh', opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3.5, ease: 'easeOut' }}
        className="fixed z-50 pointer-events-none"
      >
        <svg width="80" height="80" viewBox="0 0 24 24" fill="#38BDF8" className="transform -rotate-45 drop-shadow-2xl opacity-80">
          <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
        </svg>
      </motion.div>

      {/* --- SUCCESS HEADER --- */}
      <div className="pt-16 pb-10 text-center px-4 relative z-10">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-[6px] border-white">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00C48C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </motion.div>
        <h1 className="text-3xl md:text-[40px] font-black text-[#0A0F1E] tracking-tight">Booking Confirmed!</h1>
        <p className="text-gray-500 mt-3 font-bold text-sm">Your e-ticket has been sent securely to your email.</p>
      </div>

      {/* --- BOARDING PASS CARD --- */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.4 }}
        className="w-full max-w-xl px-4 relative z-10"
      >
        <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-3xl overflow-hidden relative drop-shadow-xl">
          
          {/* Top Section */}
          <div className="p-6 md:p-8 bg-gradient-to-br from-[#0A0F1E] to-[#1e2a4a] text-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex justify-between items-center mb-10">
              <span className="font-black tracking-widest text-xl text-[#38BDF8]">AEROFLIX</span>
              <span className="text-[9px] uppercase font-bold tracking-widest bg-white/10 px-3 py-1.5 rounded-full">Boarding Pass</span>
            </div>
            
            <div className="flex justify-between items-end relative z-10">
              <div>
                <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mb-1.5">Passenger</p>
                <h2 className="text-[28px] font-black tracking-tight max-w-[200px] leading-none">Rahul Sharma</h2>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mb-1.5">PNR</p>
                <button onClick={copyPnr} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-3 py-1.5 rounded-xl border border-white/10">
                  <span className="font-mono font-black text-xl tracking-widest">AX7K29</span>
                  {copied ? <span className="text-[#00C48C] text-xs font-black">Copied!</span> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>}
                </button>
              </div>
            </div>
          </div>

          {/* Divider with Cutouts & Scissor */}
          <div className="relative h-12 bg-white flex items-center justify-center overflow-hidden">
            {/* Cutouts for Perforated Edge Look */}
            <div className="absolute left-[-20px] w-10 h-10 bg-[#f8fafc] rounded-full border border-gray-100 shadow-inner z-10"></div>
            <div className="absolute right-[-20px] w-10 h-10 bg-[#f8fafc] rounded-full border border-gray-100 shadow-inner z-10"></div>
            
            {/* Dashed Line */}
            <div className="absolute w-full border-t-2 border-dashed border-gray-300"></div>
            <div className="bg-white z-10 px-3 text-gray-400 transform -rotate-45 relative top-[-1px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>
            </div>
          </div>

          {/* Middle Section */}
          <div className="p-6 md:p-8 bg-white grid grid-cols-2 gap-8 relative">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Flight</p>
                <p className="font-black text-[#0A0F1E] flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#EBF0FF] text-[#2563EB] rounded flex items-center justify-center text-[10px] border border-blue-100">6E</span> IndiGo 6E-204
                </p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Seat</p>
                <p className="font-black text-[#0A0F1E] text-2xl flex items-center gap-2">14A <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">Economy</span></p>
              </div>
            </div>

            <div className="space-y-5 relative">
              {/* Subtle line connecting Dep/Arr */}
              <div className="absolute left-6 top-6 bottom-16 w-0.5 bg-dashed border-l-2 border-dashed border-gray-200 z-0 hidden md:block"></div>
              
              <div className="flex justify-between items-center relative z-10">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Departs</p>
                  <p className="font-black text-[#2563EB] text-[28px] leading-none">DEL</p>
                  <p className="font-black text-gray-600 text-sm mt-1">06:20</p>
                </div>
                <div className="bg-[#f8fafc] p-2 rounded-full hidden md:block">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Arrives</p>
                  <p className="font-black text-[#0A0F1E] text-[28px] leading-none">BOM</p>
                  <p className="font-black text-gray-600 text-sm mt-1">08:10</p>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 mt-2">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-0.5 text-center">Travel Date</p>
                <p className="font-black text-[#0A0F1E] text-center text-sm">26 April 2026</p>
              </div>
            </div>
          </div>

          {/* Bottom QR Section */}
          <div className="bg-gray-50/50 p-8 flex flex-col items-center justify-center border-t border-gray-100 border-dashed relative">
            <QRCode />
            <p className="text-[9px] font-bold text-gray-400 mt-4 uppercase tracking-widest">Scan at airport kiosk to print tags</p>
          </div>
        </div>
      </motion.div>

      {/* --- ACTION BUTTONS --- */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.6 }}
        className="w-full max-w-xl px-4 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10"
      >
        <button className="col-span-1 sm:col-span-2 bg-[#2563EB] hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all shadow-md shadow-blue-200 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 text-[15px]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg> 
          Download PDF Ticket
        </button>
        <button className="bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> 
          Share via WhatsApp
        </button>
        <button className="bg-white border-2 border-gray-200 hover:border-[#2563EB] hover:text-[#2563EB] text-gray-700 font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> 
          Share via Email
        </button>
        <button className="bg-white border-2 border-gray-200 hover:border-gray-800 hover:text-[#0A0F1E] text-gray-700 font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> 
          Google Calendar
        </button>
        <button className="bg-[#0A0F1E] hover:bg-black text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 text-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><rect x="3" y="7" width="18" height="14" rx="2" ry="2"/><path d="M18 12h.01"/></svg> 
          Apple Wallet
        </button>
      </motion.div>

      {/* --- CROSS SELL STRIP --- */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.8 }}
        className="w-full max-w-4xl px-4 mt-20 relative z-10"
      >
        <h3 className="text-[22px] font-black text-[#0A0F1E] mb-6 text-center tracking-tight">Complete Your Trip</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hotel */}
          <div className="h-56 rounded-3xl overflow-hidden relative group cursor-pointer shadow-md">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80" alt="Hotels in Mumbai" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-[#0A0F1E]/30 to-transparent flex flex-col justify-end p-6">
              <h4 className="text-white font-black text-[22px] mb-1">Hotels in Mumbai</h4>
              <p className="text-[#38BDF8] text-sm font-black mb-4">From ₹1,899 / night</p>
              <button className="bg-white/20 hover:bg-white text-white hover:text-[#0A0F1E] backdrop-blur-md px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all w-max border border-white/30">Browse Hotels</button>
            </div>
          </div>
          {/* Car */}
          <div className="h-56 rounded-3xl overflow-hidden relative group cursor-pointer shadow-md">
            <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80" alt="Car Rental in Mumbai" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E]/90 via-[#0A0F1E]/30 to-transparent flex flex-col justify-end p-6">
              <h4 className="text-white font-black text-[22px] mb-1">Car Rentals</h4>
              <p className="text-[#38BDF8] text-sm font-black mb-4">From ₹899 / day</p>
              <button className="bg-white/20 hover:bg-white text-white hover:text-[#0A0F1E] backdrop-blur-md px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all w-max border border-white/30">Book a Car</button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* --- FOOTER LINKS --- */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1 }}
        className="mt-16 pb-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 px-4 relative z-10 w-full max-w-lg"
      >
        <Link href="/" className="text-gray-500 font-bold hover:text-[#0A0F1E] transition-colors flex items-center gap-1.5 uppercase text-xs tracking-widest">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Home
        </Link>
        <div className="h-4 w-px bg-gray-300 hidden md:block"></div>
        <Link href="/book/my-bookings" className="text-[#2563EB] font-bold hover:text-blue-800 transition-colors flex items-center gap-1.5 uppercase text-xs tracking-widest">
          View My Bookings
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </Link>
      </motion.div>
    </div>
  )
}
