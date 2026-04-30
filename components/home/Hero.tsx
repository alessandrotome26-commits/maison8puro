'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'

const EASE: [number,number,number,number] = [0.16, 1, 0.3, 1]

const LINES = ['Linea Universale', 'Linea Rigenerante', 'Linea Idratante', 'Linea Pomposity']

const MARQUEE = [
  'Shampoo Purificante', 'Conditioner Nutriente', 'Maschera Rigenerante',
  'Olio Illuminante', 'Siero Anti-Crespo', 'Treatment Keratinico',
  'Nectar Pomposity', 'Plumage Pomposity', 'Infusion Universale',
  'Shampoo Purificante', 'Conditioner Nutriente', 'Maschera Rigenerante',
  'Olio Illuminante', 'Siero Anti-Crespo', 'Treatment Keratinico',
  'Nectar Pomposity', 'Plumage Pomposity', 'Infusion Universale',
]

function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div style={{ overflow: 'hidden', display: 'block' }}>
      <motion.div
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bg8Y      = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentY  = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100dvh',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, #0B2545 0%, #071830 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Giant 8 — parallax background */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-60px',
          top: '50%',
          y: bg8Y,
          translateY: '-50%',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'min(68vw, 820px)',
          fontWeight: 300,
          lineHeight: 1,
          color: 'rgba(201,169,110,0.042)',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        8
      </motion.div>

      {/* Ambient glow top-right */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-8%', right: '-5%',
        width: '520px', height: '520px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 65%)',
        filter: 'blur(60px)',
        animation: 'blob-float-1 22s ease-in-out infinite',
      }} />
      {/* Ambient glow bottom-left */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '5%', left: '-6%',
        width: '380px', height: '380px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(11,37,69,0.4) 0%, transparent 65%)',
        filter: 'blur(50px)',
        animation: 'blob-float-2 28s ease-in-out infinite',
      }} />

      {/* Vertical decorative lines */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '5%', top: 0, bottom: 0, display: 'flex', gap: '16px', pointerEvents: 'none' }}>
        {[0, 1].map(i => (
          <motion.div
            key={i}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.15 }}
            style={{
              width: '1px', height: '100%',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(201,169,110,0.16) 25%, rgba(201,169,110,0.16) 75%, transparent 100%)',
              transformOrigin: 'top',
            }}
          />
        ))}
      </div>

      {/* Product lines — right side */}
      <div style={{
        position: 'absolute', right: 'clamp(24px, 5%, 64px)', top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px',
        zIndex: 2,
      }}>
        {LINES.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1.4 + i * 0.1 }}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'rgba(201,169,110,0.28)',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}
          >
            <span style={{ width: '18px', height: '1px', background: 'rgba(201,169,110,0.18)', flexShrink: 0 }} />
            {line}
          </motion.p>
        ))}
      </div>

      {/* Main content — anchored to bottom */}
      <motion.div
        style={{
          position: 'relative', zIndex: 10,
          flex: 1,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: 'clamp(100px, 14vw, 160px) clamp(48px, 10%, 140px) 0',
          y: contentY,
        }}
      >
        {/* Editorial top bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.0, ease: EASE, delay: 0.3 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderTop: '1px solid rgba(201,169,110,0.18)',
            paddingTop: '14px', marginBottom: '28px',
            transformOrigin: 'left',
          }}
        >
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.5rem', letterSpacing: '0.38em', textTransform: 'uppercase',
            color: 'rgba(201,169,110,0.42)',
          }}>
            maison8puro — Haircare Italiano
          </span>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.5rem', letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'rgba(201,169,110,0.28)',
          }}>
            Est. 2024
          </span>
        </motion.div>

        {/* Headline */}
        <h1 aria-label="Capelli liberi." style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, lineHeight: 0.88, marginBottom: '40px' }}>
          <LineReveal delay={0.5}>
            <span style={{ fontSize: 'clamp(5.5rem, 13vw, 11rem)', color: '#FAFAF8', display: 'block' }}>
              Capelli
            </span>
          </LineReveal>
          <LineReveal delay={0.68}>
            <span style={{ fontSize: 'clamp(5.5rem, 13vw, 11rem)', color: '#C9A96E', fontStyle: 'italic', display: 'block' }}>
              liberi.
            </span>
          </LineReveal>
        </h1>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
          style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '28px', marginBottom: '36px',
          }}
        >
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(0.78rem, 1.2vw, 0.92rem)', fontWeight: 300, lineHeight: 1.75,
            color: 'rgba(250,246,240,0.32)', maxWidth: '38ch',
          }}>
            Formula naturale al 100%.<br />
            SLES-free · Parabeni-free · Siliconi-free.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              href="/prodotti"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '14px 32px',
                background: '#C9A96E', color: '#071830',
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.65rem', fontWeight: 600,
                letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none',
                transition: 'background 0.3s ease, box-shadow 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.background = '#ddb87a'
                el.style.boxShadow = '0 10px 36px rgba(201,169,110,0.28)'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.background = '#C9A96E'
                el.style.boxShadow = 'none'
                el.style.transform = 'none'
              }}
            >
              Scopri i Prodotti →
            </Link>
            <Link
              href="/trade"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '13px 28px',
                background: 'transparent', color: 'rgba(250,246,240,0.45)',
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.65rem', fontWeight: 400,
                letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none',
                border: '1px solid rgba(250,246,240,0.14)',
                transition: 'border-color 0.3s ease, color 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(201,169,110,0.4)'
                el.style.color = '#C9A96E'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(250,246,240,0.14)'
                el.style.color = 'rgba(250,246,240,0.45)'
                el.style.transform = 'none'
              }}
            >
              Trade / B2B
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Marquee bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative', zIndex: 10,
          height: '44px',
          borderTop: '1px solid rgba(201,169,110,0.1)',
          background: 'rgba(7,24,48,0.7)',
          backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div className="marquee-track" style={{ display: 'flex', alignItems: 'center' }}>
          {MARQUEE.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.55rem', fontWeight: 500,
                letterSpacing: '0.26em', textTransform: 'uppercase',
                color: i % 3 === 0 ? '#C9A96E' : 'rgba(250,246,240,0.22)',
                padding: '0 28px', whiteSpace: 'nowrap',
              }}
            >
              {item}
              {i < MARQUEE.length - 1 && (
                <span style={{ color: 'rgba(201,169,110,0.18)', margin: '0 4px' }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
