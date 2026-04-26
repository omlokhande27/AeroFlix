import Link from 'next/link'

const COLS = [
  { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Partner With Us'] },
  { title: 'Support', links: ['Help Center', 'Track Booking', 'Cancellation Policy', 'Flight Status', 'Contact Us'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy'] },
]

export default function BookingFoot() {
  return (
    <footer style={{ background: '#06091A', padding: '48px 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 36, marginBottom: 36 }}>
        <div>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>AERO<span style={{ color: '#00B4D8' }}>FLIX</span></span>
          </Link>
          <p style={{ color: '#6B7280', fontSize: 14, marginTop: 8 }}>Your sky, your way.</p>
          <p style={{ color: '#6B7280', fontSize: 12, marginTop: 4 }}>Flights only. Best fares. Zero hidden fees.</p>
        </div>
        {COLS.map(col => (
          <div key={col.title}>
            <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>{col.title}</h4>
            {col.links.map(l => (
              <a key={l} href="#" style={{ display: 'block', color: '#6B7280', fontSize: 13, textDecoration: 'none', marginBottom: 8, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = '#6B7280'}
              >{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ color: '#6B7280', fontSize: 12 }}>© 2026 AEROFLIX Pvt. Ltd. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Visa', 'Mastercard', 'Amex', 'RuPay', 'UPI', 'GPay'].map(p => (
            <span key={p} style={{ fontSize: 10, color: '#9CA3AF', padding: '3px 8px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4 }}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
