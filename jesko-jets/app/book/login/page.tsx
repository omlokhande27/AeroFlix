'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()
  
  const [activeTab, setActiveTab] = useState<'Login' | 'Sign Up'>('Login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorToast, setErrorToast] = useState('')
  const [successToast, setSuccessToast] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Login specifics
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false)

  // Sign up specifics
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [signUpSuccess, setSignUpSuccess] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const EyeIcon = ({ show }: { show: boolean }) => show ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
  )

  const getPasswordStrength = (pass: string) => {
    if (pass.length === 0) return { label: '', color: 'bg-white/20', width: '0%', textColor: 'text-white/20' }
    if (pass.length < 8) return { label: 'Weak', color: 'bg-[#DC2626]', width: '33%', textColor: 'text-[#DC2626]' }
    const hasNumber = /\d/.test(pass)
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(pass)
    if (hasNumber && hasSymbol) return { label: 'Strong', color: 'bg-[#00C48C]', width: '100%', textColor: 'text-[#00C48C]' }
    if (hasNumber || hasSymbol) return { label: 'Fair', color: 'bg-[#F59E0B]', width: '66%', textColor: 'text-[#F59E0B]' }
    return { label: 'Weak', color: 'bg-[#DC2626]', width: '33%', textColor: 'text-[#DC2626]' }
  }
  const strength = getPasswordStrength(password)

  const triggerError = (msg: string) => {
    setErrorToast(msg)
    setTimeout(() => setErrorToast(''), 4000)
  }

  const triggerSuccess = (msg: string) => {
    setSuccessToast(msg)
    setTimeout(() => setSuccessToast(''), 4000)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorToast('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setIsLoading(false)
    if (error) {
      triggerError(error.message || 'Invalid email or password')
    } else {
      router.push('/book/my-bookings')
    }
  }

  const handleResetPassword = async () => {
    if (!email) return triggerError('Please enter your email first')
    setIsLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    setIsLoading(false)
    if (error) {
      triggerError(error.message)
    } else {
      setForgotPasswordMode(false)
      triggerSuccess("Password reset link sent to your email!")
    }
  }

  const handleOAuth = async (provider: 'google' | 'apple') => {
    const { error } = await supabase.auth.signInWithOAuth({ provider })
    if (error) triggerError(error.message)
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) return triggerError('Please agree to the Terms of Service')
    if (password !== confirmPassword) return triggerError('Passwords do not match')
    if (password.length < 8) return triggerError('Password must be at least 8 characters')
    
    setIsLoading(true)
    setErrorToast('')
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    setIsLoading(false)
    if (error) {
      triggerError(error.message)
    } else {
      setSignUpSuccess(true)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/60 via-[#0A0F1E] to-[#0A0F1E] relative overflow-hidden">
      
      {/* --- Ambient Background --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#2563EB] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#38BDF8] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        
        {/* LOGO */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-12 h-12 bg-[#38BDF8] rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 mb-4 transform rotate-12">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0A0F1E" strokeWidth="3" className="-rotate-12"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
          <h1 className="text-4xl font-black text-white tracking-widest uppercase drop-shadow-lg">
            AERO<span className="text-[#38BDF8]">FLIX</span>
          </h1>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[32px] p-8 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-50"></div>
          
          {/* TAB SWITCHER */}
          {!signUpSuccess && (
            <div className="flex border-b border-white/10 mb-8 relative">
              {['Login', 'Sign Up'].map((tab) => (
                <button 
                  key={tab}
                  type="button"
                  onClick={() => { setActiveTab(tab as any); setErrorToast(''); setForgotPasswordMode(false); }}
                  className={`flex-1 py-4 font-black text-xs uppercase tracking-widest transition-colors z-10 ${activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/80'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="authTabIndicator" className="absolute bottom-[-1px] left-0 w-1/2 h-[3px] bg-[#38BDF8] rounded-t-full shadow-[0_0_10px_rgba(56,189,248,0.5)]" style={{ x: tab === 'Login' ? '0%' : '100%' }} />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* FORMS */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (signUpSuccess ? '-success' : '') + (forgotPasswordMode ? '-forgot' : '')}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {signUpSuccess ? (
                /* SUCCESS STATE */
                <div className="text-center py-6">
                  <div className="w-20 h-20 bg-[#00C48C]/10 border border-[#00C48C]/30 text-[#00C48C] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <h3 className="text-[28px] font-black text-white mb-2 tracking-tight">Check your email</h3>
                  <p className="text-white/70 font-bold mb-8 leading-relaxed">We've sent a secure verification link to <strong className="text-white">{email}</strong>. Please verify to continue.</p>
                  <button onClick={() => { setSignUpSuccess(false); setActiveTab('Login'); }} className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black py-4 rounded-xl transition-all shadow-sm uppercase tracking-widest text-xs">
                    Return to Login
                  </button>
                </div>
              ) : activeTab === 'Login' ? (
                /* LOGIN FORM */
                <form onSubmit={handleLogin} className="space-y-5">
                  {forgotPasswordMode ? (
                    <div className="space-y-5 py-2">
                      <p className="text-white/80 font-bold text-sm text-center leading-relaxed mb-6">Enter your email address and we'll send you a secure link to reset your password.</p>
                      <div>
                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors shadow-inner" />
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button type="button" onClick={() => setForgotPasswordMode(false)} className="flex-1 py-4 border border-white/20 text-white rounded-xl font-bold transition-all hover:bg-white/5 uppercase tracking-widest text-xs">Cancel</button>
                        <button type="button" onClick={handleResetPassword} disabled={isLoading} className="flex-[2] bg-[#38BDF8] hover:bg-cyan-400 text-[#0A0F1E] font-black rounded-xl transition-all disabled:opacity-50 uppercase tracking-widest text-xs shadow-lg flex justify-center items-center">
                          {isLoading ? <span className="animate-spin inline-block w-4 h-4 border-2 border-[#0A0F1E] border-t-transparent rounded-full"></span> : 'Send Reset Link'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors shadow-inner" />
                      </div>
                      <div className="relative">
                        <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors pr-12 shadow-inner" />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#38BDF8] transition-colors focus:outline-none">
                          <EyeIcon show={showPassword} />
                        </button>
                      </div>
                      
                      <div className="flex justify-end pt-1">
                        <button type="button" onClick={() => setForgotPasswordMode(true)} className="text-[#38BDF8] hover:text-white font-bold text-xs transition-colors hover:underline">Forgot Password?</button>
                      </div>

                      <button type="submit" disabled={isLoading} className="w-full bg-[#38BDF8] hover:bg-cyan-400 text-[#0A0F1E] font-black py-4 rounded-xl transition-all uppercase tracking-widest text-sm shadow-lg shadow-cyan-500/20 disabled:opacity-50 flex items-center justify-center gap-3 mt-2">
                        {isLoading ? <span className="animate-spin inline-block w-5 h-5 border-2 border-[#0A0F1E] border-t-transparent rounded-full"></span> : 'Login Securely'}
                      </button>

                      <div className="py-4 flex items-center text-white/30 before:flex-1 before:border-t before:border-white/10 before:mr-4 after:flex-1 after:border-t after:border-white/10 after:ml-4">
                        <span className="text-[10px] uppercase tracking-widest font-black">Or continue with</span>
                      </div>

                      <div className="flex gap-4">
                        <button type="button" onClick={() => handleOAuth('google')} className="flex-1 bg-white hover:bg-gray-100 text-[#0A0F1E] font-black py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-3">
                          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                          Google
                        </button>
                        <button type="button" onClick={() => handleOAuth('apple')} className="flex-1 bg-[#0A0F1E] hover:bg-black text-white border border-white/20 hover:border-white/40 font-black py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-3">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.8 3.58-.78 2 .02 3.16.89 3.92 2.04-3.32 1.83-2.67 6.17.51 7.42-.71 1.74-1.74 3.34-3.09 4.49zm-3.48-14.7c.65-1.6 2.08-2.67 3.38-2.73-.24 1.77-1.3 3.33-2.79 4.14-.65-1.57-2.07-2.67-3.37-2.74.24-1.78 1.3-3.34 2.78-4.15z"/></svg>
                          Apple
                        </button>
                      </div>
                    </>
                  )}
                </form>
              ) : (
                /* SIGN UP FORM */
                <form onSubmit={handleSignUp} className="space-y-4">
                  <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Full Name" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors shadow-inner" />
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors shadow-inner" />
                  <input type="tel" required value={mobile} onChange={e => setMobile(e.target.value)} placeholder="Mobile Number" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors shadow-inner" />
                  
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors pr-12 shadow-inner" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#38BDF8] transition-colors focus:outline-none">
                      <EyeIcon show={showPassword} />
                    </button>
                  </div>
                  
                  {/* Strength Meter */}
                  {password.length > 0 && (
                    <div className="px-1 pt-1 pb-2">
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-1.5 shadow-inner">
                        <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: strength.width }}></div>
                      </div>
                      <p className={`text-[10px] font-black uppercase tracking-widest text-right ${strength.textColor}`}>{strength.label}</p>
                    </div>
                  )}

                  <div className="relative">
                    <input type={showConfirmPassword ? "text" : "password"} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm Password" className="w-full bg-black/20 border border-white/10 text-white placeholder-white/30 font-bold rounded-xl px-5 py-4 focus:outline-none focus:border-[#38BDF8] focus:bg-black/40 transition-colors pr-12 shadow-inner" />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#38BDF8] transition-colors focus:outline-none">
                      <EyeIcon show={showConfirmPassword} />
                    </button>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer py-3 group">
                    <div className="relative mt-0.5">
                      <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="peer hidden" />
                      <div className="w-5 h-5 border-2 border-white/30 bg-black/20 rounded flex items-center justify-center peer-checked:bg-[#38BDF8] peer-checked:border-[#38BDF8] transition-colors">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0A0F1E" strokeWidth="4" className="opacity-0 peer-checked:opacity-100 transition-opacity"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                    </div>
                    <span className="text-xs text-white/60 font-bold group-hover:text-white/80 transition-colors leading-relaxed">I agree to the <span className="text-[#38BDF8] hover:underline cursor-pointer">Terms of Service</span> and <span className="text-[#38BDF8] hover:underline cursor-pointer">Privacy Policy</span>.</span>
                  </label>

                  <button type="submit" disabled={isLoading || !agreed} className="w-full bg-[#38BDF8] hover:bg-cyan-400 text-[#0A0F1E] font-black py-4 rounded-xl transition-all uppercase tracking-widest text-sm shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-4">
                    {isLoading ? <span className="animate-spin inline-block w-5 h-5 border-2 border-[#0A0F1E] border-t-transparent rounded-full"></span> : 'Create Account'}
                  </button>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* --- ERROR TOAST --- */}
      <AnimatePresence>
        {errorToast && (
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.9 }} className="fixed top-8 right-4 md:right-8 bg-[#DC2626] border border-red-500 text-white px-5 py-4 rounded-2xl shadow-2xl shadow-red-900/50 font-black text-sm tracking-wide z-50 flex items-center gap-3 max-w-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
            {errorToast}
          </motion.div>
        )}
        {successToast && (
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.9 }} className="fixed top-8 right-4 md:right-8 bg-[#00C48C] border border-[#00C48C] text-white px-5 py-4 rounded-2xl shadow-2xl shadow-green-900/50 font-black text-sm tracking-wide z-50 flex items-center gap-3 max-w-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
            {successToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
