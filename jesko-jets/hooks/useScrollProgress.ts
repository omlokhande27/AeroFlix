import { useState, useEffect, RefObject } from 'react'

/**
 * Returns scroll progress (0–1) through a sticky container.
 * The sticky element is the container that defines the scroll distance.
 */
export function useScrollProgress(containerRef: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const totalScrollDistance = rect.height - window.innerHeight
      // How far we've scrolled into the container
      const scrolled = -rect.top
      const p = Math.min(1, Math.max(0, scrolled / totalScrollDistance))
      setProgress(p)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial call
    return () => window.removeEventListener('scroll', handleScroll)
  }, [containerRef])

  return progress
}
