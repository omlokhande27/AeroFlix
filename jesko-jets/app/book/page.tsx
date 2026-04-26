'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AlertBanner from '@/components/booking/AlertBanner'
import HeroSearch from '@/components/booking/HeroSearch'

export default function BookHomePage() {
  const router = useRouter()
  
  const [recentSearches, setRecentSearches] = useState([
    { id: 1, text: 'DEL → BOM' },
    { id: 2, text: 'BOM → DXB' },
    { id: 3, text: 'BLR → SIN' }
  ])

  const handleClearSearch = (id: number) => {
    setRecentSearches(recentSearches.filter(s => s.id !== id))
  }

  const trendingDeals = [
    { id: 1, route: 'Delhi → Mumbai', airline: 'Vistara', price: '₹3,499', discount: '15% OFF', image: 'https://images.unsplash.com/photo-1522206090980-9288db3d8f8e?w=800&q=80' },
    { id: 2, route: 'Mumbai → Dubai', airline: 'Emirates', price: '₹14,999', discount: '20% OFF', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80' },
    { id: 3, route: 'Bangalore → Singapore', airline: 'Singapore Airlines', price: '₹18,500', discount: '25% OFF', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80' },
    { id: 4, route: 'Delhi → London', airline: 'British Airways', price: '₹45,000', discount: '10% OFF', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80' },
  ]

  const airlines = ['IndiGo', 'Air India', 'Vistara', 'SpiceJet', 'Emirates', 'Qatar Airways', 'Singapore Airlines', 'British Airways', 'Lufthansa', 'GoAir']

  return (
    <main className="min-h-screen bg-gray-50 pb-24">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-scroll {
          display: flex;
          width: 200%;
          animation: marquee 30s linear infinite;
        }
      `}</style>

      {/* 1. Alert Banner */}
      <AlertBanner />

      {/* 2. Compact Hero Search */}
      <HeroSearch onSearch={() => router.push('/book/search')} compact={true} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* 3. Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 text-gray-700 font-semibold mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              Recent Searches
            </div>
            <div className="flex flex-wrap gap-3">
              {recentSearches.map(search => (
                <div key={search.id} className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full text-sm font-medium text-gray-800">
                  {search.text}
                  <button onClick={() => handleClearSearch(search.id)} className="text-gray-400 hover:text-red-500 transition-colors ml-1 focus:outline-none">
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Trending This Week grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-[#0A0F1E] mb-6">Trending This Week 🔥</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDeals.map(deal => (
              <motion.div 
                key={deal.id}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 flex flex-col cursor-pointer"
                onClick={() => router.push('/book/search')}
              >
                <div className="h-40 relative">
                  <img src={deal.image} alt={deal.route} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    {deal.discount}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="text-sm text-gray-500 font-medium mb-1">{deal.airline}</div>
                  <div className="font-bold text-[#0A0F1E] text-lg mb-2">{deal.route}</div>
                  <div className="text-2xl font-black text-[#2563EB] mb-4">{deal.price}</div>
                  <Link href="/book/search" className="mt-auto block text-center w-full bg-[#0A0F1E] hover:bg-[#2563EB] text-white font-semibold py-3 rounded-xl transition-colors">
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Airline Partners Strip */}
      <div className="w-full bg-white border-y border-gray-200 py-10 overflow-hidden mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h3 className="text-center text-gray-500 font-semibold text-sm uppercase tracking-wider">Trusted by Premium Airlines</h3>
        </div>
        <div className="relative overflow-hidden whitespace-nowrap">
          <div className="animate-marquee-scroll items-center">
            {airlines.concat(airlines).map((airline, idx) => (
              <div key={idx} className="flex-1 text-center">
                <span className="text-2xl font-bold text-gray-300 uppercase tracking-widest px-8">
                  {airline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
