'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Fleet',      href: '#fleet' },
  { label: 'Experience', href: '#experience' },
  { label: 'Routes',     href: '#routes' },
  { label: 'Inquire',    href: '#contact' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.9])
  const borderOpacity = useTransform(scrollY, [0, 200], [0, 0.15])

  return (
    <motion.nav
      style={{
        backgroundColor: `rgba(5,5,5,${bgOpacity})`,
        borderBottomColor: `rgba(255,255,255,${borderOpacity})`,
      }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between
                 px-8 md:px-16 py-5 border-b border-transparent backdrop-blur-sm
                 transition-all duration-300"
    >
      {/* Logo */}
      <Link href="/" className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-ultra text-ivory uppercase">
          AEROFLIX
        </span>
      </Link>

      {/* Navigation Links */}
      <ul className="hidden md:flex items-center gap-10">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-body text-xs tracking-ultra text-silver uppercase
                         hover:text-ivory transition-colors duration-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <motion.a
        href="#contact"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="hidden md:flex items-center gap-2 font-body text-xs tracking-ultra
                   uppercase text-void bg-ivory px-5 py-2.5
                   hover:bg-gold transition-colors duration-300"
      >
        Reserve
      </motion.a>
    </motion.nav>
  )
}
