'use client'

import { useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, useInView } from 'framer-motion'

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-15%' })
  const router = useRouter()

  return (
    <section ref={ref} id="contact" className="py-40 px-8 md:px-24 bg-void">
      <div className="max-w-2xl flex flex-col items-start">
        {/* Left: copy */}
        <div className="w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-[10px] tracking-ultra text-gold uppercase mb-4"
          >
            Charter Inquiry
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-display text-5xl md:text-6xl text-ivory leading-tight mb-8"
          >
            Begin<br />
            <em className="italic text-silver">Your Journey</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-body text-sm text-silver/70 leading-relaxed tracking-wide mb-12"
          >
            Our aviation consultants are available around the clock to craft a 
            travel programme that befits your requirements. Speak with us—or allow
            us to reach you at your convenience.
          </motion.p>

          <motion.button
            onClick={() => router.push('/book')}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="font-body text-xs tracking-ultra uppercase
                       text-void bg-ivory px-10 py-5 hover:bg-gold
                       transition-colors duration-300 cursor-pointer"
          >
            START BOOKING NOW
          </motion.button>
        </div>
      </div>
    </section>
  )
}
