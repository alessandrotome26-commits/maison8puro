'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { content } from '@/lib/content'

const c = content.it.hero

const MARQUEE = [
  'Shampoo Purificante', 'Conditioner Nutriente', 'Maschera Rigenerante',
  'Olio Illuminante', 'Siero Anti-Crespo', 'Treatment Keratinico',
  'Nectar Pomposity', 'Plumage Pomposity', 'Infusion Universale',
]

interface Strand {
  x: number
  cp1x: number; cp1y: number
  cp2x: number; cp2y: number
  ex: number
  phase: number; speed: number; amp: number
  opacity: number; width: number; isGold: boolean
  vx1: number; vy1: number; vx2: number; vy2: number
}

function initHairCanvas(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d')!
  let W = 0, H = 0
  const mouse = { x: -9999, y: -9999 }
  let strands: Strand[] = []
  let t = 0, animId = 0

  function resize() {
    W = canvas.width = canvas.offsetWidth
    H = canvas.height = canvas.offsetHeight
    buildStrands()
  }

  function buildStrands() {
    strands = []
    const count = Math.min(Math.floor(W / 18), 80)
    for (let i = 0; i < count; i++) {
      const x = (i / count) * W + (Math.random() - 0.5) * 22
      strands.push({
        x,
        cp1x: x, cp1y: H * 0.28,
        cp2x: x, cp2y: H * 0.62,
        ex: x,
        phase: Math.random() * Math.PI * 2,
        speed: 0.00035 + Math.random() * 0.00035,
        amp: 18 + Math.random() * 42,
        opacity: 0.035 + Math.random() * 0.085,
        width: 0.4 + Math.random() * 1.1,
        isGold: Math.random() > 0.68,
        vx1: 0, vy1: 0, vx2: 0, vy2: 0,
      })
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H)
    t++

    for (const s of strands) {
      const sway  = Math.sin(t * s.speed + s.phase) * s.amp
      const sway2 = Math.sin(t * s.speed * 1.45 + s.phase + 1.3) * s.amp * 0.45

      let tx1 = s.x + sway  * 0.55, ty1 = H * 0.28
      let tx2 = s.x + sway2 * 0.72, ty2 = H * 0.63
      const tex = s.x + sway * 0.38

      // Mouse repulsion — spring applied to both control points
      const R = 140, F = 70
      for (const [mx, my, fac] of [[tx1, ty1, 1], [tx2, ty2, 0.65]] as [number,number,number][]) {
        const dx = mx - mouse.x, dy = my - mouse.y
        const d  = Math.hypot(dx, dy)
        if (d < R && d > 0) {
          const push = (1 - d / R) * F * fac
          if (mx === tx1) { tx1 += (dx / d) * push; ty1 += (dy / d) * push * 0.25 }
          else            { tx2 += (dx / d) * push; ty2 += (dy / d) * push * 0.25 }
        }
      }

      // Spring physics
      const SP = 0.11, DMP = 0.74
      s.vx1 = (s.vx1 + (tx1 - s.cp1x) * SP) * DMP
      s.vy1 = (s.vy1 + (ty1 - s.cp1y) * SP) * DMP
      s.vx2 = (s.vx2 + (tx2 - s.cp2x) * SP) * DMP
      s.vy2 = (s.vy2 + (ty2 - s.cp2y) * SP) * DMP
      s.cp1x += s.vx1; s.cp1y += s.vy1
      s.cp2x += s.vx2; s.cp2y += s.vy2
      s.ex = tex

      ctx.beginPath()
      ctx.moveTo(s.x, 0)
      ctx.bezierCurveTo(s.cp1x, s.cp1y, s.cp2x, s.cp2y, s.ex, H)
      ctx.strokeStyle = s.isGold ? '#C9A96E' : '#0B2545'
      ctx.globalAlpha  = s.opacity
      ctx.lineWidth    = s.width
      ctx.lineCap      = 'round'
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    animId = requestAnimationFrame(draw)
  }

  const onMouse = (e: MouseEvent) => {
    const r = canvas.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
  }
  const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

  window.addEventListener('mousemove', onMouse)
  canvas.addEventListener('mouseleave', onLeave)
  window.addEventListener('resize', resize)
  resize()
  draw()

  return () => {
    cancelAnimationFrame(animId)
    window.removeEventListener('mousemove', onMouse)
    canvas.removeEventListener('mouseleave', onLeave)
    window.removeEventListener('resize', resize)
  }
}

// Magnetic button hook — cursor attracts button slightly
function useMagnetic(ref: React.RefObject<HTMLElement | null>, strength = 0.35) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width  / 2)
      const dy = e.clientY - (r.top  + r.height / 2)
      const dist = Math.hypot(dx, dy)
      if (dist < 120) {
        el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
      } else {
        el.style.transform = ''
      }
    }
    const onLeave = () => { el.style.transform = '' }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])
}

