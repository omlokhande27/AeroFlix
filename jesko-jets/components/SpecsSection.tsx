'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SPECS = [
  { label: 'Range',          value: '7,500 nm',    sub: 'Non-stop transoceanic' },
  { label: 'Passengers',     value: '14–18',        sub: 'Bespoke cabin configuration' },
  { label: 'Cruising Alt.',  value: '51,000 ft',   sub: 'Above weather systems' },
  { label: 'Speed',          value: 'Mach 0.90',   sub: 'High-speed cruise' },
  { label: 'Cabin Width',    value: '8.2 ft',      sub: 'Wide-body comfort' },
  { label: 'Baggage',        value: '195 cu ft',   sub: 'Generous hold capacity' },
]

export default function SpecsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section ref={ref} className="py-32 px-8 md:px-24 bg-void">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-[10px] tracking-ultra text-gold uppercase mb-4"
          >
            Technical Specifications
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-5xl md:text-6xl text-ivory leading-tight"
          >
            Precision<br />
            <em className="italic text-silver">Defined</em>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-body text-sm text-silver/70 max-w-xs leading-relaxed"
        >
          Performance figures for our flagship ultra-long-range configuration. 
          Speak with our team to discuss custom fleet solutions.
        </motion.p>
      </div>

      {/* Specs grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-ash">
        {SPECS.map((spec, i) => (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
            className="bg-void p-8 md:p-10 group hover:bg-obsidian transition-colors duration-300"
          >
            <p className="font-body text-[10px] tracking-ultra text-silver/60 uppercase mb-3">
              {spec.label}
            </p>
            <p className="font-display text-4xl md:text-5xl text-ivory mb-2 group-hover:text-gold
                          transition-colors duration-300">
              {spec.value}
            </p>
            <p className="font-body text-xs text-silver/50 tracking-wide">
              {spec.sub}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
