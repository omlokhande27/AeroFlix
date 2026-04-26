'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'

export default function LoginPage() {
  const router = useRouter()
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, resetPassword, user, loading: authLoading } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  useEffect(() => {
    if (!authLoading && user) router.push('/book')
  }, [user, authLoading, router])

  if (authLoading) return (
    <div style={{ minHeight: 'calc(100vh - 128px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A0F2E' }}>
      <div style={{ color: '#6B7280', fontSize: 14 }}>Loading...</div>
    </div>
  )
  if (user) return null

  const handleEmailAuth = async () => {
    setError(''); setSuccess(''); setLoading(true)
    if (!email.trim()) { setError('Email is required'); setLoading(false); return }
    if (!password.trim() || password.length < 6) { setError('Password must be at least 6 characters'); setLoading(false); return }

    if (mode === 'login') {
      const { error } = await signInWithEmail(email.trim(), password)
      if (error) {
        // Provide friendlier error messages
        if (error.includes('Invalid login')) setError('Invalid email or password. Please try again.')
        else if (error.includes('Email not confirmed')) setError('Please verify your email first. Check your inbox.')
        else if (error.toLowerCase().includes('rate limit') || error.toLowerCase().includes('exceeded')) {
          setError('Too many attempts. Please wait a few minutes or disable "Confirm Email" in your Supabase Dashboard settings.')
        }
        else setError(error)
      } else {
        router.push('/book')
      }
    } else {
      if (!fullName.trim()) { setError('Full name is required'); setLoading(false); return }
      const { error } = await signUpWithEmail(email.trim(), password, fullName.trim())
      if (error) {
        if (error.includes('already registered')) setError('This email is already registered. Try logging in instead.')
        else setError(error)
      } else {
        setSuccess('Account created! Check your email for a confirmation link, then come back and log in.')
        setMode('login')
        setPassword('')
      }
    }
    setLoading(false)
  }

  const handleForgot = async () => {
    setError(''); setSuccess(''); setLoading(true)
    if (!email.trim()) { setError('Enter your email address'); setLoading(false); return }
    const { error } = await resetPassword(email.trim())
    if (error) setError(error)
    else setSuccess('Password reset link sent! Check your inbox.')
    setLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (mode === 'forgot') handleForgot()
      else handleEmailAuth()
    }
  }

  const switchMode = (to: 'login' | 'signup' | 'forgot') => {
    setMode(to); setError(''); setSuccess(''); setPassword('')
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 128px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px 20px',
      background: 'radial-gradient(ellipse at top, #0D1B3E 0%, #0A0F2E 60%, #060920 100%)',
    }}>
      <div style={{
        maxWidth: 420, width: '100%',
        background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24,
        padding: '40px 32px', boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 6 }}>
            AERO<span style={{ color: '#00B4D8' }}>FLIX</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#fff', margin: '0 0 4px' }}>
            {mode === 'forgot' ? 'Reset Password' : mode === 'signup' ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p style={{ color: '#6B7280', fontSize: 13 }}>
            {mode === 'forgot' ? 'We\'ll send you a reset link' : mode === 'signup' ? 'Join AEROFLIX today' : 'Sign in to manage your bookings'}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div style={{ background: 'rgba(255,76,76,0.1)', border: '1px solid rgba(255,76,76,0.3)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, color: '#FF6B6B', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>⚠️</span> {error}
          </div>
        )}
        {success && (
          <div style={{ background: 'rgba(0,196,140,0.1)', border: '1px solid rgba(0,196,140,0.3)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, color: '#00C48C', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>✅</span> {success}
          </div>
        )}

        {(mode === 'login' || mode === 'signup') && (
          <>
            {/* Google OAuth */}
            <button onClick={signInWithGoogle} style={{
              width: '100%', padding: 13, borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: 14,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 10, marginBottom: 20,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
              <span style={{ color: '#4B5563', fontSize: 12 }}>or use email</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
            </div>

            {/* Name field (signup only) */}
            {mode === 'signup' && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 6, display: 'block' }}>Full Name</label>
                <input value={fullName} onChange={e => setFullName(e.target.value)} onKeyDown={handleKeyDown}
                  placeholder="John Doe"
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)',
                    color: '#fff', fontSize: 14, outline: 'none', transition: 'border 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#00B4D8'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                />
              </div>
            )}

            {/* Email */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 6, display: 'block' }}>Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown}
                type="email" placeholder="you@email.com"
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)',
                  color: '#fff', fontSize: 14, outline: 'none', transition: 'border 0.2s',
                }}
                onFocus={e => e.target.style.borderColor = '#00B4D8'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 6, display: 'block' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input value={password} onChange={e => setPassword(e.target.value)} onKeyDown={handleKeyDown}
                  type={showPw ? 'text' : 'password'} placeholder="Min 6 characters"
                  style={{
                    width: '100%', padding: '12px 42px 12px 14px', borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)',
                    color: '#fff', fontSize: 14, outline: 'none', transition: 'border 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#00B4D8'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                />
                <button onClick={() => setShowPw(!showPw)} type="button" style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', color: '#6B7280', cursor: 'pointer', fontSize: 16,
                }}>{showPw ? '🙈' : '👁️'}</button>
              </div>
            </div>

            {/* Forgot password link */}
            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginBottom: 18 }}>
                <button onClick={() => switchMode('forgot')} style={{
                  background: 'none', border: 'none', color: '#00B4D8', fontSize: 12,
                  cursor: 'pointer', textDecoration: 'none',
                }}>Forgot password?</button>
              </div>
            )}

            {/* Submit */}
            <button onClick={handleEmailAuth} disabled={loading} style={{
              width: '100%', padding: 14, borderRadius: 12, border: 'none',
              background: loading ? '#4B5563' : 'linear-gradient(135deg, #0057FF, #00B4D8)',
              color: '#fff', fontSize: 15, fontWeight: 600, cursor: loading ? 'default' : 'pointer',
              transition: 'all 0.3s', marginTop: mode === 'signup' ? 10 : 0,
            }}
              onMouseEnter={e => { if (!loading) e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,87,255,0.4)' }}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
            >
              {loading ? '⏳ Please wait...' : mode === 'signup' ? 'Create Account' : 'Sign In'}
            </button>

            {/* Toggle login/signup */}
            <p style={{ color: '#6B7280', fontSize: 13, textAlign: 'center', marginTop: 22 }}>
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')} style={{
                background: 'none', border: 'none', color: '#00B4D8', cursor: 'pointer',
                fontSize: 13, fontWeight: 600,
              }}>
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </>
        )}

        {/* Forgot password mode */}
        {mode === 'forgot' && (
          <>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 6, display: 'block' }}>Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown}
                type="email" placeholder="you@email.com"
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)',
                  color: '#fff', fontSize: 14, outline: 'none',
                }}
              />
            </div>
            <button onClick={handleForgot} disabled={loading} style={{
              width: '100%', padding: 14, borderRadius: 12, border: 'none',
              background: loading ? '#4B5563' : 'linear-gradient(135deg, #0057FF, #00B4D8)',
              color: '#fff', fontSize: 15, fontWeight: 600, cursor: loading ? 'default' : 'pointer',
            }}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            <button onClick={() => switchMode('login')} style={{
              width: '100%', marginTop: 14, background: 'none', border: 'none',
              color: '#6B7280', fontSize: 13, cursor: 'pointer',
            }}>← Back to sign in</button>
          </>
        )}
      </div>
    </div>
  )
}
