'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const WORDS = [
  'Every', 'flight', 'is', 'a', 'statement.', 'Every', 'departure,', 'a',
  'declaration', 'of', 'intent.', 'We', 'exist', 'for', 'those', 'who',
  'understand', 'that', 'time', 'is', 'the', 'only', 'true', 'luxury—',
  'and', 'that', 'how', 'you', 'move', 'through', 'the', 'world', 'defines',
  'who', 'you', 'are.'
]

export default function ManifestoSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section ref={ref} className="py-40 px-8 md:px-24 bg-obsidian relative overflow-hidden">
      {/* Decorative rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-24 h-px bg-gold mb-16 origin-left"
      />

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="font-body text-[10px] tracking-ultra text-gold uppercase mb-12"
      >
        Our Philosophy
      </motion.p>

      {/* Animated word-by-word manifesto */}
      <p className="font-display text-3xl md:text-5xl lg:text-6xl text-ivory leading-tight
                    max-w-4xl" aria-label={WORDS.join(' ')}>
        {WORDS.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block mr-[0.25em]"
            initial={{ opacity: 0.1, y: 8 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: 0.6 + i * 0.04,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        ))}
      </p>

      {/* Attribution */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="font-display italic text-lg text-gold/70 mt-16"
      >
        — The AEROFLIX Charter
      </motion.p>
    </section>
  )
}
