'use client'

import { useRef, useEffect } from 'react'
import { useImagePreloader } from '@/hooks/useImagePreloader'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { SEQUENCE_2_FRAME_COUNT, SEQUENCE_2_BASE_PATH } from '@/lib/constants'

export default function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progress = useScrollProgress(containerRef)
  const { images, ready } = useImagePreloader(
    SEQUENCE_2_BASE_PATH,
    SEQUENCE_2_FRAME_COUNT
  )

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

    const scale = Math.max(
      canvas.width / img.naturalWidth,
      canvas.height / img.naturalHeight
    )
    const x = (canvas.width - img.naturalWidth * scale) / 2
    const y = (canvas.height - img.naturalHeight * scale) / 2
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale)
  }, [progress, images, ready])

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

  // Fade in mid-morph text between progress 0.4–0.8
  const midTextOpacity =
    progress < 0.35 ? 0 :
    progress < 0.5 ? (progress - 0.35) / 0.15 :
    progress < 0.7 ? 1 :
    Math.max(0, 1 - (progress - 0.7) / 0.1)

  // Final caption opacity (0.75–0.95)
  const captionOpacity =
    progress < 0.75 ? 0 :
    progress < 0.9 ? (progress - 0.75) / 0.15 : 1

  return (
    <div ref={containerRef} id="fleet" className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />

        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               background: 'radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.5) 100%)'
             }} />

        {/* Section label — top left */}
        <div className="absolute top-24 left-8 md:left-16">
          <p className="font-body text-[10px] tracking-ultra text-gold uppercase">
            The Fleet
          </p>
        </div>

        {/* Mid-morph headline */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-end pb-40 px-8"
          style={{ opacity: midTextOpacity }}
        >
          <h2 className="font-display text-5xl md:text-7xl text-ivory text-center leading-tight">
            Engineering<br />
            <em className="italic text-silver">Without Compromise</em>
          </h2>
          <p className="font-body text-sm text-silver/70 text-center mt-6 max-w-md tracking-wide">
            Every curve calculated. Every system redundant.<br />
            Performance measured not in figures, but in the feeling of certainty.
          </p>
        </div>

        {/* Final wireframe caption */}
        <div
          className="absolute bottom-12 left-0 right-0 flex justify-center"
          style={{ opacity: captionOpacity }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gold/60" />
            <p className="font-body text-xs tracking-ultra text-gold uppercase">
              Blueprint Series — Ultra Long Range
            </p>
            <div className="w-12 h-px bg-gold/60" />
          </div>
        </div>
      </div>
    </div>
  )
}
