'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import type { Product } from '@/types'
import { lineInfo } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const info = lineInfo[product.line]

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-3px)`
  }

  const handleMouseLeave = () => {
    setHovered(false)
    const card = cardRef.current
    if (!card) return
    card.style.transition = 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.4s ease'
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)'
    setTimeout(() => { if (card) card.style.transition = '' }, 600)
  }

  return (
    <article>
      <Link
        href={`/prodotti/${product.slug}`}
        style={{ textDecoration: 'none', display: 'block' }}
        aria-label={`${product.name} — ${product.line}`}
      >
        <div
          ref={cardRef}
          className="shimmer-card group"
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            background: '#FAF6F0',
            border: '1px solid rgba(11,37,69,0.08)',
            borderRadius: '2px',
            overflow: 'hidden',
            cursor: 'pointer',
            willChange: 'transform',
            transition: 'box-shadow 0.4s ease',
            boxShadow: hovered
              ? '0 20px 60px rgba(11,37,69,0.12), 0 0 0 1px rgba(201,169,110,0.25)'
              : '0 2px 16px rgba(11,37,69,0.06)',
          }}
        >
          {/* Product image / gradient */}
          <div
            className="relative overflow-hidden"
            style={{ height: '260px', background: product.gradient }}
            role="img"
            aria-label={`${product.name} — prodotto Maison8Puro`}
          >
            {/* SVG strand overlay */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 300 260"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M -20,130 C 60,80 140,180 220,120 C 300,60 330,160 390,110"
                stroke="rgba(250,246,240,0.2)"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            {/* Line badge */}
            <div
              className="absolute top-4 left-4 px-3 py-1.5"
              style={{
                background: 'rgba(7,24,48,0.5)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(201,169,110,0.2)',
                borderRadius: '2px',
              }}
            >
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.58rem',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                  color: info.color,
                  textTransform: 'uppercase',
                }}
              >
                {info.label}
              </span>
            </div>

            {/* Size badge */}
            <div
              className="absolute top-4 right-4 px-2.5 py-1"
              style={{
                background: 'rgba(250,246,240,0.12)',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(250,246,240,0.2)',
                borderRadius: '2px',
              }}
            >
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.6rem',
                  color: 'rgba(250,246,240,0.8)',
                }}
              >
                {product.size}
              </span>
            </div>

            {/* Hover reveal: key ingredients */}
            <div
              className="absolute bottom-0 left-0 right-0 p-4"
              style={{
                background: 'linear-gradient(to top, rgba(7,24,48,0.85) 0%, transparent 100%)',
                transform: hovered ? 'translateY(0)' : 'translateY(8px)',
                opacity: hovered ? 1 : 0,
                transition: 'opacity 0.35s ease, transform 0.35s ease',
              }}
            >
              <div className="flex flex-wrap gap-1.5">
                {product.keyIngredients.map((ing) => (
                  <span
                    key={ing}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.58rem',
                      fontWeight: 500,
                      letterSpacing: '0.1em',
                      color: '#C9A96E',
                      background: 'rgba(201,169,110,0.12)',
                      border: '1px solid rgba(201,169,110,0.3)',
                      padding: '2px 8px',
                      borderRadius: '2px',
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.25rem',
                fontWeight: 400,
                color: '#0B2545',
                lineHeight: 1.2,
                marginBottom: '0.35rem',
                transition: 'color 0.3s',
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.75rem',
                color: '#8A7B6E',
                marginBottom: '0.75rem',
                fontStyle: 'italic',
              }}
            >
              {product.subtitle}
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.8rem',
                lineHeight: 1.6,
                color: '#5A4A3A',
                marginBottom: '1.25rem',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {product.shortDescription}
            </p>

            <div className="flex items-center justify-between">
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  color: '#0B2545',
                }}
              >
                €{product.price}
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.62rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: info.color,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'gap 0.3s ease',
                }}
              >
                Scopri →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
