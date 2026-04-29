'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { content } from '@/lib/content'
import { fadeUp, staggerContainer } from '@/lib/animations'

const stats = content.it.stats

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    if (target === 0) { setCount(0); return }

    const startTime = performance.now()
    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [start, target, duration])

  return count
}

function StatItem({ value, suffix, label, started }: { value: number; suffix: string; label: string; started: boolean }) {
  const count = useCountUp(value, 1600, started)

  return (
    <div className="text-center group">
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(3rem, 6vw, 5rem)',
          fontWeight: 300,
          lineHeight: 1,
          color: '#FAF6F0',
          letterSpacing: '-0.02em',
          marginBottom: '0.5rem',
          transition: 'color 0.3s',
        }}
      >
        {count === 0 && value === 0 ? (
          <span style={{ background: 'linear-gradient(135deg, #C9A96E, #D4763B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            0
          </span>
        ) : (
          <span style={{ background: 'linear-gradient(135deg, #C9A96E, #E8C99A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {count}{suffix}
          </span>
        )}
      </div>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.72rem',
          fontWeight: 400,
          letterSpacing: '0.1em',
          color: 'rgba(250,246,240,0.45)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </p>
    </div>
  )
}

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const animRef = useRef(null)
  const animInView = useInView(animRef, { once: true, amount: 0.1 })

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{ background: 'linear-gradient(180deg, #071830 0%, #0B2545 100%)' }}
    >
      {/* Top strand */}
      <div
        className="w-full h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.2) 30%, rgba(201,169,110,0.2) 70%, transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        {/* Eyebrow */}
        <p className="eyebrow text-center mb-12">
          I Numeri della Purezza
        </p>

        <motion.div
          ref={animRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate={animInView ? 'visible' : 'hidden'}
        >
          {stats.map((stat, i) => (
            <motion.div key={stat.label} className="relative" variants={fadeUp}>
              {i > 0 && (
                <div
                  className="absolute left-0 top-1/4 bottom-1/4 w-px hidden lg:block"
                  style={{ background: 'rgba(201,169,110,0.12)' }}
                  aria-hidden="true"
                />
              )}
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                started={started}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div
        className="w-full h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.2) 30%, rgba(201,169,110,0.2) 70%, transparent)' }}
        aria-hidden="true"
      />
    </section>
  )
}
