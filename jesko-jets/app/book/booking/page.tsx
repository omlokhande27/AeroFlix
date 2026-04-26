'use client'
import { useState, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

function BookingContent() {
  const router = useRouter()
  const params = useSearchParams()

  // Flight Summary Params
  const fromCode = params.get('fromCode') || 'DEL'
  const toCode = params.get('toCode') || 'BOM'
  const airline = params.get('airline') || 'IndiGo'
  const flightNo = params.get('fn') || '6E-204'
  const cabin = params.get('cabin') || 'Economy'
  const basePriceParam = parseInt(params.get('price') || '3499')

  const [step, setStep] = useState(1)

  // --- Step 1 State ---
  const [title, setTitle] = useState('Mr')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [dob, setDob] = useState('')
  const [gender, setGender] = useState('Male')
  const [idType, setIdType] = useState('Passport')
  const [idNumber, setIdNumber] = useState('')
  const [nationality, setNationality] = useState('Indian')
  const [saveTraveller, setSaveTraveller] = useState(false)
  
  // Contact
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', ''])
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null)
  ]
  
  // GST
  const [showGst, setShowGst] = useState(false)
  const [gstNo, setGstNo] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyEmail, setCompanyEmail] = useState('')

  // --- Step 2 State ---
  const [baggage, setBaggage] = useState(0)
  const [meal, setMeal] = useState('None')
  const [insurance, setInsurance] = useState(false)

  // --- Step 3 State ---
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState(false)

  // Pricing Logic
  const baseFare = basePriceParam
  const taxes = 612
  const addOnsTotal = baggage + (insurance ? 299 : 0)
  const subtotal = baseFare + taxes + addOnsTotal
  const discount = promoApplied ? subtotal * 0.2 : 0
  const total = subtotal - discount

  const handleOtpChange = (index: number, val: string) => {
    if (!/^\d*$/.test(val)) return
    const newOtp = [...otp]
    newOtp[index] = val.substring(val.length - 1)
    setOtp(newOtp)
    if (val && index < 3) {
      otpRefs[index + 1].current?.focus()
    }
  }

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'AERO20') {
      setPromoApplied(true)
      setPromoError(false)
    } else {
      setPromoApplied(false)
      setPromoError(true)
    }
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-24 pt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Top Stepper --- */}
        <div className="w-full max-w-2xl mx-auto mb-12 px-4 mt-4">
          <div className="relative flex justify-between items-center">
            {/* Background Line */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full z-0"></div>
            {/* Active Line */}
            <motion.div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#2563EB] rounded-full z-0"
              initial={{ width: '0%' }}
              animate={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            ></motion.div>

            {/* Step Nodes */}
            {[
              { num: 1, label: 'Traveller Details' },
              { num: 2, label: 'Add-ons' },
              { num: 3, label: 'Review & Pay' }
            ].map(s => (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${step >= s.num ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-200/50 ring-4 ring-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>
                  {step > s.num ? '✓' : s.num}
                </div>
                <div className={`absolute top-12 whitespace-nowrap text-[11px] uppercase tracking-wider font-bold transition-colors ${step >= s.num ? 'text-[#0A0F1E]' : 'text-gray-400'}`}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Main Layout --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-start mt-20">
          
          {/* Left Content Area */}
          <div className="flex-1 w-full space-y-6">
            
            {/* ===== STEP 1 ===== */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <h2 className="text-2xl font-black text-[#0A0F1E]">Traveller Details</h2>
                
                {/* Personal Info */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wider flex items-center gap-2">
                    <span className="text-[#2563EB]">👤</span> Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Title</label>
                      <select value={title} onChange={e => setTitle(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors">
                        <option>Mr</option><option>Mrs</option><option>Ms</option><option>Dr</option>
                      </select>
                    </div>
                    <div className="md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">First Name</label>
                      <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Last Name</label>
                      <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Date of Birth</label>
                      <input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none text-gray-700 transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Gender</label>
                      <div className="flex gap-6 items-center h-[52px]">
                        {['Male', 'Female', 'Other'].map(g => (
                          <label key={g} className="flex items-center gap-2 cursor-pointer text-sm font-bold text-[#0A0F1E]">
                            <input type="radio" checked={gender === g} onChange={() => setGender(g)} className="w-4 h-4 text-[#2563EB] border-gray-300 focus:ring-[#2563EB]" />
                            {g}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <hr className="border-gray-100 mb-6" />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">ID Type</label>
                      <div className="flex rounded-xl border-2 border-gray-200 overflow-hidden h-[52px] bg-gray-50 p-1">
                        {['Passport', 'Aadhar'].map(id => (
                          <button key={id} onClick={() => setIdType(id)} className={`flex-1 text-xs font-bold rounded-lg transition-all ${idType === id ? 'bg-white text-[#2563EB] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{id}</button>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">{idType} Number</label>
                      <input type="text" value={idNumber} onChange={e => setIdNumber(e.target.value)} placeholder={`Enter ${idType}`} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                    <div className="md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Nationality</label>
                      <select value={nationality} onChange={e => setNationality(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors">
                        <option>Indian</option><option>American</option><option>British</option><option>Canadian</option><option>Australian</option><option>Singaporean</option><option>Emirati</option><option>Other</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer group w-max">
                    <input type="checkbox" checked={saveTraveller} onChange={e => setSaveTraveller(e.target.checked)} className="w-4 h-4 rounded text-[#2563EB] border-gray-300 focus:ring-[#2563EB]" />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-[#0A0F1E] transition-colors">Save this traveller for future bookings</span>
                  </label>
                </div>

                {/* Contact Details */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wider flex items-center gap-2">
                    <span className="text-[#38BDF8]">📱</span> Contact Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Email Address</label>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="For e-ticket & updates" className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-500 mb-1.5 block">Mobile Number</label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">+91</span>
                          <input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} placeholder="00000 00000" className="w-full rounded-xl border-gray-200 border-2 p-3.5 pl-12 text-sm font-semibold focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                        </div>
                        <button onClick={() => setOtpSent(true)} disabled={mobile.length < 10} className="bg-[#0A0F1E] disabled:bg-gray-200 disabled:text-gray-400 text-white px-5 rounded-xl text-xs font-bold hover:bg-[#2563EB] transition-colors">
                          Send OTP
                        </button>
                      </div>
                      
                      <AnimatePresence>
                        {otpSent && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="overflow-hidden">
                            <div className="mt-4 flex gap-3">
                              {otp.map((digit, i) => (
                                <input key={i} ref={otpRefs[i]} type="text" maxLength={1} value={digit} onChange={e => handleOtpChange(i, e.target.value)}
                                  className="w-12 h-12 text-center rounded-xl border-2 border-gray-200 font-black text-xl focus:border-[#2563EB] focus:ring-0 outline-none transition-colors"
                                />
                              ))}
                              {otp.join('').length === 4 && (
                                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xs text-[#00C48C] font-black self-center ml-2 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-md">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Verified
                                </motion.span>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* GST Details */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                  <button onClick={() => setShowGst(!showGst)} className="w-full p-6 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors">
                    <span className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">
                      <span className="text-gray-400">🏢</span> Add GST Details (Optional)
                    </span>
                    <span className={`transform transition-transform text-gray-400 ${showGst ? 'rotate-180' : ''}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
                  </button>
                  <AnimatePresence>
                    {showGst && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-gray-50/50">
                        <div className="p-6 pt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="text-xs font-bold text-gray-500 mb-1.5 block">GST Number</label>
                            <input type="text" value={gstNo} onChange={e => setGstNo(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold outline-none focus:border-[#2563EB]" />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-500 mb-1.5 block">Company Name</label>
                            <input type="text" value={companyName} onChange={e => setCompanyName(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold outline-none focus:border-[#2563EB]" />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-500 mb-1.5 block">Company Email</label>
                            <input type="email" value={companyEmail} onChange={e => setCompanyEmail(e.target.value)} className="w-full rounded-xl border-gray-200 border-2 p-3.5 text-sm font-semibold outline-none focus:border-[#2563EB]" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex justify-end pt-2">
                  <button onClick={() => setStep(2)} disabled={!firstName || !lastName || !mobile} className="bg-[#2563EB] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                    Continue to Add-ons <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== STEP 2 ===== */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-black text-[#0A0F1E]">Upgrade Your Trip</h2>
                
                {/* Extra Baggage */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wider flex items-center gap-2">🧳 Extra Baggage</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'None', price: 0 },
                      { label: '+ 5 kg', price: 599 },
                      { label: '+ 10 kg', price: 999 },
                      { label: '+ 15 kg', price: 1499 },
                    ].map(b => (
                      <button key={b.label} onClick={() => setBaggage(b.price)} className={`p-4 rounded-2xl border-2 text-left transition-all relative ${baggage === b.price ? 'border-[#2563EB] bg-[#EBF0FF]' : 'border-gray-100 hover:border-gray-300'}`}>
                        {baggage === b.price && <div className="absolute top-2 right-2 w-4 h-4 bg-[#2563EB] rounded-full flex items-center justify-center"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>}
                        <div className={`font-black ${baggage === b.price ? 'text-[#2563EB]' : 'text-[#0A0F1E]'}`}>{b.label}</div>
                        {b.price > 0 && <div className="text-xs mt-1 text-gray-500 font-bold">+ ₹{b.price}</div>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Meals */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-5 uppercase tracking-wider flex items-center gap-2">🍱 Pre-book Meal</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'No Meal', icon: '🍽️' },
                      { label: 'Veg', icon: '🥗' },
                      { label: 'Non-Veg', icon: '🍗' },
                      { label: 'Jain', icon: '🌱' },
                    ].map(m => (
                      <button key={m.label} onClick={() => setMeal(m.label)} className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all relative ${meal === m.label ? 'border-[#2563EB] bg-[#EBF0FF]' : 'border-gray-100 hover:border-gray-300'}`}>
                        {meal === m.label && <div className="absolute top-2 right-2 w-4 h-4 bg-[#2563EB] rounded-full flex items-center justify-center"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>}
                        <div className="text-3xl">{m.icon}</div>
                        <div className={`text-sm font-black ${meal === m.label ? 'text-[#2563EB]' : 'text-[#0A0F1E]'}`}>{m.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Insurance */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-0 opacity-50 pointer-events-none"></div>
                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <div>
                      <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider flex items-center gap-2">🛡️ Travel Insurance</h3>
                      <p className="text-sm text-gray-500 font-bold mt-1">Protect your trip for just <span className="text-[#0A0F1E]">₹299</span> per person</p>
                    </div>
                    <button onClick={() => setInsurance(!insurance)} className={`w-14 h-8 rounded-full relative transition-colors shrink-0 shadow-inner ${insurance ? 'bg-[#00C48C]' : 'bg-gray-300'}`}>
                      <div className={`w-6 h-6 bg-white rounded-full absolute top-1 shadow transition-transform ${insurance ? 'translate-x-7' : 'translate-x-1'}`}></div>
                    </button>
                  </div>

                  <AnimatePresence>
                    {insurance && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden relative z-10">
                        <div className="bg-green-50/50 p-4 rounded-2xl mt-4 flex flex-col md:flex-row gap-4 justify-between border border-green-100">
                          <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C48C" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Trip Cancellation Cover
                          </div>
                          <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C48C" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Medical Emergency
                          </div>
                          <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C48C" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Baggage Loss
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex justify-between pt-2 items-center">
                  <button onClick={() => setStep(1)} className="text-gray-500 font-bold px-4 hover:text-[#0A0F1E] flex items-center gap-1 transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back
                  </button>
                  <button onClick={() => setStep(3)} className="bg-[#2563EB] hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                    Review Details <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== STEP 3 ===== */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-black text-[#0A0F1E]">Review & Confirm</h2>
                
                {/* Summary Box */}
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Traveller Info</h3>
                    <button onClick={() => setStep(1)} className="text-[#2563EB] bg-blue-50 px-3 py-1 rounded-md text-xs font-bold hover:bg-[#2563EB] hover:text-white transition-colors">EDIT</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-sm">
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Name</span><span className="font-black text-[#0A0F1E]">{title} {firstName} {lastName}</span></div>
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Date of Birth</span><span className="font-black text-[#0A0F1E]">{dob || '-'}</span></div>
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Contact</span><span className="font-black text-[#0A0F1E] truncate block">{email || '-'}</span><span className="font-bold text-gray-600">{mobile}</span></div>
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">{idType}</span><span className="font-black text-[#0A0F1E]">{idNumber || '-'}</span></div>
                  </div>

                  <hr className="my-8 border-gray-100" />

                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Selected Add-ons</h3>
                    <button onClick={() => setStep(2)} className="text-[#2563EB] bg-blue-50 px-3 py-1 rounded-md text-xs font-bold hover:bg-[#2563EB] hover:text-white transition-colors">EDIT</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-sm">
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Extra Baggage</span><span className="font-black text-[#0A0F1E]">{baggage ? `+ ${baggage===599?'5kg':baggage===999?'10kg':'15kg'}` : 'None'}</span></div>
                    <div><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Meal Preference</span><span className="font-black text-[#0A0F1E]">{meal}</span></div>
                    <div className="col-span-2"><span className="text-gray-400 block text-[11px] font-bold uppercase mb-1">Travel Insurance</span><span className="font-black text-[#0A0F1E]">{insurance ? 'Added (₹299)' : 'Opted Out'}</span></div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider flex items-center gap-2">🏷️ Have a promo code?</h3>
                  <div className="flex gap-3 relative max-w-md">
                    <input type="text" value={promoCode} onChange={e => { setPromoCode(e.target.value); setPromoApplied(false); setPromoError(false) }} placeholder="Enter AERO20" className="flex-1 rounded-xl border-gray-200 border-2 p-3.5 text-sm font-black uppercase focus:ring-0 focus:border-[#2563EB] outline-none transition-colors" />
                    <button onClick={handleApplyPromo} className="bg-[#0A0F1E] text-white px-8 rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors shadow-sm">Apply</button>
                  </div>
                  
                  <AnimatePresence>
                    {promoApplied && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-[#00C48C] font-bold mt-3 flex items-center gap-1.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg> Awesome! 20% discount successfully applied.
                      </motion.p>
                    )}
                    {promoError && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 font-bold mt-3">
                        Invalid promo code. Try AERO20.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-col-reverse md:flex-row justify-between pt-2 items-center gap-6">
                  <button onClick={() => setStep(2)} className="text-gray-500 font-bold px-4 hover:text-[#0A0F1E] flex items-center gap-1 transition-colors w-full md:w-auto justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back to Add-ons
                  </button>
                  <button onClick={() => router.push('/book/payment')} className="bg-[#00C48C] hover:bg-emerald-500 text-white w-full md:w-auto px-10 py-4 rounded-xl font-black text-lg transition-all shadow-md shadow-emerald-200/50 hover:shadow-lg flex items-center justify-center gap-2">
                    Proceed to Payment <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </motion.div>
            )}

          </div>

          {/* ===== RIGHT SIDEBAR (Sticky) ===== */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 sticky top-24">
              <h3 className="font-black text-lg text-[#0A0F1E] mb-6 uppercase tracking-wider">Fare Summary</h3>
              
              <div className="flex items-center gap-3 mb-6 bg-gray-50 p-3 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563EB] flex items-center justify-center font-black text-sm shrink-0">
                  {airline.substring(0,2).toUpperCase()}
                </div>
                <div>
                  <div className="font-black text-[#0A0F1E] flex items-center gap-1.5">
                    {fromCode} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg> {toCode}
                  </div>
                  <div className="text-xs text-gray-500 font-bold mt-0.5">{flightNo} • {cabin}</div>
                </div>
              </div>

              <hr className="border-dashed border-gray-200 mb-5" />

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Base Fare (1 Adult)</span>
                  <span className="font-black text-[#0A0F1E]">₹{baseFare.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">Taxes & Surcharges</span>
                  <span className="font-black text-[#0A0F1E]">₹{taxes.toLocaleString()}</span>
                </div>
                
                <AnimatePresence>
                  {addOnsTotal > 0 && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex justify-between items-center overflow-hidden">
                      <span className="text-gray-500 font-bold py-1">Add-ons</span>
                      <span className="font-black text-[#0A0F1E] py-1">₹{addOnsTotal.toLocaleString()}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {promoApplied && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex justify-between items-center overflow-hidden text-[#00C48C] bg-green-50/50 p-2 rounded-lg -mx-2 px-2">
                      <span className="font-black py-1">Promo Discount</span>
                      <span className="font-black py-1">-₹{discount.toLocaleString()}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <hr className="border-gray-200 my-5" />

              <div className="flex justify-between items-end">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Pay</span>
                <div className="text-right">
                  <AnimatePresence>
                    {promoApplied && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="text-xs text-gray-400 line-through font-bold mb-0.5">
                        ₹{subtotal.toLocaleString()}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.div 
                    key={total} // animate when total changes
                    initial={{ scale: 1.1, color: '#2563EB' }} 
                    animate={{ scale: 1, color: '#0A0F1E' }} 
                    className="text-[32px] font-black leading-none"
                  >
                    ₹{total.toLocaleString()}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2563EB] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-lg font-black text-[#0A0F1E]">Preparing Checkout...</h2>
        </div>
      </div>
    }>
      <BookingContent />
    </Suspense>
  )
}
