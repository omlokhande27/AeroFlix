'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useImagePreloader } from '@/hooks/useImagePreloader'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { SEQUENCE_1_FRAME_COUNT, SEQUENCE_1_BASE_PATH } from '@/lib/constants'

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progress = useScrollProgress(containerRef)
  const { images, ready, progress: loadProgress } = useImagePreloader(
    SEQUENCE_1_BASE_PATH,
    SEQUENCE_1_FRAME_COUNT
  )

  // Draw current frame based on scroll progress
  useEffect(() => {
    if (!ready || !canvasRef.current || images.length === 0) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frameIndex = Math.min(
      Math.floor(progress * (images.length - 1)),
      images.length - 1
    )
    const img = images[frameIndex]
    if (!img) return

    // Canvas smoothing
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    // Maintain aspect ratio (cover)
    const scale = Math.max(
      canvas.width / img.naturalWidth,
      canvas.height / img.naturalHeight
    )
    const x = (canvas.width - img.naturalWidth * scale) / 2
    const y = (canvas.height - img.naturalHeight * scale) / 2
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale)
  }, [progress, images, ready])

  // Canvas resize handler
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Text opacity calculations
  // Tagline: visible 0–0.15, fades out 0.15–0.25
  const taglineOpacity = progress < 0.15 ? 1 : Math.max(0, 1 - (progress - 0.15) / 0.1)
  // Headline: fades in 0.05–0.2, fades out 0.35–0.45
  const headlineOpacity =
    progress < 0.05 ? 0 :
    progress < 0.2 ? (progress - 0.05) / 0.15 :
    progress < 0.35 ? 1 :
    Math.max(0, 1 - (progress - 0.35) / 0.1)
  // Sub-copy: fades in 0.25–0.4, fades out 0.55–0.65
  const subOpacity =
    progress < 0.25 ? 0 :
    progress < 0.4 ? (progress - 0.25) / 0.15 :
    progress < 0.55 ? 1 :
    Math.max(0, 1 - (progress - 0.55) / 0.1)
  // Scroll indicator: visible only at start
  const scrollIndicatorOpacity = Math.max(0, 1 - progress * 8)

  return (
    // Outer sticky container — defines total scroll distance (400vh)
    <div ref={containerRef} className="relative h-[400vh]">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />

        {/* Dark vignette overlay — always present, subtle */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-transparent to-void/60 pointer-events-none" />

        {/* Loading state */}
        {!ready && (
          <div className="absolute inset-0 bg-void flex flex-col items-center justify-center gap-4">
            <div className="w-48 h-px bg-ash overflow-hidden">
              <div
                className="h-full bg-gold transition-all duration-200"
                style={{ width: `${loadProgress * 100}%` }}
              />
            </div>
            <p className="font-body text-xs tracking-ultra text-silver uppercase">
              Preparing your journey
            </p>
          </div>
        )}

        {/* Hero text overlays */}
        {ready && (
          <>
            {/* Brand tagline — top center */}
            <div
              className="absolute top-24 left-0 right-0 flex justify-center"
              style={{ opacity: taglineOpacity }}
            >
              <p className="font-body text-[10px] tracking-ultra text-gold uppercase">
                Private Aviation · Est. MMXXIII
              </p>
            </div>

            {/* Main headline — center */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6"
              style={{ opacity: headlineOpacity }}
            >
              <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] text-ivory
                             leading-none tracking-tight text-center max-w-5xl">
                Above<br />
                <em className="italic text-pearl">Every</em><br />
                Horizon
              </h1>
            </div>

            {/* Sub copy — lower third */}
            <div
              className="absolute bottom-32 left-0 right-0 flex flex-col items-center gap-3"
              style={{ opacity: subOpacity }}
            >
              <p className="font-body text-sm tracking-wide text-silver/90 text-center max-w-sm">
                The world&apos;s most discerning travelers.<br />
                The world&apos;s most exceptional aircraft.
              </p>
              <div className="w-px h-8 bg-gold/40" />
            </div>

            {/* Scroll indicator */}
            <div
              className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2"
              style={{ opacity: scrollIndicatorOpacity }}
            >
              <p className="font-body text-[10px] tracking-ultra text-silver/60 uppercase">
                Scroll to ascend
              </p>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-px h-6 bg-silver/40"
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
