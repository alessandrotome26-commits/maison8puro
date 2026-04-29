'use client'

import { useState, useMemo } from 'react'
import { products, lineInfo } from '@/lib/products'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductFilters } from '@/components/products/ProductFilters'
import { StrandDivider } from '@/components/ui/StrandDivider'
import type { ProductLine } from '@/types'

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<ProductLine | 'all'>('all')

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return products
    return products.filter((p) => p.line === activeFilter)
  }, [activeFilter])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: products.length }
    products.forEach((p) => {
      c[p.line] = (c[p.line] ?? 0) + 1
    })
    return c
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-16 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #071830 0%, #0B2545 100%)' }}
      >
        {/* Hair strands */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path d="M -50,150 C 200,80 400,200 600,130 C 800,60 1000,180 1200,120 C 1400,60 1500,150 1600,100" stroke="#C9A96E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.15" style={{ animation: 'strand-float-1 14s ease-in-out infinite' }} />
          <path d="M 0,250 C 300,180 500,280 700,200 C 900,120 1100,240 1300,180" stroke="#E8C99A" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.1" style={{ animation: 'strand-float-2 18s ease-in-out 2s infinite' }} />
        </svg>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p
            className="eyebrow mb-4"
            style={{ animation: 'fade-up 0.6s ease both' }}
          >
            Catalogo
          </p>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.05,
              color: '#FAF6F0',
              letterSpacing: '-0.01em',
              marginBottom: '1rem',
              animation: 'fade-up 0.7s ease 0.1s both',
            }}
          >
            I Nostri Prodotti
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              fontWeight: 300,
              color: 'rgba(250,246,240,0.5)',
              maxWidth: '55ch',
              lineHeight: 1.7,
              animation: 'fade-up 0.7s ease 0.2s both',
            }}
          >
            Quindici formule di eccellenza, quattro linee filosofiche, zero compromessi sulla qualità degli ingredienti.
          </p>
        </div>
      </section>

      <StrandDivider color="#C9A96E" />

      {/* Line showcase mini */}
      <section style={{ background: '#FAF6F0' }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(Object.entries(lineInfo) as [ProductLine, typeof lineInfo.universale][]).map(([key, info]) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className="cursor-pointer text-left p-4 group"
                style={{
                  background: activeFilter === key
                    ? 'linear-gradient(135deg, #0B2545, #1A3A6B)'
                    : 'white',
                  border: `1px solid ${activeFilter === key ? 'transparent' : 'rgba(11,37,69,0.08)'}`,
                  borderRadius: '2px',
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '3px',
                    background: info.color,
                    borderRadius: '2px',
                    marginBottom: '0.75rem',
                    transition: 'width 0.3s ease',
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1rem',
                    fontWeight: 400,
                    color: activeFilter === key ? '#FAF6F0' : '#0B2545',
                    marginBottom: '0.2rem',
                  }}
                >
                  {info.label}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.65rem',
                    color: activeFilter === key ? 'rgba(250,246,240,0.5)' : '#8A7B6E',
                  }}
                >
                  {info.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section style={{ background: '#FAF6F0' }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-24">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pt-4">
            <ProductFilters
              active={activeFilter}
              onChange={setActiveFilter}
              counts={counts}
            />
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.75rem',
                color: '#8A7B6E',
                flexShrink: 0,
              }}
            >
              {filtered.length} prodott{filtered.length === 1 ? 'o' : 'i'}
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                style={{
                  animation: `fade-up 0.5s ease ${i * 0.06}s both`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
