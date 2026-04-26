'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EXPERIENCES = [
  {
    number: '01',
    title: 'The Cabin',
    body: 'Hand-stitched Italian leather. Burl walnut accents. A space as singular as those who inhabit it. Our interior architects consult with each client to create an airborne residence, not merely a seat.',
  },
  {
    number: '02',
    title: 'The Culinary Program',
    body: 'Michelin-pedigree menus curated pre-flight. Your preferred sommelier can board at select hubs. Dining above the Atlantic should never feel like compromise.',
  },
  {
    number: '03',
    title: 'Connectivity Suite',
    body: 'Starlink-enhanced broadband. On-board cellular. Your office, your cinema, your private lounge—all at cruising altitude. The world remains within reach, or entirely out of sight.',
  },
  {
    number: '04',
    title: 'Ground Concierge',
    body: 'Seamless terminal access at 3,000+ FBOs worldwide. Our ground team coordinates every detail: customs, transfers, preferences. The journey begins before wheels-up.',
  },
]

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section ref={ref} id="experience" className="py-40 px-8 md:px-24 bg-obsidian">
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="font-body text-[10px] tracking-ultra text-gold uppercase mb-4"
      >
        The Experience
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-display text-5xl md:text-6xl text-ivory leading-tight mb-20 max-w-2xl"
      >
        Every detail,<br />
        <em className="italic text-silver">considered</em>
      </motion.h2>

      <div className="space-y-0 divide-y divide-ash/50">
        {EXPERIENCES.map((exp, i) => (
          <motion.div
            key={exp.number}
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 + i * 0.12, duration: 0.7 }}
            className="grid grid-cols-12 gap-4 md:gap-8 py-10 group cursor-default"
          >
            <div className="col-span-2 md:col-span-1">
              <span className="font-body text-xs text-gold/50 group-hover:text-gold
                               transition-colors duration-300">
                {exp.number}
              </span>
            </div>
            <div className="col-span-10 md:col-span-4">
              <h3 className="font-display text-2xl md:text-3xl text-ivory group-hover:text-pearl
                             transition-colors duration-300">
                {exp.title}
              </h3>
            </div>
            <div className="col-span-12 md:col-span-7 md:pl-8">
              <p className="font-body text-sm text-silver/70 leading-relaxed tracking-wide
                            group-hover:text-silver/90 transition-colors duration-300">
                {exp.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