export function Hero() {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const btn1Ref    = useRef<HTMLAnchorElement>(null)
  const btn2Ref    = useRef<HTMLAnchorElement>(null)

  useMagnetic(btn1Ref, 0.32)
  useMagnetic(btn2Ref, 0.28)

  useEffect(() => {
    if (canvasRef.current) return initHairCanvas(canvasRef.current)
  }, [])

  const marqueeItems = [...MARQUEE, ...MARQUEE]

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100dvh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(160deg, #FAFAF8 0%, #F5EEE6 55%, #FAF6F2 100%)',
      }}
    >
      {/* ── Interactive hair canvas ── */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />

      {/* ── Soft gold orb top-right ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', top: '-8%', right: '-6%',
          width: '560px', height: '560px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.09) 0%, transparent 65%)',
          filter: 'blur(50px)',
          animation: 'blob-float-1 22s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      {/* ── Soft navy orb bottom-left ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: '5%', left: '-8%',
          width: '420px', height: '420px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(11,37,69,0.05) 0%, transparent 65%)',
          filter: 'blur(60px)',
          animation: 'blob-float-2 28s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* ── Big decorative 8 ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', right: '-50px', top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'min(58vw, 680px)',
          fontWeight: 300, lineHeight: 1,
          color: 'rgba(11,37,69,0.038)',
          pointerEvents: 'none', userSelect: 'none',
          animation: 'fade-in 2s ease 3.2s both',
        }}
      >
        8
      </div>

      {/* ── Vertical gold line — left accent ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', left: '5%', top: '20%', bottom: '20%',
          width: '1px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(201,169,110,0.3) 30%, rgba(201,169,110,0.3) 70%, transparent 100%)',
          animation: 'fade-in 1.2s ease 3.5s both',
        }}
      />

      {/* ── Main content ── */}
      <div
        style={{
          position: 'relative', zIndex: 10,
          width: '100%', maxWidth: '1440px',
          margin: '0 auto',
          padding: 'clamp(120px, 15vw, 160px) clamp(32px, 8%, 96px) clamp(80px, 10vw, 120px)',
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            marginBottom: '28px',
            animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 2.6s both',
          }}
        >
          <div style={{ width: '20px', height: '1px', background: '#C9A96E', opacity: 0.9 }} />
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.6rem',
            fontWeight: 500, letterSpacing: '0.32em',
            color: '#C9A96E', textTransform: 'uppercase',
          }}>
            {c.badge}
          </span>
        </div>

        {/* Headline — line-by-line clip reveal */}
        <h1
          aria-label={`${c.tagline} ${c.tagline2} ${c.tagline3}`}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(4rem, 9.5vw, 8.5rem)',
            fontWeight: 300, lineHeight: 0.9,
            letterSpacing: '-0.025em',
            margin: '0 0 32px',
          }}
        >
          {[
            { text: c.tagline,  delay: '2.7s', style: { color: '#0B2545' } },
            { text: c.tagline2, delay: '2.85s', style: { color: '#0B2545' } },
            { text: c.tagline3, delay: '3.0s',  style: { color: '#C9A96E', fontStyle: 'italic' } },
          ].map(({ text, delay, style }, i) => (
            <span key={i} style={{ display: 'block', overflow: 'hidden', lineHeight: '1.05' }}>
              <span
                style={{
                  display: 'block',
                  animation: `slideUp 0.9s cubic-bezier(0.16,1,0.3,1) ${delay} both`,
                  ...style,
                }}
              >
                {text}
              </span>
            </span>
          ))}
        </h1>

        {/* Divider line */}
        <div
          style={{
            width: '48px', height: '1px',
            background: 'linear-gradient(90deg, #C9A96E, transparent)',
            marginBottom: '24px',
            animation: 'fade-in 1s ease 3.2s both',
          }}
        />

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
            fontWeight: 300, lineHeight: 1.75,
            color: 'rgba(11,37,69,0.5)',
            maxWidth: '46ch',
            marginBottom: '44px',
            animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 3.3s both',
          }}
        >
          {c.subtitle}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex', flexWrap: 'wrap', gap: '16px',
            animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 3.5s both',
          }}
        >
          <Link
            ref={btn1Ref}
            href="/prodotti"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '15px 36px',
              background: '#0B2545',
              color: '#FAFAF8',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.68rem', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.3s ease, box-shadow 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#1A3A6B'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(11,37,69,0.2)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#0B2545'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {c.cta}
            <span style={{ fontSize: '1rem' }}>→</span>
          </Link>

          <Link
            ref={btn2Ref}
            href="/trade"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 32px',
              background: 'transparent',
              color: 'rgba(11,37,69,0.65)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.68rem', fontWeight: 400,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1px solid rgba(11,37,69,0.2)',
              transition: 'border-color 0.3s ease, color 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#C9A96E'
              e.currentTarget.style.color = '#C9A96E'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(11,37,69,0.2)'
              e.currentTarget.style.color = 'rgba(11,37,69,0.65)'
            }}
          >
            {c.ctaSecondary}
          </Link>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex', gap: '48px', marginTop: '72px',
            animation: 'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 3.8s both',
          }}
        >
          {[
            { n: '100%', label: 'Ingredienti naturali' },
            { n: '0',    label: 'SLES · Parabeni · Siliconi' },
            { n: '4',    label: 'Linee di trattamento' },
          ].map(({ n, label }) => (
            <div key={label}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                fontWeight: 300, color: '#0B2545', lineHeight: 1,
                marginBottom: '4px',
              }}>
                {n}
              </p>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.65rem', fontWeight: 400,
                letterSpacing: '0.08em',
                color: 'rgba(11,37,69,0.4)',
              }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: '60px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          animation: 'fade-in 1s ease 4.2s both',
        }}
      >
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.55rem', letterSpacing: '0.28em',
          color: 'rgba(11,37,69,0.3)', textTransform: 'uppercase',
        }}>
          Scroll
        </span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, rgba(11,37,69,0.4), transparent)',
          animation: 'scrollPulse 2s ease-in-out infinite',
        }} />
      </div>

      {/* ── Marquee strip ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '44px',
          borderTop: '1px solid rgba(11,37,69,0.08)',
          background: 'rgba(245,238,230,0.85)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="marquee-track" style={{ display: 'flex', alignItems: 'center' }}>
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.58rem', fontWeight: 500,
                letterSpacing: '0.26em', textTransform: 'uppercase',
                color: i % 3 === 0 ? '#C9A96E' : 'rgba(11,37,69,0.35)',
                padding: '0 28px',
                whiteSpace: 'nowrap',
              }}
            >
              {item}
              {i < marqueeItems.length - 1 && (
                <span style={{ color: 'rgba(201,169,110,0.3)', margin: '0 4px' }}>·</span>
              )}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(105%); }
          to   { transform: translateY(0); }
        }
        @keyframes scrollPulse {
          0%, 100% { transform: scaleY(1); opacity: 0.5; }
          50%       { transform: scaleY(0.55); opacity: 0.2; }
        }
      `}</style>
    </section>
  )
}
