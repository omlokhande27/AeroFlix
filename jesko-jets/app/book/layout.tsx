'use client'
import { AuthProvider } from '@/lib/AuthContext'
import BookingNav from '@/components/booking/BookingNav'
import BookingFoot from '@/components/booking/BookingFoot'

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="book-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <BookingNav />
        <main style={{ flex: 1 }}>{children}</main>
        <BookingFoot />
      </div>
    </AuthProvider>
  )
}
