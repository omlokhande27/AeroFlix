'use client'
import { useState, useEffect, Suspense } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

function PaymentContent() {
  const router = useRouter()
  
  // --- Timer State ---
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59) // 14:59
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0)
    }, 1000)
    return () => clearInterval(timer)
  }, [])
  
  const min = Math.floor(timeLeft / 60)
  const sec = timeLeft % 60
  const timeStr = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  const isUrgent = timeLeft < 120 // under 2 min
  
  // Circular progress: circumference of circle r=40 is ~251.2
  // We want dashoffset to go from 0 (full) to 251.2 (empty)
  const dashoffset = 251.2 - (timeLeft / 899) * 251.2 

  // --- Tabs State ---
  const [activeTab, setActiveTab] = useState('Card')

  // --- Card State ---
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [isFlipped, setIsFlipped] = useState(false)
  const [saveCard, setSaveCard] = useState(true)

  const getCardType = (num: string) => {
    const cleanNum = num.replace(/\D/g, '')
    if (cleanNum.startsWith('4')) return 'VISA'
    if (cleanNum.startsWith('5')) return 'Mastercard'
    if (cleanNum.startsWith('34') || cleanNum.startsWith('37')) return 'AMEX'
    if (cleanNum.startsWith('6')) return 'RuPay'
    return ''
  }
  const cardType = getCardType(cardNumber)

  // --- UPI State ---
  const [upiId, setUpiId] = useState('')
  const [verifyingUpi, setVerifyingUpi] = useState(false)
  const [upiVerified, setUpiVerified] = useState(false)

  const handleVerifyUpi = () => {
    setVerifyingUpi(true)
    setTimeout(() => {
      setVerifyingUpi(false)
      setUpiVerified(true)
    }, 1000)
  }

  // --- EMI State ---
  const [selectedEmi, setSelectedEmi] = useState<string | null>(null)
  
  const emiData = [
    { bank: 'HDFC Bank', rates: [{ m: 3, amt: 1400, int: 12 }, { m: 6, amt: 720, int: 13 }, { m: 9, amt: 495, int: 14 }, { m: 12, amt: 380, int: 15 }] },
    { bank: 'ICICI Bank', rates: [{ m: 3, amt: 1410, int: 13 }, { m: 6, amt: 725, int: 14 }, { m: 9, amt: 500, int: 15 }, { m: 12, amt: 385, int: 15 }] },
    { bank: 'SBI Card', rates: [{ m: 3, amt: 1395, int: 11 }, { m: 6, amt: 715, int: 12 }, { m: 9, amt: 490, int: 13 }, { m: 12, amt: 375, int: 14 }] },
  ]

  // --- Pay Action ---
  const [isPaying, setIsPaying] = useState(false)
  const handlePay = () => {
    setIsPaying(true)
    setTimeout(() => {
      router.push('/book/confirmation')
    }, 2000)
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24 pt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Top Stepper --- */}
        <div className="w-full max-w-2xl mx-auto mb-8 mt-4">
          <div className="relative flex justify-between items-center">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0"></div>
            <motion.div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#2563EB] rounded-full z-0"
              initial={{ width: '50%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            ></motion.div>
            {[
              { num: 1, label: 'Traveller Details' },
              { num: 2, label: 'Add-ons' },
              { num: 3, label: 'Payment' }
            ].map(s => (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${3 >= s.num ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-200/50 ring-4 ring-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>
                  {3 > s.num ? '✓' : s.num}
                </div>
                <div className={`absolute top-12 whitespace-nowrap text-[11px] uppercase tracking-wider font-bold text-[#0A0F1E]`}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Price Lock Timer --- */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background ring */}
              <circle cx="50" cy="50" r="40" stroke="#E5E7EB" strokeWidth="5" fill="none" />
              {/* Animated foreground ring */}
              <circle 
                cx="50" cy="50" r="40" 
                stroke={isUrgent ? '#F59E0B' : '#00C48C'} 
                strokeWidth="5" 
                fill="none" 
                strokeDasharray="251.2" 
                strokeDashoffset={dashoffset} 
                strokeLinecap="round" 
                className="transition-all duration-1000 ease-linear" 
              />
            </svg>
            <div className="text-center z-10 flex flex-col items-center justify-center mt-1">
              <div className="text-[8px] text-gray-500 uppercase font-black tracking-widest">Locked For</div>
              <div className={`text-xl font-black tabular-nums tracking-tight mt-0.5 ${isUrgent ? 'text-amber-500' : 'text-[#0A0F1E]'}`}>
                {timeStr}
              </div>
            </div>
          </div>
        </div>

        {/* --- Payment Box --- */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[460px]">
          
          {/* Tabs Sidebar */}
          <div className="w-full md:w-64 bg-gray-50/50 border-r border-gray-100 p-4 flex md:flex-col gap-2 overflow-x-auto">
            {['Card', 'UPI', 'Net Banking', 'EMI'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`flex-shrink-0 md:flex-shrink text-left px-5 py-4 rounded-xl font-bold text-sm transition-all flex items-center gap-3 ${activeTab === tab ? 'bg-white text-[#2563EB] shadow-sm border border-gray-100' : 'text-gray-500 hover:bg-gray-100/80 hover:text-gray-800 border border-transparent'}`}
              >
                <span className={`text-lg ${activeTab === tab ? 'opacity-100' : 'opacity-50'}`}>
                  {tab === 'Card' && '💳'}
                  {tab === 'UPI' && '⚡'}
                  {tab === 'Net Banking' && '🏛️'}
                  {tab === 'EMI' && '📅'}
                </span>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 md:p-8">
            
            {/* TAB 1: CARD */}
            {activeTab === 'Card' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col xl:flex-row gap-10 h-full">
                {/* Form */}
                <div className="flex-1 space-y-5">
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1.5 block">Card Number</label>
                    <div className="relative">
                      <input type="text" maxLength={19} value={cardNumber} onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())} placeholder="0000 0000 0000 0000" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-black tracking-widest focus:ring-0 focus:border-[#2563EB] outline-none transition-colors pr-20" />
                      {cardType && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-[#2563EB] bg-blue-50 px-2 py-1 rounded-md uppercase tracking-widest">{cardType}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 mb-1.5 block">Cardholder Name</label>
                    <input type="text" value={cardName} onChange={e => setCardName(e.target.value)} placeholder="Name on card" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-bold uppercase focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Expiry Date</label>
                      <input type="text" maxLength={5} value={cardExpiry} onChange={e => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').trim())} placeholder="MM/YY" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-bold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">CVV</label>
                      <input type="password" maxLength={4} value={cardCvv} onChange={e => setCardCvv(e.target.value.replace(/\D/g, ''))} onFocus={() => setIsFlipped(true)} onBlur={() => setIsFlipped(false)} placeholder="•••" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-bold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer group w-max mt-2">
                    <input type="checkbox" checked={saveCard} onChange={e => setSaveCard(e.target.checked)} className="w-4 h-4 rounded text-[#2563EB] border-gray-300 focus:ring-[#2563EB]" />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-[#0A0F1E] transition-colors">Securely save card for future bookings</span>
                  </label>
                </div>

                {/* Card Preview */}
                <div className="w-full xl:w-72 h-48 perspective-1000 shrink-0 mx-auto mt-4 xl:mt-0">
                  <div className={`relative w-full h-full transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                    
                    {/* Front */}
                    <div className="absolute w-full h-full rounded-2xl bg-gradient-to-tr from-[#0A0F1E] to-[#1e2a4a] text-white p-6 shadow-xl backface-hidden flex flex-col justify-between border border-gray-800">
                      <div className="flex justify-between items-start">
                        <svg width="40" height="30" viewBox="0 0 32 24" fill="none"><rect width="32" height="24" rx="4" fill="#EAB308"/><rect x="4" y="4" width="8" height="16" rx="2" fill="#CA8A04"/><rect x="16" y="8" width="12" height="8" rx="2" fill="#CA8A04"/></svg>
                        <span className="text-sm font-black italic opacity-80">{cardType || 'CARD'}</span>
                      </div>
                      <div className="text-[22px] tracking-widest font-mono font-medium drop-shadow-md">{cardNumber || '•••• •••• •••• ••••'}</div>
                      <div className="flex justify-between items-end uppercase">
                        <div>
                          <div className="text-[8px] opacity-60 font-bold mb-1 tracking-widest">CARDHOLDER</div>
                          <div className="text-xs font-bold tracking-wider truncate w-32">{cardName || 'YOUR NAME'}</div>
                        </div>
                        <div>
                          <div className="text-[8px] opacity-60 font-bold mb-1 tracking-widest">VALID THRU</div>
                          <div className="text-xs font-bold tracking-wider">{cardExpiry || 'MM/YY'}</div>
                        </div>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="absolute w-full h-full rounded-2xl bg-[#0A0F1E] text-white shadow-xl backface-hidden rotate-y-180 overflow-hidden border border-gray-800 flex flex-col">
                      <div className="w-full h-10 bg-black mt-6 opacity-80"></div>
                      <div className="px-6 mt-4 flex justify-end">
                        <div className="bg-white w-full h-10 rounded flex items-center justify-end px-3">
                          <span className="text-black font-mono text-base italic font-bold">{cardCvv || '•••'}</span>
                        </div>
                      </div>
                      <div className="px-6 mt-4 text-[9px] opacity-40 text-center uppercase font-bold tracking-wider">
                        CVV is a 3 or 4 digit security code usually found on the back of your card
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: UPI */}
            {activeTab === 'UPI' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto space-y-8 h-full flex flex-col justify-center py-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 mb-1.5 block">Enter UPI ID</label>
                  <div className="flex gap-2">
                    <input type="text" value={upiId} onChange={e => { setUpiId(e.target.value); setUpiVerified(false) }} placeholder="username@upi" className="flex-1 rounded-xl border-gray-200 border-2 p-3.5 text-sm font-bold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    <button onClick={handleVerifyUpi} disabled={!upiId.includes('@')} className="bg-[#EBF0FF] disabled:bg-gray-100 disabled:text-gray-400 text-[#2563EB] px-6 rounded-xl text-sm font-bold hover:bg-[#2563EB] hover:text-white transition-colors">
                      {verifyingUpi ? '...' : upiVerified ? '✓ Verified' : 'Verify'}
                    </button>
                  </div>
                </div>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-gray-200"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-[10px] font-black uppercase tracking-widest">OR PAY VIA</span>
                  <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <div className="flex gap-8 items-center justify-center flex-wrap sm:flex-nowrap">
                  {/* QR Pattern Placeholder */}
                  <div className="w-36 h-36 bg-gray-50 border-2 border-gray-200 rounded-2xl p-2 shrink-0 flex items-center justify-center relative overflow-hidden">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                      <defs><pattern id="qr" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="#CBD5E1" strokeWidth="2.5"/></pattern></defs>
                      <rect width="100%" height="100%" fill="url(#qr)" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white p-2 rounded-xl shadow-md border border-gray-100">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#2563EB"><path d="M12 2L2 22h20L12 2z"/></svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 flex-1 w-full">
                    {[
                      { name: 'Google Pay', icon: 'G' },
                      { name: 'PhonePe', icon: 'P' },
                      { name: 'Paytm', icon: '₹' },
                    ].map(app => (
                      <button key={app.name} className="w-full flex items-center gap-3 p-3.5 rounded-xl border-2 border-gray-100 hover:border-[#2563EB] hover:bg-blue-50 transition-colors">
                        <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-black text-[#0A0F1E] shadow-sm border border-gray-200">{app.icon}</div>
                        <span className="text-sm font-bold text-gray-800">{app.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: NET BANKING */}
            {activeTab === 'Net Banking' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 h-full flex flex-col justify-center">
                <div>
                  <label className="text-xs font-bold text-gray-500 mb-3 block uppercase tracking-wider">Popular Banks</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak'].map(bank => (
                      <button key={bank} className="flex flex-col items-center justify-center gap-3 p-5 border-2 border-gray-100 rounded-2xl hover:border-[#2563EB] hover:bg-blue-50 transition-all focus:border-[#2563EB] focus:bg-blue-50">
                        <div className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center font-black text-[#2563EB] text-xl">{bank[0]}</div>
                        <span className="text-sm font-bold text-gray-700">{bank}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4">
                  <label className="text-xs font-bold text-gray-500 mb-2 block uppercase tracking-wider">Other Banks</label>
                  <select className="w-full rounded-xl border-gray-200 border-2 p-4 text-sm font-bold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors text-gray-700">
                    <option value="">Select your bank...</option>
                    <option value="pnb">Punjab National Bank</option>
                    <option value="bob">Bank of Baroda</option>
                    <option value="yes">Yes Bank</option>
                    <option value="idfc">IDFC First Bank</option>
                  </select>
                </div>
              </motion.div>
            )}

            {/* TAB 4: EMI */}
            {activeTab === 'EMI' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 max-h-full overflow-y-auto pr-2">
                <label className="text-xs font-bold text-gray-500 block uppercase tracking-wider">Select EMI Plan (Total: ₹4,111)</label>
                <div className="rounded-2xl border-2 border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b-2 border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                          <th className="p-4 whitespace-nowrap">Bank</th>
                          <th className="p-4 text-center whitespace-nowrap">3 Months</th>
                          <th className="p-4 text-center whitespace-nowrap">6 Months</th>
                          <th className="p-4 text-center whitespace-nowrap">9 Months</th>
                          <th className="p-4 text-center whitespace-nowrap">12 Months</th>
                        </tr>
                      </thead>
                      <tbody>
                        {emiData.map((row, idx) => (
                          <tr key={idx} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                            <td className="p-4 font-bold text-sm text-[#0A0F1E] whitespace-nowrap">{row.bank}</td>
                            {row.rates.map(r => {
                              const id = `${row.bank}-${r.m}`
                              const isSelected = selectedEmi === id
                              return (
                                <td key={r.m} className="p-2 align-top">
                                  <button onClick={() => setSelectedEmi(id)} className={`w-full p-3 rounded-xl text-center border-2 transition-all ${isSelected ? 'border-[#2563EB] bg-[#EBF0FF] shadow-sm' : 'border-transparent hover:border-gray-200 bg-white'}`}>
                                    <div className={`font-black text-sm ${isSelected ? 'text-[#2563EB]' : 'text-[#0A0F1E]'}`}>₹{r.amt}</div>
                                    <div className="text-[9px] font-bold text-gray-400 mt-1 uppercase">@ {r.int}% p.a.</div>
                                  </button>
                                </td>
                              )
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <AnimatePresence>
                  {selectedEmi && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="bg-[#ECFDF5] text-[#059669] p-4 rounded-xl text-xs font-bold flex items-center gap-2 border border-[#A7F3D0]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> EMI plan selected. You will be redirected to the bank portal upon confirmation.
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

          </div>
        </div>

        {/* --- BOTTOM SECTION --- */}
        <div className="mt-10 space-y-6 max-w-md mx-auto pb-12">
          {/* Security Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">
            <span className="flex items-center gap-1.5"><span className="text-gray-500 text-sm">🔒</span> SSL Secured</span>
            <span className="hidden sm:inline">•</span>
            <span>PCI-DSS Compliant</span>
            <span className="hidden sm:inline">•</span>
            <span>256-bit Encrypted</span>
          </div>

          {/* Pay Button */}
          <button 
            onClick={handlePay} 
            disabled={isPaying || (activeTab === 'EMI' && !selectedEmi)} 
            className={`w-full bg-gradient-to-r from-[#0057FF] to-[#00B4D8] hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-5 rounded-2xl font-black text-xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5`}
          >
            {isPaying ? (
              <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              `Pay ₹4,111`
            )}
          </button>

          {/* Go Back */}
          <button onClick={() => router.push('/book/booking')} className="block mx-auto text-gray-400 font-bold text-xs hover:text-[#0A0F1E] uppercase tracking-widest transition-colors pb-2">
            ← Go Back to Booking Details
          </button>
        </div>

      </div>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="w-12 h-12 border-4 border-[#2563EB] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <PaymentContent />
    </Suspense>
  )
}
