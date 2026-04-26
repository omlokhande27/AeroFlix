import { useEffect, useState } from 'react'
import { lenisInstance } from '@/components/LenisProvider'
import type Lenis from '@studio-freight/lenis'

export function useLenis() {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    // Poll until instance is ready (runs after LenisProvider mounts)
    const id = setInterval(() => {
      if (lenisInstance) {
        setLenis(lenisInstance)
        clearInterval(id)
      }
    }, 50)
    return () => clearInterval(id)
  }, [])

  return lenis
}
