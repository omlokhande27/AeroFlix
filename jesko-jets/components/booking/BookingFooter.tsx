import Link from 'next/link'

const SOCIALS = ['Instagram', 'Twitter/X', 'Facebook', 'LinkedIn', 'YouTube']
const COMPANY = ['About Us', 'Careers', 'Press', 'Blog', 'Partner With Us']
const SUPPORT = ['Help Center', 'Track My Booking', 'Cancellation Policy', 'Flight Status', 'Contact Us']
const LEGAL = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Refund Policy']
const PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'RuPay', 'UPI', 'GPay']

export default function BookingFooter() {
  return (
    <footer style={{ background: '#06091A', padding: '48px 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
        {/* Brand */}
        <div>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: '#fff', letterSpacing: 1 }}>
              AERO<span style={{ color: '#00CFFF' }}>FLIX</span>
            </span>
          </Link>
          <p style={{ color: '#6B7280', fontSize: 14, marginTop: 8, marginBottom: 16 }}>Your sky, your way.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {SOCIALS.map(s => (
              <a key={s} href="#" style={{ color: '#fff', fontSize: 13, textDecoration: 'none', transition: 'color 0.25s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#00CFFF'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = '#fff'}
              >{s.charAt(0)}</a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Company</h4>
          {COMPANY.map(l => (
            <a key={l} href="#" style={{ display: 'block', color: '#6B7280', fontSize: 13, textDecoration: 'none', marginBottom: 8, transition: 'color 0.25s' }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = '#6B7280'}
            >{l}</a>
          ))}
        </div>

        {/* Support */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Support</h4>
          {SUPPORT.map(l => (
            <a key={l} href="#" style={{ display: 'block', color: '#6B7280', fontSize: 13, textDecoration: 'none', marginBottom: 8, transition: 'color 0.25s' }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = '#6B7280'}
            >{l}</a>
          ))}
        </div>

        {/* Legal */}
        <div>
          <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Legal</h4>
          {LEGAL.map(l => (
            <a key={l} href="#" style={{ display: 'block', color: '#6B7280', fontSize: 13, textDecoration: 'none', marginBottom: 8, transition: 'color 0.25s' }}
              onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
              onMouseLeave={e => (e.target as HTMLElement).style.color = '#6B7280'}
            >{l}</a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <p style={{ color: '#6B7280', fontSize: 13 }}>© 2026 AEROFLIX Pvt. Ltd. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 12 }}>
          {PAYMENTS.map(p => (
            <span key={p} style={{ fontSize: 11, color: '#9CA3AF', padding: '4px 8px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4 }}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
