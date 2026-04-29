'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { Share2, ExternalLink, Mail } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { content } from '@/lib/content'
import { fadeUp, staggerContainer } from '@/lib/animations'

const c = content.it.footer

export function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #071830 0%, #040E1C 100%)' }}
    >
      {/* Top gold strand */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent 0%, #C9A96E 30%, #C9A96E 70%, transparent 100%)', opacity: 0.3 }} />

      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: '60%',
          height: '1px',
          boxShadow: '0 0 80px 20px rgba(201,169,110,0.08)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-16 pb-10">
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Brand column */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <div className="mb-5">
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  letterSpacing: '0.18em',
                  color: '#FAF6F0',
                }}
              >
                MAISON
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.7rem',
                  fontWeight: 300,
                  letterSpacing: '0.4em',
                  color: '#C9A96E',
                  marginTop: '-2px',
                }}
              >
                8 · PURO
              </p>
            </div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.82rem',
                lineHeight: 1.7,
                color: 'rgba(250,246,240,0.45)',
                maxWidth: '22ch',
              }}
            >
              {c.description}
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { icon: Share2, label: 'Instagram' },
                { icon: ExternalLink, label: 'LinkedIn' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="cursor-pointer"
                  style={{
                    width: '36px',
                    height: '36px',
                    border: '1px solid rgba(201,169,110,0.2)',
                    borderRadius: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(201,169,110,0.5)',
                    background: 'none',
                    transition: 'border-color 0.3s, color 0.3s, background 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget
                    el.style.borderColor = '#C9A96E'
                    el.style.color = '#C9A96E'
                    el.style.background = 'rgba(201,169,110,0.06)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget
                    el.style.borderColor = 'rgba(201,169,110,0.2)'
                    el.style.color = 'rgba(201,169,110,0.5)'
                    el.style.background = 'none'
                  }}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Company links */}
          <motion.div variants={fadeUp}>
            <h3 className="eyebrow mb-5" style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.6rem' }}>
              Brand
            </h3>
            <ul className="space-y-3 list-none">
              {c.links.company.map((label) => (
                <li key={label}>
                  <Link
                    href="#"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.82rem',
                      color: 'rgba(250,246,240,0.45)',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FAF6F0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(250,246,240,0.45)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Trade links */}
          <motion.div variants={fadeUp}>
            <h3 className="eyebrow mb-5" style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.6rem' }}>
              Trade & B2B
            </h3>
            <ul className="space-y-3 list-none">
              {c.links.trade.map((label) => (
                <li key={label}>
                  <Link
                    href="/trade"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.82rem',
                      color: 'rgba(250,246,240,0.45)',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FAF6F0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(250,246,240,0.45)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter mini */}
          <motion.div variants={fadeUp}>
            <h3 className="eyebrow mb-5" style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.6rem' }}>
              Newsletter
            </h3>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.82rem',
                lineHeight: 1.6,
                color: 'rgba(250,246,240,0.45)',
                marginBottom: '1rem',
              }}
            >
              Storie sugli ingredienti e novità esclusive.
            </p>
            <div className="flex gap-0">
              <input
                type="email"
                placeholder="Email"
                aria-label="Email per la newsletter"
                style={{
                  flex: 1,
                  padding: '0.65rem 1rem',
                  background: 'rgba(250,246,240,0.04)',
                  border: '1px solid rgba(201,169,110,0.2)',
                  borderRight: 'none',
                  color: '#FAF6F0',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.78rem',
                  outline: 'none',
                  minWidth: 0,
                }}
              />
              <button
                className="btn-primary"
                style={{ padding: '0.65rem 1rem', fontSize: '0.65rem', whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                →
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: '1px solid rgba(201,169,110,0.08)' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.72rem', color: 'rgba(250,246,240,0.25)' }}>
            {c.copyright}
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '0.75rem',
              fontStyle: 'italic',
              letterSpacing: '0.1em',
              color: 'rgba(201,169,110,0.35)',
            }}
          >
            {c.madeIn}
          </p>
          <div className="flex gap-5">
            {c.links.legal.map((label) => (
              <Link
                key={label}
                href="#"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.68rem',
                  color: 'rgba(250,246,240,0.2)',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  letterSpacing: '0.05em',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(250,246,240,0.5)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(250,246,240,0.2)' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
