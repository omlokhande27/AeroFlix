'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const FAQ_TABS = ['Booking', 'Cancellation', 'Baggage', 'Payment', 'Check-in', 'Refunds']

const MOCK_FAQS = [
  // Booking
  { id: 'b1', tab: 'Booking', q: 'How do I change my booking dates?', a: 'You can change your dates up to 24 hours before departure via "My Bookings". Fare differences apply.' },
  { id: 'b2', tab: 'Booking', q: 'Can I transfer my ticket to someone else?', a: 'Tickets are completely non-transferable. You must cancel your ticket and book a new one for the other person.' },
  { id: 'b3', tab: 'Booking', q: 'How do I add an infant to my booking?', a: 'Infants under 2 years can be added during the booking process or by contacting our support team directly.' },
  { id: 'b4', tab: 'Booking', q: 'Do you offer group booking discounts?', a: 'Yes, for groups of 10 or more passengers. Please reach out to our group desk via email at groups@aeroflix.in.' },
  { id: 'b5', tab: 'Booking', q: 'I haven\'t received my e-ticket yet.', a: 'E-tickets are emailed within 15 minutes of payment confirmation. Please check your spam folder or download it from "My Bookings".' },
  // Cancellation
  { id: 'c1', tab: 'Cancellation', q: 'What is the cancellation policy?', a: 'Cancellations made 7+ days before departure incur a ₹1500 fee. Within 7 days, a ₹3000 fee applies.' },
  { id: 'c2', tab: 'Cancellation', q: 'Can I cancel only one leg of my round-trip?', a: 'Yes, partial cancellations are allowed. The remaining segments will remain active.' },
  { id: 'c3', tab: 'Cancellation', q: 'How late can I cancel my flight?', a: 'You can cancel up to 2 hours before the scheduled departure time.' },
  { id: 'c4', tab: 'Cancellation', q: 'What happens if I miss my flight?', a: 'No-shows forfeit the base fare. Only statutory taxes will be refunded upon request.' },
  { id: 'c5', tab: 'Cancellation', q: 'Do you offer free cancellation?', a: 'Only if you purchased the "FlexiFare" add-on during your initial booking.' },
  // Baggage
  { id: 'bg1', tab: 'Baggage', q: 'What is the cabin baggage allowance?', a: 'Economy allows 1 cabin bag up to 7kg (115cm linear dimensions).' },
  { id: 'bg2', tab: 'Baggage', q: 'What is the check-in baggage limit?', a: 'Domestic economy flights include 15kg of checked baggage per passenger.' },
  { id: 'bg3', tab: 'Baggage', q: 'How much does extra baggage cost?', a: 'Pre-booked extra baggage costs ₹450 per kg. Buying at the airport costs ₹600 per kg.' },
  { id: 'bg4', tab: 'Baggage', q: 'Can I carry sporting equipment?', a: 'Yes, sports equipment like golf clubs or surfboards can be carried for a flat handling fee of ₹2000.' },
  { id: 'bg5', tab: 'Baggage', q: 'What items are prohibited?', a: 'Power banks, e-cigarettes, and lighters must be carried in cabin baggage, NOT check-in luggage.' },
  // Payment
  { id: 'p1', tab: 'Payment', q: 'What payment methods do you accept?', a: 'We accept Credit/Debit cards, Net Banking, UPI, and major digital wallets (Paytm, GPay, PhonePe).' },
  { id: 'p2', tab: 'Payment', q: 'My payment failed but money was deducted.', a: 'Don\'t worry. Failed transactions are automatically refunded to your original source within 3-5 business days.' },
  { id: 'p3', tab: 'Payment', q: 'Can I pay using EMIs?', a: 'Yes, we offer 3, 6, and 9-month EMI options on credit cards from 12 major banks.' },
  { id: 'p4', tab: 'Payment', q: 'Is my credit card information secure?', a: 'Absolutely. We use 256-bit AES encryption and never store your actual card numbers.' },
  { id: 'p5', tab: 'Payment', q: 'Can I get a GST invoice for my booking?', a: 'Yes. You can enter your GST details during checkout, or add them later via "My Bookings" before departure.' },
  // Check-in
  { id: 'ci1', tab: 'Check-in', q: 'When does web check-in open?', a: 'Web check-in opens 48 hours before departure and closes 60 minutes before departure.' },
  { id: 'ci2', tab: 'Check-in', q: 'Is web check-in mandatory?', a: 'Yes, web check-in is mandatory for all domestic flights as per government regulations.' },
  { id: 'ci3', tab: 'Check-in', q: 'How early should I reach the airport?', a: 'We recommend arriving at least 2 hours prior to domestic flights and 3 hours for international flights.' },
  { id: 'ci4', tab: 'Check-in', q: 'Can I change my seat after web check-in?', a: 'Seat modifications are not allowed once the boarding pass has been generated.' },
  { id: 'ci5', tab: 'Check-in', q: 'What IDs are valid for airport entry?', a: 'Aadhar Card, Passport, PAN Card, Voter ID, or Driving License.' },
  // Refunds
  { id: 'r1', tab: 'Refunds', q: 'How long does a refund take?', a: 'Refunds are processed within 7 business days for cards, and 24 hours for UPI transactions.' },
  { id: 'r2', tab: 'Refunds', q: 'Will I get a full refund for a cancelled flight?', a: 'Refunds are subject to the cancellation policy of your fare class minus convenience fees.' },
  { id: 'r3', tab: 'Refunds', q: 'Where will my money be refunded?', a: 'Refunds are always credited back to the original source of payment used during booking.' },
  { id: 'r4', tab: 'Refunds', q: 'Can I get my refund in AEROFLIX credits?', a: 'Yes, you can opt for AEROFLIX wallet credits instead of a bank refund to avoid cancellation fees.' },
  { id: 'r5', tab: 'Refunds', q: 'My refund is delayed, what do I do?', a: 'Please track it using the Track Refund tool on this page. If it exceeds 10 days, contact your bank.' }
]

