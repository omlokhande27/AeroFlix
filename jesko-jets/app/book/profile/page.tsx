'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'

// --- Mock Data ---
const savedTravellersMock = [
  { id: 1, name: 'Priya Sharma', idType: 'Passport', idNumber: 'XXXXX890' },
  { id: 2, name: 'Ananya Sharma', idType: 'Aadhar', idNumber: 'XXXX XXXX 1234' }
]

const pointsHistoryMock = [
  { date: '10 Mar 2026', desc: 'BOM → DXB Flight (Completed)', points: '+1,250', type: 'earn' },
  { date: '01 Feb 2026', desc: 'Seat Upgrade redemption', points: '-500', type: 'redeem' },
  { date: '15 Jan 2026', desc: 'DEL → BOM Flight (Completed)', points: '+800', type: 'earn' }
]

const activeSessionsMock = [
  { device: 'MacBook Pro - Safari', location: 'Delhi, India', current: true },
  { device: 'iPhone 15 Pro - App', location: 'Mumbai, India', current: false }
]

type Tab = 'Personal Info' | 'Saved Travellers' | 'Preferences' | 'Security' | 'Loyalty Points'
const TABS: Tab[] = ['Personal Info', 'Saved Travellers', 'Preferences', 'Loyalty Points', 'Security']

