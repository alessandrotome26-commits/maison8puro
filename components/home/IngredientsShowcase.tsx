'use client'

import { useState } from 'react'
import { ingredientsData } from '@/lib/content'
import { content } from '@/lib/content'

const c = content.it.ingredients

export function IngredientsShowcase() {
  const [active, setActive] = useState<string | null>(null)
  const [fillProgress, setFillProgress] = useState<Record<string, boolean>>({})

  const handleSelect = (id: string) => {
    setActive(active === id ? null : id)
    if (!fillProgress[id]) {
      setTimeout(() => {
        setFillProgress((prev) => ({ ...prev, [id]: true }))
      }, 50)
    }
  }

  const activeIng = ingredientsData.find((i) => i.id === active)

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0B2545 0%, #071830 100%)' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-32">
        {/* Header */}
        <div className="mb-16">
          <p className="eyebrow mb-4 scroll-reveal">{c.eyebrow}</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="display-lg scroll-reveal-delay-1"
              style={{ color: '#FAF6F0', maxWidth: '18ch' }}
            >
              {c.title}
            </h2>
            <p
              className="scroll-reveal-delay-2"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 300,
                color: 'rgba(250,246,240,0.45)',
                maxWidth: '40ch',
                lineHeight: 1.7,
              }}
            >
              {c.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Ingredient circles grid */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {ingredientsData.map((ing) => (
              <button
                key={ing.id}
                onClick={() => handleSelect(ing.id)}
                className="cursor-pointer text-left group"
                aria-expanded={active === ing.id}
                aria-label={`Scopri ${ing.name}`}
                style={{ background: 'none', border: 'none', padding: 0 }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    borderRadius: '4px',
                    border: `1px solid ${active === ing.id ? ing.color : 'rgba(201,169,110,0.12)'}`,
                    transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                    boxShadow: active === ing.id
                      ? `0 0 30px ${ing.color}30, 0 8px 30px rgba(7,24,48,0.3)`
                      : '0 2px 12px rgba(7,24,48,0.2)',
                  }}
                >
                  {/* Liquid pour fill background */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `${ing.color}18`,
                      clipPath: fillProgress[ing.id] && active === ing.id
                        ? 'circle(100% at 50% 50%)'
                        : 'circle(0% at 50% 0%)',
                      transition: 'clip-path 0.8s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  />

                  <div className="relative p-5">
                    {/* Color dot */}
                    <div
                      className="mb-4"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: ing.color,
                        boxShadow: `0 4px 12px ${ing.color}50`,
                        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                        transform: active === ing.id ? 'scale(1.2)' : 'scale(1)',
                      }}
                    />

                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '1.15rem',
                        fontWeight: 400,
                        color: '#FAF6F0',
                        marginBottom: '0.2rem',
                        lineHeight: 1.2,
                      }}
                    >
                      {ing.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.62rem',
                        fontStyle: 'italic',
                        color: 'rgba(250,246,240,0.35)',
                      }}
                    >
                      {ing.latinName}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <div
              style={{
                background: 'rgba(250,246,240,0.03)',
                border: '1px solid rgba(201,169,110,0.12)',
                borderRadius: '4px',
                padding: '2rem',
                minHeight: '380px',
                transition: 'all 0.4s ease',
              }}
            >
              {!activeIng ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      border: '1px solid rgba(201,169,110,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.5rem',
                    }}
                    aria-hidden="true"
                  >
                    <span style={{ color: 'rgba(201,169,110,0.4)', fontSize: '1.2rem' }}>✦</span>
                  </div>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.1rem',
                      fontStyle: 'italic',
                      color: 'rgba(250,246,240,0.3)',
                    }}
                  >
                    Seleziona un ingrediente per scoprire la sua storia
                  </p>
                </div>
              ) : (
                <div style={{ animation: 'fade-up 0.5s cubic-bezier(0.25,0.46,0.45,0.94) both' }}>
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: activeIng.color,
                        flexShrink: 0,
                        boxShadow: `0 4px 16px ${activeIng.color}50`,
                      }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: '1.6rem',
                          fontWeight: 400,
                          color: '#FAF6F0',
                          lineHeight: 1.1,
                        }}
                      >
                        {activeIng.name}
                      </h3>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.7rem',
                          fontStyle: 'italic',
                          color: 'rgba(250,246,240,0.35)',
                          marginTop: '2px',
                        }}
                      >
                        {activeIng.latinName}
                      </p>
                    </div>
                  </div>

                  {/* Origin */}
                  <div className="flex items-center gap-2 mb-4">
                    <div style={{ width: '16px', height: '1px', background: activeIng.color, opacity: 0.6 }} />
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.65rem',
                        fontWeight: 500,
                        letterSpacing: '0.15em',
                        color: activeIng.color,
                        textTransform: 'uppercase',
                      }}
                    >
                      {activeIng.origin}
                    </p>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.85rem',
                      lineHeight: 1.75,
                      color: 'rgba(250,246,240,0.6)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {activeIng.description}
                  </p>

                  {/* Benefits */}
                  <div>
                    <p
                      className="eyebrow mb-3"
                      style={{ color: activeIng.color, fontSize: '0.58rem' }}
                    >
                      Benefici
                    </p>
                    <ul className="space-y-2 list-none">
                      {activeIng.benefits.map((b) => (
                        <li
                          key={b}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '0.78rem',
                            color: 'rgba(250,246,240,0.65)',
                          }}
                        >
                          <span
                            style={{
                              width: '5px',
                              height: '5px',
                              borderRadius: '50%',
                              background: activeIng.color,
                              flexShrink: 0,
                            }}
                            aria-hidden="true"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
