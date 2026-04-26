'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { supabase } from '@/lib/supabase'

export default function ProfilePage() {
  const { user, profile, signOut, refreshProfile, loading: authLoading } = useAuth()
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (!authLoading && !user) router.push('/book/login') }, [user, authLoading, router])
  useEffect(() => { if (profile) { setName(profile.full_name || ''); setPhone(profile.phone || '') } }, [profile])

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    await supabase.from('profiles').update({ full_name: name, phone }).eq('id', user.id)
    await refreshProfile()
    setSaving(false)
    setEditing(false)
  }

  if (authLoading || !user) return <div style={{ padding: 64, textAlign: 'center', color: '#6B7280' }}>Loading...</div>

  const initials = profile?.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'

  return (
    <div style={{ padding: '32px 24px', maxWidth: 600, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1A1A2E', marginBottom: 32 }}>My Profile</h1>

      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        {profile?.avatar_url ? (
          <img src={profile.avatar_url} alt="" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', margin: '0 auto' }} />
        ) : (
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #0057FF, #00B4D8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: '#fff', margin: '0 auto' }}>{initials}</div>
        )}
        <p style={{ fontSize: 18, fontWeight: 600, marginTop: 12, color: '#1A1A2E' }}>{profile?.full_name || 'User'}</p>
        <p style={{ fontSize: 14, color: '#6B7280' }}>{profile?.email}</p>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', padding: 24 }}>
        {editing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Full Name</label><input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
            <div><label style={{ fontSize: 12, color: '#6B7280' }}>Phone</label><input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontSize: 14, marginTop: 4, outline: 'none' }} /></div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={handleSave} disabled={saving} style={{ flex: 1, padding: 12, borderRadius: 10, border: 'none', background: '#0057FF', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', opacity: saving ? 0.7 : 1 }}>{saving ? 'Saving...' : 'Save'}</button>
              <button onClick={() => setEditing(false)} style={{ flex: 1, padding: 12, borderRadius: 10, border: '1px solid #E5E7EB', background: '#fff', color: '#6B7280', fontSize: 14, cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span style={{ color: '#6B7280', fontSize: 14 }}>Name</span><span style={{ fontWeight: 600 }}>{profile?.full_name || '—'}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span style={{ color: '#6B7280', fontSize: 14 }}>Email</span><span style={{ fontWeight: 600 }}>{profile?.email || '—'}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}><span style={{ color: '#6B7280', fontSize: 14 }}>Phone</span><span style={{ fontWeight: 600 }}>{profile?.phone || '—'}</span></div>
            <button onClick={() => setEditing(true)} style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: '#0057FF', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Edit Profile</button>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <button onClick={() => router.push('/book/my-bookings')} style={{ flex: 1, padding: 12, borderRadius: 10, border: '1px solid #E5E7EB', background: '#fff', fontSize: 14, cursor: 'pointer', color: '#1A1A2E' }}>🎫 My Bookings</button>
        <button onClick={() => { signOut(); router.push('/book') }} style={{ flex: 1, padding: 12, borderRadius: 10, border: '1px solid #FF4C4C', background: 'transparent', color: '#FF4C4C', fontSize: 14, cursor: 'pointer' }}>🚪 Logout</button>
      </div>
    </div>
  )
}
