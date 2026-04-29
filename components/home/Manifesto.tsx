'use client'

import { content } from '@/lib/content'
import { StrandDivider } from '@/components/ui/StrandDivider'

const c = content.it.manifesto

export function Manifesto() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FAF6F0' }}
    >
      <StrandDivider color="#C9A96E" className="absolute top-0 left-0 right-0" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Manifesto text */}
          <div className="scroll-reveal-left">
            <p className="eyebrow mb-6 scroll-reveal">{c.eyebrow}</p>
            <h2
              className="scroll-reveal-delay-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 300,
                lineHeight: 1.15,
                color: '#0B2545',
                marginBottom: '2.5rem',
              }}
            >
              {c.title}
            </h2>

            <ul className="space-y-4 list-none mb-10">
              {c.lines.map((line, i) => (
                <li
                  key={i}
                  className="scroll-reveal"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      style={{
                        width: '24px',
                        height: '1px',
                        background: 'linear-gradient(90deg, #C9A96E, transparent)',
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                        fontWeight: 300,
                        lineHeight: 1.4,
                        color: '#2A2A2A',
                        fontStyle: 'italic',
                      }}
                    >
                      {line}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="/storia"
              className="btn-navy inline-flex items-center gap-3"
            >
              {c.cta}
              <span style={{ fontSize: '1rem' }}>→</span>
            </a>
          </div>

          {/* Right: Clean claims grid */}
          <div
            className="scroll-reveal-right grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Zero SLES', sub: 'Nessun solfato aggressivo', icon: '◎' },
              { label: 'Zero Parabeni', sub: 'Conservanti naturali', icon: '◎' },
              { label: 'Zero Siliconi', sub: 'Leggerezza autentica', icon: '◎' },
              { label: 'Zero Oli Minerali', sub: 'Solo oli botanici', icon: '◎' },
              { label: '100% Made in Italy', sub: 'Formulato e prodotto in Italia', icon: '✦' },
              { label: 'Vegan Friendly', sub: 'Nessun ingrediente animale', icon: '✦' },
            ].map(({ label, sub, icon }) => (
              <div
                key={label}
                className="shimmer-card p-5 cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #0B2545 0%, #1A3A6B 100%)',
                  borderRadius: '2px',
                  border: '1px solid rgba(201,169,110,0.1)',
                  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201,169,110,0.35)'
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(201,169,110,0.12)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201,169,110,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    color: '#C9A96E',
                    marginBottom: '0.5rem',
                    opacity: 0.7,
                  }}
                  aria-hidden="true"
                >
                  {icon}
                </span>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#FAF6F0',
                    marginBottom: '0.25rem',
                    letterSpacing: '0.02em',
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.68rem',
                    color: 'rgba(250,246,240,0.4)',
                    lineHeight: 1.4,
                  }}
                >
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
