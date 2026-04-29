'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { lineInfo } from '@/lib/products'
import { content } from '@/lib/content'
import { fadeUp, scaleUp, staggerContainer } from '@/lib/animations'

const c = content.it.productLines

const LINES = [
  {
    key: 'universale' as const,
    img: '/images/linea-universale.jpg',
    fallback: 'linear-gradient(160deg, #8B6B35 0%, #C9A96E 50%, #E8C99A 100%)',
    products: ['Shampoo Universale', 'Conditioner Universale', 'Treatment Universale', 'Elixir Universale', 'Infusion Universale'],
    count: 5,
  },
  {
    key: 'rigenerante' as const,
    img: '/images/linea-rigenerante.jpg',
    fallback: 'linear-gradient(160deg, #0B3D2E 0%, #2D8B6B 50%, #4AAD8A 100%)',
    products: ['Shampoo Rigenerante', 'Conditioner Rigenerante', 'Maschera Rigenerante', 'Treatment Rigenerante'],
    count: 4,
  },
  {
    key: 'idratante' as const,
    img: '/images/kit-idratante.jpg',
    fallback: 'linear-gradient(160deg, #8B4513 0%, #D4763B 50%, #E8B89A 100%)',
    products: ['Shampoo Idratazione Profonda', 'Conditioner Idratante Intenso', 'Maschera Ultra-Idratante', 'Siero Idratante Luminoso'],
    count: 4,
  },
  {
    key: 'pomposity' as const,
    img: '/images/linea-pomposity.jpg',
    fallback: 'linear-gradient(160deg, #071830 0%, #0B2545 50%, #C9A96E 100%)',
    products: ['Nectar Pomposity', 'Plumage Pomposity'],
    count: 2,
  },
]

export function ProductLines() {
  const [hovered, setHovered] = useState<number | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const headerRef = useRef(null)
  const gridRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.2 })
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const card = cardRefs.current[idx]
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-4px)`
  }

  const handleMouseLeave = (idx: number) => {
    setHovered(null)
    const card = cardRefs.current[idx]
    if (card) {
      card.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)'
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)'
      setTimeout(() => { if (card) card.style.transition = '' }, 600)
    }
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF6F0 0%, #F0E8DC 100%)' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-32">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
        >
          <motion.p className="eyebrow mb-4" variants={fadeUp}>{c.eyebrow}</motion.p>
          <motion.h2 className="display-lg" style={{ color: '#0B2545' }} variants={fadeUp}>{c.title}</motion.h2>
          <motion.p variants={fadeUp} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', fontWeight: 300, color: '#8A7B6E', maxWidth: '52ch', margin: '1.25rem auto 0', lineHeight: 1.7 }}>
            {c.subtitle}
          </motion.p>
        </motion.div>

        {/* Lines grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {LINES.map((line, i) => {
            const info = lineInfo[line.key]
            return (
              <motion.div
                key={line.key}
                ref={(el) => { cardRefs.current[i] = el }}
                variants={scaleUp}
                className="shimmer-card relative group cursor-pointer"
                style={{
                  background: '#0B2545',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  willChange: 'transform',
                  transition: 'box-shadow 0.4s ease',
                  boxShadow: hovered === i
                    ? '0 24px 60px rgba(7,24,48,0.3), 0 0 0 1px rgba(201,169,110,0.3)'
                    : '0 4px 20px rgba(7,24,48,0.12)',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseMove={(e) => handleMouseMove(e, i)}
                onMouseLeave={() => handleMouseLeave(i)}
              >
                {/* Line image */}
                <div
                  className="relative group-hover:[&>img]:scale-105"
                  style={{
                    height: '280px',
                    background: line.fallback,
                    overflow: 'hidden',
                  }}
                >
                  <Image
                    src={line.img}
                    alt={`Linea ${lineInfo[line.key].label}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700"
                  />

                  {/* 8 symbol */}
                  <svg
                    className="absolute top-6 right-6 opacity-20 pointer-events-none"
                    viewBox="0 0 40 64"
                    width="32"
                    height="52"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M 20,4 C 34,4 38,12 38,20 C 38,28 34,35 20,37 C 6,35 2,28 2,20 C 2,12 6,4 20,4 Z M 20,37 C 34,39 38,47 38,55 C 38,60 34,64 20,64 C 6,64 2,60 2,55 C 2,47 6,39 20,37 Z" stroke="#FAF6F0" strokeWidth="1.5" />
                  </svg>

                  {/* Product count badge */}
                  <div
                    className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5"
                    style={{
                      background: 'rgba(7,24,48,0.55)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(201,169,110,0.2)',
                      borderRadius: '2px',
                    }}
                  >
                    <span style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.6rem',
                      fontWeight: 500,
                      letterSpacing: '0.15em',
                      color: '#C9A96E',
                    }}>
                      {line.count} PRODOTTI
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p
                    className="eyebrow mb-2"
                    style={{ color: info.color, fontSize: '0.58rem' }}
                  >
                    Linea
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.7rem',
                      fontWeight: 400,
                      color: '#FAF6F0',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {info.label}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.75rem',
                      color: 'rgba(250,246,240,0.5)',
                      marginBottom: '1rem',
                    }}
                  >
                    {info.tagline}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.82rem',
                      lineHeight: 1.65,
                      color: 'rgba(250,246,240,0.6)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {info.description}
                  </p>

                  {/* Product list — hidden, revealed on hover */}
                  <ul
                    className="space-y-1 mb-4 list-none"
                    style={{
                      maxHeight: hovered === i ? '120px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
                    }}
                  >
                    {line.products.map((p) => (
                      <li
                        key={p}
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.72rem',
                          color: 'rgba(250,246,240,0.45)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span style={{ width: '4px', height: '1px', background: info.color, display: 'inline-block', flexShrink: 0 }} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/prodotti?line=${line.key}`}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.65rem',
                      fontWeight: 500,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: info.color,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'gap 0.3s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.gap = '10px' }}
                    onMouseLeave={(e) => { e.currentTarget.style.gap = '6px' }}
                  >
                    Esplora la linea <span>→</span>
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
