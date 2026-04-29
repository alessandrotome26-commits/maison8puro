'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { content } from '@/lib/content'
import { fadeUp, staggerContainer } from '@/lib/animations'

const c = content.it.newsletter

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1200)
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #FAF6F0 0%, #F0E8DC 50%, #FAF6F0 100%)',
      }}
    >
      {/* Decorative strand */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg className="absolute top-0 right-0 w-1/2 h-full opacity-10" viewBox="0 0 600 500" fill="none" preserveAspectRatio="xMaxYMid slice">
          <path d="M 600,50 C 450,100 500,200 350,180 C 200,160 250,280 100,250 C -50,220 50,350 0,380" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round" />
          <path d="M 600,150 C 480,180 520,280 380,260 C 240,240 300,360 160,340 C 20,320 80,430 0,460" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-28">
        <motion.div
          ref={ref}
          className="max-w-2xl mx-auto text-center"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow mb-4" variants={fadeUp}>{c.eyebrow}</motion.p>
          <motion.h2 variants={fadeUp} className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 300, lineHeight: 1.1, color: '#0B2545' }}>
            {c.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mb-10" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.7, color: '#8A7B6E' }}>
            {c.subtitle}
          </motion.p>

          {status === 'success' ? (
            <div
              style={{
                padding: '1.5rem 2rem',
                background: 'linear-gradient(135deg, #0B2545 0%, #1A3A6B 100%)',
                borderRadius: '2px',
                animation: 'fade-up 0.5s ease both',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  fontStyle: 'italic',
                  color: '#C9A96E',
                }}
              >
                Benvenuta nel rituale. ✦
              </p>
            </div>
          ) : (
            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                {c.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={c.placeholder}
                required
                style={{
                  flex: 1,
                  padding: '1rem 1.25rem',
                  background: 'rgba(11,37,69,0.06)',
                  border: '1px solid rgba(11,37,69,0.18)',
                  borderRight: 'none',
                  color: '#2A2A2A',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.88rem',
                  outline: 'none',
                  borderRadius: '2px 0 0 2px',
                  transition: 'border-color 0.3s',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#C9A96E' }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(11,37,69,0.18)' }}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary"
                style={{ borderRadius: '0 2px 2px 0', flexShrink: 0 }}
              >
                {status === 'loading' ? (
                  <span style={{ animation: 'loading-pulse 0.8s ease infinite' }}>···</span>
                ) : (
                  c.cta
                )}
              </button>
            </motion.form>
          )}

          <p
            className="mt-4"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.68rem',
              color: '#8A7B6E',
              opacity: 0.7,
            }}
          >
            {c.privacy}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
