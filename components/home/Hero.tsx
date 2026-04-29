'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { content } from '@/lib/content'

const c = content.it.hero

const STRANDS = [
  { d: 'M -80,180 C 150,40 350,360 580,170 C 810,0 1050,290 1280,140 C 1510,-10 1720,200 1960,110', delay: 0, dur: 14, w: 2.5, op: 0.32 },
  { d: 'M 0,580 C 220,380 460,680 680,440 C 900,200 1100,540 1340,340 C 1580,140 1780,400 1980,260', delay: 2.5, dur: 17, w: 1.8, op: 0.2 },
  { d: 'M 120,920 C 330,700 560,960 780,760 C 1000,560 1220,810 1460,620 C 1700,430 1880,700 2000,560', delay: 4, dur: 12, w: 1.2, op: 0.14 },
  { d: 'M 200,280 C 380,90 600,400 820,210 C 1040,20 1260,320 1480,170 C 1700,-20 1860,180 2000,80', delay: 1, dur: 20, w: 3, op: 0.22 },
  { d: 'M -120,750 C 180,540 400,800 660,590 C 920,380 1100,710 1400,500 C 1700,290 1880,600 2040,450', delay: 3, dur: 15, w: 1.5, op: 0.17 },
  { d: 'M 60,80 C 280,-20 510,180 720,70 C 930,-40 1160,130 1380,40 C 1600,-50 1810,100 2000,20', delay: 0.5, dur: 22, w: 2, op: 0.28 },
  { d: 'M 300,1020 C 540,800 760,1060 1000,860 C 1240,660 1460,920 1700,720 C 1860,600 1950,720 2000,660', delay: 5, dur: 13, w: 1, op: 0.12 },
  { d: 'M -200,450 C 100,300 300,520 580,380 C 860,240 1080,480 1360,320 C 1640,160 1820,380 2000,280', delay: 1.8, dur: 18, w: 2.2, op: 0.25 },
]

const MARQUEE_ITEMS = [
  'SHAMPOO PURIFICANTE',
  'CONDITIONER NUTRIENTE',
  'MASCHERA RIGENERANTE',
  'OLIO ILLUMINANTE',
  'SIERO ANTI-CRESPO',
  'TRATTAMENTO KERATINICO',
  'SHAMPOO RIPARATORE',
  'CONDITIONER RISTRUTTURANTE',
  'MASCHERA ULTRA-IDRATANTE',
  'SIERO IDRATANTE LUMINOSO',
]

