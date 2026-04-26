'use client'
import { useState } from 'react'

export default function AlertBanner() {
  const [visible, setVisible] = useState(true)
  const [dismissing, setDismissing] = useState(false)

  if (!visible) return null

  return (
    <div
      className={dismissing ? 'alert-dismiss' : ''}
      style={{
        width: '100%', height: 36, background: '#0A0F2E',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <p style={{
        color: '#fff', fontSize: 12, textAlign: 'center',
        margin: 0, padding: '0 40px',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        ✈️&nbsp; Some routes may be affected by airspace restrictions. &nbsp;
        <span style={{ color: '#00CFFF', cursor: 'pointer' }}>Check status →</span>
      </p>
      <button
        onClick={() => { setDismissing(true); setTimeout(() => setVisible(false), 300) }}
        style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          background: 'none', border: 'none', color: '#fff', fontSize: 16,
          cursor: 'pointer', lineHeight: 1, padding: 4,
        }}
        aria-label="Dismiss alert"
      >
        ×
      </button>
    </div>
  )
}