export default function ProfilePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<Tab>('Personal Info')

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
        router.push('/book/login')
      }
    }
    checkAuth()
  }, [router])

  // --- Tabs Components ---
  const PersonalInfoTab = () => {
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [toast, setToast] = useState(false)

    const handleSave = () => {
      setIsSaving(true)
      setTimeout(() => {
        setIsSaving(false)
        setIsEditing(false)
        setToast(true)
        setTimeout(() => setToast(false), 3000)
      }, 1200)
    }

    return (
      <div className="relative">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[28px] font-black text-[#0A0F1E] tracking-tight">Personal Information</h2>
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="text-[#2563EB] bg-[#EBF0FF] hover:bg-blue-100 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm">Edit Details</button>
          ) : (
            <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-700 font-bold text-sm px-4">Cancel</button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
            <input type="text" defaultValue="Rahul Sharma" disabled={!isEditing} className="w-full bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#2563EB] focus:bg-white disabled:opacity-70 disabled:cursor-not-allowed transition-all" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Email Address (Non-editable)</label>
            <input type="email" defaultValue="rahul@example.com" disabled className="w-full bg-gray-100 border-2 border-gray-100 text-gray-500 font-bold rounded-xl px-4 py-3.5 cursor-not-allowed opacity-70" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Mobile Number</label>
            <input type="tel" defaultValue="+91 98765 43210" disabled={!isEditing} className="w-full bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#2563EB] focus:bg-white disabled:opacity-70 disabled:cursor-not-allowed transition-all" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Date of Birth</label>
            <input type="date" defaultValue="1992-08-15" disabled={!isEditing} className="w-full bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#2563EB] focus:bg-white disabled:opacity-70 disabled:cursor-not-allowed transition-all" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Nationality</label>
            <select disabled={!isEditing} className="w-full bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#2563EB] focus:bg-white disabled:opacity-70 disabled:cursor-not-allowed transition-all appearance-none cursor-pointer">
              <option>Indian</option>
              <option>American</option>
              <option>British</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Gender</label>
            <select disabled={!isEditing} className="w-full bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-3.5 focus:outline-none focus:border-[#2563EB] focus:bg-white disabled:opacity-70 disabled:cursor-not-allowed transition-all appearance-none cursor-pointer">
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        {isEditing && (
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
            <button onClick={handleSave} disabled={isSaving} className="bg-[#0A0F1E] hover:bg-gray-800 text-white font-black px-8 py-4 rounded-xl transition-all shadow-md disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-wait flex items-center gap-3 uppercase tracking-widest text-xs">
              {isSaving ? <span className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full"></span> : 'Save Changes'}
            </button>
          </div>
        )}

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute -bottom-4 right-0 bg-[#00C48C] text-white px-6 py-4 rounded-xl shadow-xl font-black flex items-center gap-3 z-50">
              <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">✓</div> Profile updated
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  const SavedTravellersTab = () => {
    const [isAdding, setIsAdding] = useState(false)

    return (
      <div>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[28px] font-black text-[#0A0F1E] tracking-tight">Saved Travellers</h2>
          {!isAdding && (
            <button onClick={() => setIsAdding(true)} className="text-[#2563EB] bg-[#EBF0FF] hover:bg-blue-100 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest transition-colors shadow-sm flex items-center gap-2">
              <span className="text-lg leading-none">+</span> Add New
            </button>
          )}
        </div>

        <AnimatePresence>
          {isAdding && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="border border-gray-200 rounded-[24px] p-6 md:p-8 bg-gray-50 mb-8 shadow-inner">
                <h4 className="font-black text-[#0A0F1E] mb-6 text-lg">Add New Traveller</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  <select className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]">
                    <option>Mr</option><option>Mrs</option><option>Ms</option>
                  </select>
                  <input type="text" placeholder="First Name" className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]" />
                  <input type="text" placeholder="Last Name" className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]" />
                  <input type="date" className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]" />
                  <select className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]">
                    <option>Male</option><option>Female</option>
                  </select>
                  <select className="w-full bg-white border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-[#2563EB]">
                    <option>Passport</option><option>Aadhar</option>
                  </select>
                </div>
                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                  <button onClick={() => setIsAdding(false)} className="px-6 py-3 border-2 border-gray-200 text-gray-500 hover:text-[#0A0F1E] hover:border-gray-300 rounded-xl font-bold transition-colors">Cancel</button>
                  <button onClick={() => setIsAdding(false)} className="px-8 py-3 bg-[#0A0F1E] hover:bg-[#2563EB] text-white rounded-xl font-black uppercase tracking-widest text-xs transition-colors shadow-md">Save Traveller</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-4">
          {savedTravellersMock.map(t => (
            <div key={t.id} className="flex justify-between items-center border border-gray-100 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl">👤</div>
                <div>
                  <p className="font-black text-[#0A0F1E] text-lg">{t.name}</p>
                  <p className="text-gray-500 font-bold text-xs mt-0.5">{t.idType}: {t.idNumber}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-[#EBF0FF] text-gray-400 hover:text-[#2563EB] rounded-xl transition-colors">✏️</button>
                <button className="w-10 h-10 flex items-center justify-center bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-xl transition-colors">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const PreferencesTab = () => (
    <div>
      <h2 className="text-[28px] font-black text-[#0A0F1E] tracking-tight mb-8">Travel Preferences</h2>
      <div className="space-y-10">
        
        <div>
          <h4 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-4">Cabin Class Preference</h4>
          <div className="flex flex-col sm:flex-row gap-4">
            {['Economy', 'Business', 'First'].map((opt, i) => (
              <label key={opt} className="flex-1 cursor-pointer group">
                <input type="radio" name="cabin" className="peer hidden" defaultChecked={i === 0} />
                <div className="border-2 border-gray-100 rounded-xl py-4 text-center font-black text-gray-500 peer-checked:border-[#2563EB] peer-checked:text-[#2563EB] peer-checked:bg-[#EBF0FF] group-hover:bg-gray-50 transition-all shadow-sm">
                  {opt}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-4">Seat Preference</h4>
          <div className="flex flex-col sm:flex-row gap-4">
            {['Window', 'Middle', 'Aisle'].map((opt, i) => (
              <label key={opt} className="flex-1 cursor-pointer group">
                <input type="radio" name="seat" className="peer hidden" defaultChecked={i === 0} />
                <div className="border-2 border-gray-100 rounded-xl py-4 text-center font-black text-gray-500 peer-checked:border-[#2563EB] peer-checked:text-[#2563EB] peer-checked:bg-[#EBF0FF] group-hover:bg-gray-50 transition-all shadow-sm">
                  {opt}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-4">Meal Preference</h4>
          <select className="w-full md:w-1/2 bg-gray-50 border-2 border-gray-100 text-[#0A0F1E] font-bold rounded-xl px-4 py-4 focus:outline-none focus:border-[#2563EB] transition-colors appearance-none cursor-pointer">
            <option>Vegetarian</option>
            <option>Non-Vegetarian</option>
            <option>Jain Meal</option>
            <option>No Preference</option>
          </select>
        </div>

        <hr className="border-gray-100" />

        <div>
          <h4 className="font-black text-xs text-gray-400 uppercase tracking-widest mb-6">Email Notifications</h4>
          <div className="space-y-4">
            {[
              { label: 'Exclusive Deals & Offers', default: true },
              { label: 'Booking Updates & Receipts', default: true },
              { label: 'Check-in Reminders', default: true }
            ].map(toggle => (
              <label key={toggle.label} className="flex items-center justify-between cursor-pointer p-5 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
                <span className="font-bold text-[#0A0F1E]">{toggle.label}</span>
                <div className="relative">
                  <input type="checkbox" className="peer hidden" defaultChecked={toggle.default} />
                  <div className="w-12 h-7 bg-gray-200 rounded-full peer-checked:bg-[#00C48C] transition-colors shadow-inner"></div>
                  <div className="absolute left-1 top-1 bg-white w-5 h-5 rounded-full shadow peer-checked:translate-x-5 transition-transform"></div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const LoyaltyPointsTab = () => (
    <div>
      <h2 className="text-[28px] font-black text-[#0A0F1E] tracking-tight mb-8">AEROFLIX Rewards</h2>
      
      <div className="bg-[#0A0F1E] rounded-[32px] p-8 md:p-10 text-white mb-10 relative overflow-hidden shadow-2xl shadow-blue-900/20">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-amber-500 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-end gap-6">
          <div>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-2">Available Balance</p>
            <div className="text-[56px] font-black text-[#F59E0B] tracking-tight leading-none drop-shadow-lg">4,250 <span className="text-2xl text-amber-500/70">✦ pts</span></div>
          </div>
          <div className="bg-gradient-to-r from-gray-200 to-gray-400 text-gray-800 px-5 py-2.5 rounded-xl font-black text-sm uppercase tracking-widest shadow-md">
            Silver Tier
          </div>
        </div>
        
        <div className="relative z-10 mt-10">
          <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-400 mb-3">
            <span>Silver</span>
            <span className="text-amber-500">Gold (10,000 pts)</span>
          </div>
          <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden shadow-inner">
            <motion.div initial={{ width: 0 }} animate={{ width: '42.5%' }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full relative">
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/30 to-transparent"></div>
            </motion.div>
          </div>
          <p className="text-xs text-gray-400 mt-3 font-bold">Earn <span className="text-white">5,750 pts</span> to unlock complimentary lounge access.</p>
        </div>
      </div>
      
      <h4 className="font-black text-lg text-[#0A0F1E] mb-4">Points History</h4>
      <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4 text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {pointsHistoryMock.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-5 text-sm font-bold text-gray-500 whitespace-nowrap">{row.date}</td>
                <td className="px-6 py-5 text-sm font-black text-[#0A0F1E]">{row.desc}</td>
                <td className={`px-6 py-5 text-sm font-black text-right whitespace-nowrap ${row.type === 'earn' ? 'text-[#00C48C]' : 'text-[#DC2626]'}`}>{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  const SecurityTab = () => (
    <div className="space-y-12">
      <div>
        <h2 className="text-[28px] font-black text-[#0A0F1E] tracking-tight mb-8">Security & Login</h2>
        
        <h4 className="font-black text-[#0A0F1E] text-lg mb-6">Change Password</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 max-w-2xl">
          <input type="password" placeholder="Current Password" className="w-full bg-gray-50 border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#2563EB] transition-colors" />
          <div className="hidden md:block"></div>
          <input type="password" placeholder="New Password" className="w-full bg-gray-50 border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#2563EB] transition-colors" />
          <input type="password" placeholder="Confirm New Password" className="w-full bg-gray-50 border border-gray-200 text-[#0A0F1E] font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#2563EB] transition-colors" />
        </div>
        <button className="mt-8 bg-[#0A0F1E] hover:bg-gray-800 text-white font-black px-8 py-4 rounded-xl transition-all shadow-md uppercase tracking-widest text-xs">Update Password</button>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="font-black text-[#0A0F1E] text-lg mb-6">Active Sessions</h4>
        <div className="space-y-4 max-w-2xl">
          {activeSessionsMock.map((sess, i) => (
            <div key={i} className="flex justify-between items-center border border-gray-200 rounded-2xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div>
                <p className="font-black text-[#0A0F1E] flex items-center gap-3 text-[15px]">
                  {sess.device} 
                  {sess.current && <span className="bg-[#ECFDF5] text-[#00C48C] text-[10px] px-2.5 py-1 rounded-md uppercase tracking-widest border border-[#A7F3D0]">Current</span>}
                </p>
                <p className="text-gray-500 font-bold text-xs mt-1.5">{sess.location}</p>
              </div>
              {!sess.current && <button className="text-[#DC2626] hover:text-white font-bold text-xs uppercase tracking-widest bg-red-50 hover:bg-[#DC2626] px-5 py-2.5 rounded-xl transition-colors border border-red-100 hover:border-transparent">Sign Out</button>}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <button className="text-[#DC2626] border-2 border-red-100 hover:bg-red-50 font-black px-8 py-4 rounded-xl transition-colors text-xs uppercase tracking-widest w-full md:w-auto shadow-sm">
            Sign Out All Devices
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-32">
      
      {/* --- HEADER --- */}
      <div className="bg-[#0A0F1E] pt-28 pb-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563EB] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Account Settings</h1>
        </div>
      </div>

      {/* --- MAIN LAYOUT --- */}
      <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-20 flex flex-col md:flex-row gap-6 md:gap-8">
        
        {/* LEFT SIDEBAR */}
        <div className="md:w-[280px] shrink-0 flex flex-col gap-6">
          {/* Profile Card */}
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 text-center flex flex-col items-center">
            <div className="relative group w-20 h-20 mb-5 cursor-pointer shadow-xl rounded-full">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-[#0A0F1E] to-[#2563EB] text-white flex items-center justify-center text-[28px] font-black shadow-inner">
                RS
              </div>
              <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <span className="text-[10px] text-white font-bold uppercase tracking-widest text-center leading-tight">Edit<br/>Photo</span>
              </div>
            </div>
            <h3 className="font-black text-[#0A0F1E] text-xl mb-0.5">Rahul Sharma</h3>
            <p className="text-gray-500 font-bold text-sm mb-5">rahul@example.com</p>
            <div className="bg-[#f8fafc] text-gray-400 text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl font-black border border-gray-100 shadow-sm">
              Member Since Jan 2025
            </div>
          </div>

          {/* Nav Links */}
          <div className="bg-white rounded-[32px] py-6 shadow-sm border border-gray-100">
            <div className="flex flex-col gap-1.5 px-3">
              {TABS.map(tab => {
                const isActive = activeTab === tab
                return (
                  <button 
                    key={tab} 
                    onClick={() => setActiveTab(tab)}
                    className={`text-left px-5 py-4 font-black text-sm transition-all rounded-xl relative ${isActive ? 'text-[#2563EB] bg-[#EBF0FF]' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0A0F1E]'}`}
                  >
                    {isActive && <motion.div layoutId="navIndicator" className="absolute left-0 top-0 bottom-0 w-1 bg-[#2563EB] rounded-r-full" />}
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 bg-white rounded-[32px] p-6 md:p-12 shadow-sm border border-gray-100 min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'Personal Info' && <PersonalInfoTab />}
              {activeTab === 'Saved Travellers' && <SavedTravellersTab />}
              {activeTab === 'Preferences' && <PreferencesTab />}
              {activeTab === 'Loyalty Points' && <LoyaltyPointsTab />}
              {activeTab === 'Security' && <SecurityTab />}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>

    </div>
  )
}