export function Hero() {
  const textRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const textEl = textRef.current
    if (!textEl) return
    const spans = textEl.querySelectorAll<HTMLSpanElement>('[data-char]')
    spans.forEach((span, i) => {
      setTimeout(() => {
        span.style.opacity = '1'
        span.style.transform = 'translateY(0)'
      }, 2600 + i * 55)
    })
  }, [])

  const splitText = (text: string) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        data-char="true"
        style={{
          display: 'inline-block',
          opacity: 0,
          transform: 'translateY(28px)',
          transition: 'opacity 0.65s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      >
        {char === ' ' ? ' ' : char}
      </span>
    ))

  const marqueeText = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS].join(' · ')

  return (
    <section
      className="relative w-full overflow-hidden flex items-center"
      style={{
        minHeight: '100dvh',
        background: 'linear-gradient(160deg, #040E1C 0%, #0B2545 45%, #0D2A50 70%, #071830 100%)',
      }}
    >
      {/* ── Gradient blob orbs (pure CSS, no JS) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.13) 0%, rgba(201,169,110,0.04) 45%, transparent 70%)',
          filter: 'blur(60px)',
          animation: 'blob-float-1 18s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(11,37,69,0.8) 0%, rgba(26,58,107,0.4) 45%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'blob-float-2 22s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '30%',
          left: '35%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,118,59,0.08) 0%, transparent 65%)',
          filter: 'blur(70px)',
          animation: 'blob-float-3 15s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* ── Hair strands SVG (CSS-only, no RAF) ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hero-glow" cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#C9A96E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#hero-glow)" />
        {STRANDS.map((s, i) => (
          <path
            key={i}
            d={s.d}
            fill="none"
            strokeLinecap="round"
            style={{
              stroke: i % 3 === 0 ? '#C9A96E' : i % 3 === 1 ? '#E8C99A' : '#D4763B',
              strokeWidth: String(s.w),
              opacity: s.op,
              animation: `strand-float-${(i % 3) + 1} ${s.dur}s ease-in-out ${s.delay}s infinite`,
              willChange: 'transform',
            }}
          />
        ))}
      </svg>

      {/* ── Gold particle dots ── */}
      {[
        { l: '12%', t: '15%', s: 3, d: 0 },
        { l: '28%', t: '72%', s: 2, d: 1.2 },
        { l: '55%', t: '20%', s: 2.5, d: 2.5 },
        { l: '71%', t: '65%', s: 2, d: 0.8 },
        { l: '85%', t: '30%', s: 3.5, d: 1.8 },
        { l: '42%', t: '88%', s: 2, d: 3.2 },
        { l: '18%', t: '45%', s: 1.5, d: 0.5 },
        { l: '92%', t: '78%', s: 2.5, d: 2.1 },
      ].map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            width: `${p.s}px`,
            height: `${p.s}px`,
            background: '#C9A96E',
            left: p.l,
            top: p.t,
            opacity: 0.35,
            animation: `loading-pulse ${5 + i * 0.7}s ease-in-out ${p.d}s infinite`,
          }}
        />
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-32">
        <div className="max-w-5xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-10"
            style={{ animation: 'fade-in 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 2.8s both' }}
          >
            <div style={{ width: '20px', height: '1px', background: '#C9A96E', opacity: 0.7 }} />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.3em',
                color: 'rgba(201,169,110,0.8)',
                textTransform: 'uppercase',
              }}
            >
              {c.badge}
            </span>
          </div>

          {/* Headline — text split */}
          <h1
            ref={textRef}
            aria-label={`${c.tagline} ${c.tagline2} ${c.tagline3}`}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(4rem, 10vw, 9rem)',
              fontWeight: 300,
              lineHeight: 0.92,
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            <span style={{ display: 'block', color: '#FAF6F0', marginBottom: '0.1em' }}>
              {splitText(c.tagline)}
            </span>
            <span style={{ display: 'block', color: '#FAF6F0', marginBottom: '0.1em' }}>
              {splitText(c.tagline2)}
            </span>
            <span
              style={{
                display: 'block',
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #C9A96E 0%, #E8C99A 50%, #D4763B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {splitText(c.tagline3)}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              fontWeight: 300,
              lineHeight: 1.7,
              color: 'rgba(250,246,240,0.55)',
              maxWidth: '52ch',
              marginTop: '2.5rem',
              animation: 'fade-up 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 3.4s both',
            }}
          >
            {c.subtitle}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-10"
            style={{ animation: 'fade-up 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 3.6s both' }}
          >
            <Link href="/prodotti" className="btn-primary">
              {c.cta}
              <span style={{ fontSize: '1rem', marginLeft: '4px' }}>→</span>
            </Link>
            <Link href="/storia" className="btn-outline">
              {c.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Product bottles — right side ── */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[45%] hidden xl:flex items-center justify-center pointer-events-none"
        style={{ animation: 'fade-in 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 3s both' }}
        aria-hidden="true"
      >
        <div className="relative" style={{ width: '340px', height: '500px' }}>
          {/* Bottle A — Conditioner, left/back */}
          <div
            style={{
              position: 'absolute',
              left: '10px',
              bottom: '20px',
              width: '100px',
              height: '300px',
              transform: 'rotate(-7deg)',
              zIndex: 1,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '40px 40px 18px 18px',
                background: 'linear-gradient(160deg, rgba(201,169,110,0.12) 0%, rgba(11,37,69,0.7) 60%, rgba(201,169,110,0.06) 100%)',
                border: '1px solid rgba(201,169,110,0.2)',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 30px 80px rgba(7,24,48,0.5), inset 1px 0 0 rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: '24px',
              }}
            >
              {/* Cap */}
              <div
                style={{
                  position: 'absolute',
                  top: '-22px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '44px',
                  height: '22px',
                  borderRadius: '8px 8px 0 0',
                  background: 'linear-gradient(180deg, rgba(201,169,110,0.25), rgba(11,37,69,0.8))',
                  border: '1px solid rgba(201,169,110,0.15)',
                  borderBottom: 'none',
                }}
              />
              <div
                style={{
                  width: '1px',
                  height: '60px',
                  background: 'linear-gradient(to bottom, rgba(201,169,110,0.4), transparent)',
                  marginBottom: '8px',
                }}
              />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(201,169,110,0.5)', textTransform: 'uppercase', marginBottom: '4px' }}>
                MAISON8PURO
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', fontWeight: 300, letterSpacing: '0.1em', color: 'rgba(250,246,240,0.65)' }}>
                Conditioner
              </p>
            </div>
          </div>

          {/* Bottle B — Shampoo, center/front (tallest) */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              bottom: '20px',
              width: '115px',
              height: '380px',
              zIndex: 3,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '46px 46px 22px 22px',
                background: 'linear-gradient(160deg, rgba(201,169,110,0.18) 0%, rgba(11,37,69,0.65) 50%, rgba(212,118,59,0.08) 100%)',
                border: '1px solid rgba(201,169,110,0.3)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 40px 100px rgba(7,24,48,0.6), 0 0 60px rgba(201,169,110,0.08), inset 1px 0 0 rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: '28px',
              }}
            >
              {/* Cap */}
              <div
                style={{
                  position: 'absolute',
                  top: '-28px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '52px',
                  height: '28px',
                  borderRadius: '10px 10px 0 0',
                  background: 'linear-gradient(180deg, rgba(201,169,110,0.35), rgba(11,37,69,0.9))',
                  border: '1px solid rgba(201,169,110,0.2)',
                  borderBottom: 'none',
                }}
              />
              {/* Label area */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  width: '80%',
                }}
              >
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.42rem', letterSpacing: '0.35em', color: 'rgba(201,169,110,0.55)', textTransform: 'uppercase', marginBottom: '6px' }}>
                  MAISON
                </p>
                <div style={{ width: '30px', height: '1px', background: 'rgba(201,169,110,0.4)', margin: '0 auto 6px' }} />
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.4rem', fontWeight: 300, letterSpacing: '0.08em', color: 'rgba(250,246,240,0.85)' }}>
                  8PURO
                </p>
              </div>
              <div
                style={{
                  width: '1px',
                  height: '50px',
                  background: 'linear-gradient(to bottom, rgba(201,169,110,0.45), transparent)',
                  marginBottom: '8px',
                }}
              />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.5rem', letterSpacing: '0.3em', color: 'rgba(201,169,110,0.55)', textTransform: 'uppercase', marginBottom: '4px' }}>
                MAISON8PURO
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.95rem', fontWeight: 300, letterSpacing: '0.1em', color: 'rgba(250,246,240,0.8)' }}>
                Shampoo
              </p>
            </div>
          </div>

          {/* Bottle C — Maschera, right/back (jar-shaped) */}
          <div
            style={{
              position: 'absolute',
              right: '10px',
              bottom: '20px',
              width: '110px',
              height: '230px',
              transform: 'rotate(5deg)',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '28px 28px 14px 14px',
                background: 'linear-gradient(160deg, rgba(201,169,110,0.1) 0%, rgba(11,37,69,0.75) 60%, rgba(45,139,107,0.06) 100%)',
                border: '1px solid rgba(201,169,110,0.18)',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 25px 70px rgba(7,24,48,0.45), inset 1px 0 0 rgba(255,255,255,0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingBottom: '20px',
              }}
            >
              {/* Lid */}
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '80px',
                  height: '16px',
                  borderRadius: '6px 6px 0 0',
                  background: 'linear-gradient(180deg, rgba(201,169,110,0.2), rgba(11,37,69,0.85))',
                  border: '1px solid rgba(201,169,110,0.12)',
                  borderBottom: 'none',
                }}
              />
              <div
                style={{
                  width: '1px',
                  height: '40px',
                  background: 'linear-gradient(to bottom, rgba(201,169,110,0.35), transparent)',
                  marginBottom: '6px',
                }}
              />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.48rem', letterSpacing: '0.28em', color: 'rgba(201,169,110,0.45)', textTransform: 'uppercase', marginBottom: '4px' }}>
                MAISON8PURO
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', fontWeight: 300, letterSpacing: '0.08em', color: 'rgba(250,246,240,0.6)' }}>
                Maschera
              </p>
            </div>
          </div>

          {/* Glow beneath bottles */}
          <div
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '280px',
              height: '50px',
              background: 'radial-gradient(ellipse, rgba(201,169,110,0.2) 0%, transparent 70%)',
              filter: 'blur(12px)',
            }}
          />
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ bottom: '64px', animation: 'fade-in 0.8s ease 4s both' }}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.55rem',
            letterSpacing: '0.25em',
            color: 'rgba(201,169,110,0.4)',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '36px',
            background: 'linear-gradient(to bottom, rgba(201,169,110,0.5), transparent)',
            animation: 'fade-up 1.5s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── Product marquee strip ── */}
      <div
        className="absolute bottom-0 left-0 right-0 overflow-hidden"
        style={{
          height: '48px',
          borderTop: '1px solid rgba(201,169,110,0.12)',
          background: 'rgba(4,10,22,0.85)',
          backdropFilter: 'blur(12px)',
        }}
        aria-hidden="true"
      >
        <div className="marquee-track" style={{ height: '100%', alignItems: 'center' }}>
          {[1, 2].map((_, dupIdx) => (
            <div
              key={dupIdx}
              className="marquee-content"
              style={{ height: '100%', alignItems: 'center', display: 'flex' }}
            >
              {MARQUEE_ITEMS.map((item, i) => (
                <span
                  key={`${dupIdx}-${i}`}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.58rem',
                    fontWeight: 500,
                    letterSpacing: '0.28em',
                    color: i % 3 === 0 ? 'rgba(201,169,110,0.75)' : 'rgba(250,246,240,0.3)',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    padding: '0 28px',
                  }}
                >
                  {item}
                  {i < MARQUEE_ITEMS.length - 1 && (
                    <span style={{ color: 'rgba(201,169,110,0.3)', margin: '0 6px' }}>·</span>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
