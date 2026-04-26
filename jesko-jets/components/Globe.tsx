'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Globe() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section
      ref={ref}
      id="routes"
      className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
    >
      {/* Globe video background */}
      <video
        src="/globe-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
        aria-hidden="true"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-void via-void/20 to-void/60" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-void/40 to-transparent" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-body text-[10px] tracking-ultra text-gold uppercase mb-8"
        >
          Global Reach
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-[9rem] text-ivory leading-none mb-8"
        >
          The World<br />
          <em className="italic text-pearl/80">Is Close</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-body text-sm text-silver/70 max-w-sm leading-relaxed tracking-wide mb-12"
        >
          Access to 3,000+ destinations across six continents. 
          Your departure, on your schedule, from your city.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex items-center gap-6"
        >
          <div className="text-center">
            <p className="font-display text-3xl text-ivory">3,000+</p>
            <p className="font-body text-[10px] tracking-ultra text-silver/50 uppercase mt-1">Destinations</p>
          </div>
          <div className="w-px h-10 bg-ash" />
          <div className="text-center">
            <p className="font-display text-3xl text-ivory">190+</p>
            <p className="font-body text-[10px] tracking-ultra text-silver/50 uppercase mt-1">Countries</p>
          </div>
          <div className="w-px h-10 bg-ash" />
          <div className="text-center">
            <p className="font-display text-3xl text-ivory">24/7</p>
            <p className="font-body text-[10px] tracking-ultra text-silver/50 uppercase mt-1">Operations</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