type BotMessage = { id: string; sender: 'user' | 'bot'; text: string }

export default function SupportPage() {
  // Search & FAQ State
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('Booking')
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, 'up' | 'down'>>({})

  // Track Refund State
  const [pnr, setPnr] = useState('')
  const [refundStatus, setRefundStatus] = useState<'idle' | 'loading' | 'found' | 'not_found'>('idle')

  // Support Wait Time Mock
  const [waitTime, setWaitTime] = useState(3)
  useEffect(() => setWaitTime(Math.floor(Math.random() * 5) + 1), [])

  // AeroBot State
  const [botOpen, setBotOpen] = useState(false)
  const [botInput, setBotInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState<BotMessage[]>([
    { id: 'initial', sender: 'bot', text: 'Hi! I am AeroBot. How can I help you today?' }
  ])
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (botOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping, botOpen])

  const handleBotReply = (userText: string) => {
    if (!userText.trim()) return
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text: userText }])
    setBotInput('')
    setIsTyping(true)

    setTimeout(() => {
      let reply = "I'll connect you to an agent for this request. Please hold on..."
      if (userText === 'Check my booking') reply = 'Please visit the "My Bookings" page and log in to view your detailed itinerary.'
      if (userText === 'Cancel my flight') reply = 'You can cancel your flight directly from "My Bookings". Note that cancellation fees may apply depending on your fare.'
      if (userText === 'Refund status') reply = 'You can track your refund using the "Track Your Refund" tool on this Support page. You just need your PNR.'
      
      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'bot', text: reply }])
      setIsTyping(false)
    }, 1200)
  }

  const handleCheckRefund = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pnr) return
    setRefundStatus('loading')
    setTimeout(() => {
      if (pnr.toUpperCase() === 'AX7K29') setRefundStatus('found')
      else setRefundStatus('not_found')
    }, 1500)
  }

  const displayedFaqs = searchQuery 
    ? MOCK_FAQS.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()))
    : MOCK_FAQS.filter(f => f.tab === activeTab)

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-32">
      
      {/* --- HERO SECTION --- */}
      <div className="bg-[#0A0F1E] pt-32 pb-40 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#38BDF8] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#2563EB] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-[56px] font-black text-white tracking-tight leading-tight mb-8">
            How can we help you?
          </h1>
          
          <div className="relative mb-6">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs, policies, refunds..." 
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 rounded-2xl px-6 py-5 pl-14 font-bold focus:outline-none focus:border-[#38BDF8] focus:bg-white/20 transition-all text-lg shadow-2xl"
            />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="absolute left-5 top-1/2 -translate-y-1/2 text-white/50"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {['Cancel flight', 'Baggage allowance', 'Refund timeline', 'Web check-in'].map(chip => (
              <button 
                key={chip} 
                onClick={() => setSearchQuery(chip)}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-24 relative z-20">
        
        {/* --- CONTACT CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* WhatsApp */}
          <div className="bg-white rounded-[24px] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-[#ECFDF5] text-[#00C48C] rounded-2xl flex items-center justify-center mb-6 border border-[#A7F3D0]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            </div>
            <h3 className="text-xl font-black text-[#0A0F1E] mb-2">WhatsApp</h3>
            <p className="text-gray-400 font-bold text-sm mb-6 uppercase tracking-widest">Typically replies in 2 min</p>
            <a href="https://wa.me" target="_blank" rel="noreferrer" className="w-full bg-[#00C48C] hover:bg-[#059669] text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-colors block">Chat Now</a>
          </div>

          {/* Email */}
          <div className="bg-white rounded-[24px] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-[#EBF0FF] text-[#2563EB] rounded-2xl flex items-center justify-center mb-6 border border-[#BFDBFE]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <h3 className="text-xl font-black text-[#0A0F1E] mb-2">Email Support</h3>
            <p className="text-gray-400 font-bold text-sm mb-6 uppercase tracking-widest">Reply within 4 hours</p>
            <a href="mailto:support@aeroflix.in" className="w-full bg-white border-2 border-gray-100 hover:border-[#2563EB] text-[#0A0F1E] hover:text-[#2563EB] py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-colors block">Send Email</a>
          </div>

          {/* Phone */}
          <div className="bg-white rounded-[24px] p-8 shadow-xl shadow-blue-900/5 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-[#FFFBEB] text-[#F59E0B] rounded-2xl flex items-center justify-center mb-6 border border-[#FDE68A]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <h3 className="text-xl font-black text-[#0A0F1E] mb-2">1800-123-4567</h3>
            <p className="text-gray-400 font-bold text-sm mb-6 uppercase tracking-widest">Est. wait: ~{waitTime} min</p>
            <a href="tel:18001234567" className="w-full bg-[#0A0F1E] hover:bg-gray-800 text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-colors block">Call Now</a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* --- FAQ SECTION --- */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[32px] p-6 md:p-10 shadow-lg border border-gray-100">
              <h2 className="text-3xl font-black text-[#0A0F1E] mb-8 tracking-tight">Frequently Asked Questions</h2>
              
              {!searchQuery && (
                <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 pb-2">
                  {FAQ_TABS.map(tab => (
                    <button 
                      key={tab} 
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-3 whitespace-nowrap rounded-xl font-black text-xs uppercase tracking-widest transition-colors border-2 ${activeTab === tab ? 'bg-[#0A0F1E] text-white border-[#0A0F1E]' : 'bg-transparent text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}

              {searchQuery && displayedFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-400 font-bold text-lg">No results found for "{searchQuery}"</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {displayedFaqs.map(faq => (
                      <motion.div 
                        key={faq.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                      >
                        <button 
                          onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                          className={`w-full text-left px-6 py-5 font-black flex justify-between items-center transition-colors ${openFaqId === faq.id ? 'bg-[#EBF0FF] text-[#2563EB]' : 'bg-white text-[#0A0F1E] hover:bg-gray-50'}`}
                        >
                          <span className="text-base pr-4 leading-snug">{faq.q}</span>
                          <span className="text-xl shrink-0 font-light">{openFaqId === faq.id ? '−' : '+'}</span>
                        </button>
                        
                        <AnimatePresence>
                          {openFaqId === faq.id && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }} 
                              animate={{ height: 'auto', opacity: 1 }} 
                              exit={{ height: 0, opacity: 0 }} 
                              className="bg-white border-t border-gray-100"
                            >
                              <div className="px-6 py-5">
                                <p className="text-gray-600 font-bold leading-relaxed mb-6">{faq.a}</p>
                                <div className="flex items-center gap-4 border-t border-gray-100 pt-4">
                                  <span className="text-xs font-black uppercase tracking-widest text-gray-400">Was this helpful?</span>
                                  <div className="flex gap-2">
                                    <button 
                                      onClick={() => setHelpfulVotes(p => ({...p, [faq.id]: 'up'}))}
                                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${helpfulVotes[faq.id] === 'up' ? 'bg-[#ECFDF5] border border-[#A7F3D0]' : 'bg-gray-50 border border-gray-100 hover:bg-gray-100'}`}
                                    >
                                      👍
                                    </button>
                                    <button 
                                      onClick={() => setHelpfulVotes(p => ({...p, [faq.id]: 'down'}))}
                                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${helpfulVotes[faq.id] === 'down' ? 'bg-red-50 border border-red-200' : 'bg-gray-50 border border-gray-100 hover:bg-gray-100'}`}
                                    >
                                      👎
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>

          {/* --- TRACK MY REFUND --- */}
          <div className="lg:col-span-1">
            <div className="bg-[#0A0F1E] rounded-[32px] p-8 shadow-2xl shadow-blue-900/20 text-white sticky top-28">
              <h3 className="text-2xl font-black mb-6 tracking-tight">Track Your Refund</h3>
              
              <form onSubmit={handleCheckRefund} className="mb-8">
                <label className="block text-[10px] uppercase tracking-widest font-black text-gray-400 mb-2 pl-1">Booking PNR</label>
                <div className="flex gap-3">
                  <input 
                    type="text" 
                    value={pnr}
                    onChange={(e) => setPnr(e.target.value.toUpperCase())}
                    placeholder="e.g. AX7K29" 
                    required
                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3.5 font-black uppercase tracking-wider focus:outline-none focus:border-[#38BDF8]"
                  />
                  <button type="submit" disabled={refundStatus === 'loading'} className="bg-[#38BDF8] hover:bg-cyan-400 text-[#0A0F1E] font-black px-6 rounded-xl transition-colors disabled:opacity-50">
                    {refundStatus === 'loading' ? <span className="animate-spin w-4 h-4 border-2 border-[#0A0F1E] border-t-transparent rounded-full block"></span> : 'Check'}
                  </button>
                </div>
              </form>

              <AnimatePresence mode="wait">
                {refundStatus === 'found' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs uppercase tracking-widest font-bold text-gray-400">Status</span>
                      <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></span> Processing
                      </span>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-bold text-gray-400">Amount</span>
                        <span className="font-black text-white">₹3,200</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-bold text-gray-400">Initiated</span>
                        <span className="font-black text-white text-right">20 Apr 2026</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-bold text-gray-400">Expected Credit</span>
                        <span className="font-black text-[#00C48C] text-right">26 Apr – 2 May 2026</span>
                      </div>
                      <div className="flex justify-between pb-1">
                        <span className="text-xs font-bold text-gray-400">Bank</span>
                        <span className="font-black text-white text-right">HDFC ending 4242</span>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                {refundStatus === 'not_found' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center">
                    <p className="text-red-400 font-bold text-sm">No active refund found for PNR <strong className="text-white">{pnr}</strong>.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
        </div>
      </div>

      {/* --- AEROBOT WIDGET --- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        <AnimatePresence>
          {botOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.9 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, y: 20, scale: 0.9 }} 
              className="bg-white border border-gray-200 shadow-2xl rounded-2xl w-[360px] h-[480px] mb-4 flex flex-col overflow-hidden origin-bottom-right"
            >
              {/* Header */}
              <div className="bg-[#0A0F1E] px-5 py-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#38BDF8] rounded-full flex items-center justify-center shadow-inner">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A0F1E" strokeWidth="2.5"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                  </div>
                  <span className="font-black tracking-widest text-sm">AeroBot</span>
                </div>
                <button onClick={() => setBotOpen(false)} className="text-white/60 hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 bg-[#F8FAFC] p-4 overflow-y-auto flex flex-col gap-4">
                {messages.map(msg => (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    key={msg.id} 
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm font-bold leading-relaxed ${msg.sender === 'user' ? 'bg-[#2563EB] text-white rounded-tr-sm' : 'bg-white border border-gray-100 text-[#0A0F1E] rounded-tl-sm shadow-sm'}`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                    </div>
                  </motion.div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick Replies */}
              <div className="px-3 pt-2 pb-3 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
                {['Check my booking', 'Cancel my flight', 'Refund status'].map(chip => (
                  <button key={chip} onClick={() => handleBotReply(chip)} disabled={isTyping} className="whitespace-nowrap bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[#0A0F1E] font-black text-[10px] uppercase tracking-widest px-3 py-2 rounded-full transition-colors shrink-0 disabled:opacity-50">
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-3 bg-white border-t border-gray-100 flex gap-2 shrink-0">
                <input 
                  type="text" 
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleBotReply(botInput)}
                  placeholder="Type a message..." 
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 font-bold text-sm focus:outline-none focus:border-[#2563EB]"
                />
                <button onClick={() => handleBotReply(botInput)} disabled={!botInput.trim()} className="w-10 h-10 bg-[#2563EB] hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-full flex items-center justify-center transition-colors shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBotOpen(!botOpen)}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-colors relative z-10 ${botOpen ? 'bg-white text-[#0A0F1E]' : 'bg-[#0A0F1E] text-white'}`}
        >
          {botOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0011.5 2 1.5 1.5 0 0010 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
          )}
          {!botOpen && (
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></div>
          )}
        </motion.button>
      </div>

    </div>
  )
}
