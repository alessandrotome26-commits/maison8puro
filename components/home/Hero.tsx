'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'

const EASE: [number,number,number,number] = [0.16, 1, 0.3, 1]

const PRODUCT_LINES = ['Linea Universale', 'Linea Rigenerante', 'Linea Idratante', 'Linea Pomposity']

const MARQUEE = [
  'Shampoo Purificante','Conditioner Nutriente','Maschera Rigenerante',
  'Olio Illuminante','Siero Anti-Crespo','Treatment Keratinico',
  'Nectar Pomposity','Plumage Pomposity','Infusion Universale',
  'Shampoo Purificante','Conditioner Nutriente','Maschera Rigenerante',
  'Olio Illuminante','Siero Anti-Crespo','Treatment Keratinico',
  'Nectar Pomposity','Plumage Pomposity','Infusion Universale',
]

function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div style={{ overflow: 'hidden', display: 'block' }}>
      <motion.div
        initial={{ y: '108%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/* ─── SVG motifs from the actual bottles ────────────────────────────────────── */

/** Sagoma bottiglia pump — fedele al flacone reale */
function BottleSilhouette({ width = 60, opacity = 0.045 }: { width?: number; opacity?: number }) {
  const h = width * 2.2
  return (
    <svg width={width} height={h} viewBox="0 0 52 115" fill="none" aria-hidden="true">
      {/* Pump nozzle orizzontale */}
      <rect x="26" y="5" width="22" height="6" rx="3" stroke="#C9A96E" strokeWidth="0.8" opacity={opacity * 20}/>
      {/* Pump head */}
      <rect x="17" y="2" width="18" height="18" rx="3.5" stroke="#C9A96E" strokeWidth="0.8" opacity={opacity * 20}/>
      {/* Neck */}
      <rect x="20" y="20" width="12" height="9" rx="2" stroke="#C9A96E" strokeWidth="0.7" opacity={opacity * 18}/>
      {/* Body */}
      <rect x="8" y="29" width="36" height="82" rx="8" stroke="#C9A96E" strokeWidth="0.9" opacity={opacity * 20}/>
      {/* Etichetta sottile */}
      <rect x="12" y="50" width="28" height="40" rx="2" stroke="#C9A96E" strokeWidth="0.4" opacity={opacity * 12}/>
      {/* 8 sull'etichetta */}
      <text x="26" y="75" textAnchor="middle" fill="#C9A96E"
        fontSize="16" fontFamily="'Cormorant Garamond',Georgia,serif"
        opacity={opacity * 14} fontWeight="300">8</text>
      {/* Linea label */}
      <line x1="15" y1="86" x2="37" y2="86" stroke="#C9A96E" strokeWidth="0.4" opacity={opacity * 10}/>
    </svg>
  )
}

/** Chandelier / gioiello art-déco — leitmotiv sulle bottiglie Rigenerante */
function ChandelierMotif({ size = 280, opacity = 0.055 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 280 200" fill="none" aria-hidden="true">
      <g stroke="#C9A96E" strokeLinecap="round" strokeLinejoin="round">
        {/* Arco superiore principale */}
        <path d="M 20,70 C 60,20 100,10 140,8 C 180,10 220,20 260,70"
          strokeWidth="0.9" opacity={opacity}/>

        {/* Arco interno decorativo */}
        <path d="M 55,65 C 80,40 110,30 140,28 C 170,30 200,40 225,65"
          strokeWidth="0.6" opacity={opacity * 0.8}/>

        {/* Catenella sinistra che drapa */}
        <path d="M 40,68 C 30,95 28,120 38,148 C 42,160 38,172 30,180"
          strokeWidth="0.7" opacity={opacity}/>
        {/* Catenella destra che drapa */}
        <path d="M 240,68 C 250,95 252,120 242,148 C 238,160 242,172 250,180"
          strokeWidth="0.7" opacity={opacity}/>

        {/* Catena interna sinistra */}
        <path d="M 80,60 C 72,85 70,110 78,135"
          strokeWidth="0.55" opacity={opacity * 0.75}/>
        {/* Catena interna destra */}
        <path d="M 200,60 C 208,85 210,110 202,135"
          strokeWidth="0.55" opacity={opacity * 0.75}/>

        {/* Catena centrale verticale */}
        <path d="M 140,8 L 140,120" strokeWidth="0.7" opacity={opacity}/>

        {/* Gemma centrale grande — teardrop */}
        <path d="M 140,120 C 140,135 130,148 140,158 C 150,148 140,135 140,120"
          strokeWidth="0.9" opacity={opacity}/>
        <ellipse cx="140" cy="160" rx="7" ry="11" strokeWidth="0.8" opacity={opacity}/>

        {/* Pendente sinistro — piccolo */}
        <path d="M 78,135 L 78,155 C 74,163 82,168 78,155" strokeWidth="0.6" opacity={opacity * 0.85}/>
        <ellipse cx="78" cy="168" rx="4.5" ry="7" strokeWidth="0.6" opacity={opacity * 0.85}/>

        {/* Pendente destro — piccolo */}
        <path d="M 202,135 L 202,155 C 198,163 206,168 202,155" strokeWidth="0.6" opacity={opacity * 0.85}/>
        <ellipse cx="202" cy="168" rx="4.5" ry="7" strokeWidth="0.6" opacity={opacity * 0.85}/>

        {/* Pendente estremo sx */}
        <path d="M 30,180 L 30,192" strokeWidth="0.5" opacity={opacity * 0.65}/>
        <ellipse cx="30" cy="197" rx="3.5" ry="5.5" strokeWidth="0.5" opacity={opacity * 0.65}/>

        {/* Pendente estremo dx */}
        <path d="M 250,180 L 250,192" strokeWidth="0.5" opacity={opacity * 0.65}/>
        <ellipse cx="250" cy="197" rx="3.5" ry="5.5" strokeWidth="0.5" opacity={opacity * 0.65}/>

        {/* Perline sulla catenella sinistra */}
        <circle cx="35" cy="88"  r="2"   fill="#C9A96E" opacity={opacity * 0.9}/>
        <circle cx="31" cy="108" r="1.8" fill="#C9A96E" opacity={opacity * 0.85}/>
        <circle cx="34" cy="130" r="1.8" fill="#C9A96E" opacity={opacity * 0.8}/>

        {/* Perline sulla catenella destra */}
        <circle cx="245" cy="88"  r="2"   fill="#C9A96E" opacity={opacity * 0.9}/>
        <circle cx="249" cy="108" r="1.8" fill="#C9A96E" opacity={opacity * 0.85}/>
        <circle cx="246" cy="130" r="1.8" fill="#C9A96E" opacity={opacity * 0.8}/>

        {/* Gemme sull'arco principale */}
        <circle cx="60"  cy="40" r="2.5" fill="#C9A96E" opacity={opacity * 0.95}/>
        <circle cx="140" cy="8"  r="3"   fill="#C9A96E" opacity={opacity}/>
        <circle cx="220" cy="40" r="2.5" fill="#C9A96E" opacity={opacity * 0.95}/>
        <circle cx="100" cy="22" r="1.8" fill="#C9A96E" opacity={opacity * 0.8}/>
        <circle cx="180" cy="22" r="1.8" fill="#C9A96E" opacity={opacity * 0.8}/>

        {/* Piccoli pendenti dall'arco */}
        <path d="M 60,40 L 60,58 C 56,65 64,68 60,58"  strokeWidth="0.5" opacity={opacity * 0.8}/>
        <path d="M 220,40 L 220,58 C 216,65 224,68 220,58" strokeWidth="0.5" opacity={opacity * 0.8}/>
        <path d="M 100,22 L 100,38 C 96,44 104,46 100,38"  strokeWidth="0.45" opacity={opacity * 0.7}/>
        <path d="M 180,22 L 180,38 C 176,44 184,46 180,38" strokeWidth="0.45" opacity={opacity * 0.7}/>
      </g>
    </svg>
  )
}

/** Farfalla — illustrazione linea Pomposity Nectar */
function ButterflyMotif({ size = 160, opacity = 0.04 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <g stroke="#C9A96E" strokeWidth="0.7" strokeLinecap="round" opacity={opacity}>
        {/* Ali superiori */}
        <path d="M 80,60 C 60,40 20,15 10,35 C 0,55 30,72 80,60"/>
        <path d="M 80,60 C 100,40 140,15 150,35 C 160,55 130,72 80,60"/>
        {/* Ali inferiori */}
        <path d="M 80,63 C 55,70 15,90 20,105 C 28,120 60,108 80,63"/>
        <path d="M 80,63 C 105,70 145,90 140,105 C 132,120 100,108 80,63"/>
        {/* Pattern ali sx superiore */}
        <path d="M 25,40 C 35,38 50,42 60,55" strokeWidth="0.4"/>
        <path d="M 18,50 C 32,50 48,52 62,58" strokeWidth="0.4"/>
        <circle cx="35" cy="42" r="4" strokeWidth="0.5"/>
        <circle cx="22" cy="52" r="2.5" strokeWidth="0.4"/>
        {/* Pattern ali dx superiore */}
        <path d="M 135,40 C 125,38 110,42 100,55" strokeWidth="0.4"/>
        <path d="M 142,50 C 128,50 112,52 98,58" strokeWidth="0.4"/>
        <circle cx="125" cy="42" r="4" strokeWidth="0.5"/>
        <circle cx="138" cy="52" r="2.5" strokeWidth="0.4"/>
        {/* Corpo */}
        <ellipse cx="80" cy="60" rx="3" ry="20" strokeWidth="0.8"/>
        {/* Antenne */}
        <path d="M 79,41 C 72,30 68,22 70,16" strokeWidth="0.5"/>
        <path d="M 81,41 C 88,30 92,22 90,16" strokeWidth="0.5"/>
        <circle cx="70" cy="16" r="2" strokeWidth="0.5"/>
        <circle cx="90" cy="16" r="2" strokeWidth="0.5"/>
      </g>
    </svg>
  )
}

/** Airone — illustrazione linea Pomposity Plumage */
function HeronMotif({ size = 140, opacity = 0.04 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 100 130" fill="none" aria-hidden="true">
      <g stroke="#C9A96E" strokeWidth="0.75" strokeLinecap="round" opacity={opacity}>
        {/* Testa e collo */}
        <ellipse cx="52" cy="18" rx="9" ry="10" strokeWidth="0.8"/>
        {/* Becco */}
        <path d="M 58,14 L 78,12 L 60,17"/>
        {/* Ciuffo testa */}
        <path d="M 48,10 C 44,4 40,1 38,3" strokeWidth="0.5"/>
        {/* Collo curvo elegante */}
        <path d="M 52,28 C 50,42 46,55 48,68"/>
        {/* Corpo */}
        <ellipse cx="55" cy="80" rx="20" ry="28" strokeWidth="0.8"/>
        {/* Ali piegate */}
        <path d="M 38,72 C 25,68 15,78 20,92 C 25,105 42,100 55,95" strokeWidth="0.6"/>
        <path d="M 72,72 C 85,68 95,78 90,92 C 85,105 68,100 55,95" strokeWidth="0.6"/>
        {/* Piumaggio dettaglio */}
        <path d="M 42,78 C 38,85 36,95 40,104"   strokeWidth="0.4"/>
        <path d="M 68,78 C 72,85 74,95 70,104"   strokeWidth="0.4"/>
        <path d="M 50,88 C 48,96 50,106 55,112"  strokeWidth="0.4"/>
        {/* Zampe */}
        <path d="M 50,108 L 48,128 M 48,128 L 42,130 M 48,128 L 52,130 M 48,128 L 50,132" strokeWidth="0.6"/>
        <path d="M 60,108 L 62,128 M 62,128 L 56,130 M 62,128 L 66,130 M 62,128 L 64,132" strokeWidth="0.6"/>
        {/* Occhio */}
        <circle cx="55" cy="15" r="2" fill="#C9A96E" opacity={opacity * 15}/>
      </g>
    </svg>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────────── */

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bg8Y      = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY  = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const chandelierY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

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
      {/* ── Background 8 con parallax ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute', right: '-60px', top: '50%',
          y: bg8Y, translateY: '-50%',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'min(68vw, 820px)', fontWeight: 300, lineHeight: 1,
          color: 'rgba(201,169,110,0.038)',
          pointerEvents: 'none', userSelect: 'none',
        }}
      >8</motion.div>

      {/* ── Orb ambientale ── */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-8%', right: '-5%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 65%)',
        filter: 'blur(60px)',
        animation: 'blob-float-1 22s ease-in-out infinite',
      }} />

      {/* ════════════════════════════════════════════════════════
          MOTIVI DELLE BOTTIGLIE — elementi grafici del brand
          Tutti a bassissima opacità, gold, non interattivi
          ════════════════════════════════════════════════════════ */}

      {/* Chandelier — leitmotiv Rigenerante, grande, centrato in alto */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute', top: '4%', left: '50%',
          transform: 'translateX(-50%)',
          y: chandelierY,
          pointerEvents: 'none',
          animation: 'fade-in 2s ease 1s both',
        }}
      >
        <ChandelierMotif size={340} opacity={0.048} />
      </motion.div>

      {/* Bottiglia sx — grande, sfumata */}
      <div aria-hidden="true" style={{
        position: 'absolute', left: '3%', bottom: '8%',
        pointerEvents: 'none',
        animation: 'fade-in 1.5s ease 1.2s both',
      }}>
        <BottleSilhouette width={52} opacity={0.038} />
      </div>

      {/* Bottiglia dx grande */}
      <div aria-hidden="true" style={{
        position: 'absolute', right: '14%', top: '12%',
        pointerEvents: 'none',
        animation: 'fade-in 1.5s ease 1.4s both',
      }}>
        <BottleSilhouette width={68} opacity={0.042} />
      </div>

      {/* Bottiglia dx piccola */}
      <div aria-hidden="true" style={{
        position: 'absolute', right: '6%', bottom: '15%',
        pointerEvents: 'none',
        animation: 'fade-in 1.5s ease 1.6s both',
      }}>
        <BottleSilhouette width={38} opacity={0.032} />
      </div>

      {/* Farfalla Pomposity — angolo in basso a dx */}
      <div aria-hidden="true" style={{
        position: 'absolute', right: '2%', bottom: '6%',
        pointerEvents: 'none',
        animation: 'fade-in 2s ease 1.8s both',
      }}>
        <ButterflyMotif size={140} opacity={0.05} />
      </div>

      {/* Airone Pomposity — angolo in alto a sx */}
      <div aria-hidden="true" style={{
        position: 'absolute', left: '7%', top: '8%',
        pointerEvents: 'none',
        animation: 'fade-in 2s ease 2.0s both',
      }}>
        <HeronMotif size={110} opacity={0.046} />
      </div>

      {/* ── Linee verticali decorative ── */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '5%', top: 0, bottom: 0, display: 'flex', gap: '16px', pointerEvents: 'none' }}>
        {[0, 1].map(i => (
          <motion.div
            key={i}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.15 }}
            style={{
              width: '1px', height: '100%',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(201,169,110,0.14) 25%, rgba(201,169,110,0.14) 75%, transparent 100%)',
              transformOrigin: 'top',
            }}
          />
        ))}
      </div>

      {/* ── Linee prodotto — destra ── */}
      <div style={{
        position: 'absolute', right: 'clamp(24px, 5%, 64px)', top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', zIndex: 2,
      }}>
        {PRODUCT_LINES.map((line, i) => (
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

      {/* ── Contenuto principale — ancorato in basso ── */}
      <motion.div
        style={{
          position: 'relative', zIndex: 10,
          flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: 'clamp(100px, 14vw, 160px) clamp(48px, 10%, 140px) 0',
          y: contentY,
        }}
      >
        {/* Barra editoriale */}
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
          <span style={{ fontFamily: "'DM Sans'", fontSize: '0.5rem', letterSpacing: '0.38em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.42)' }}>
            maison8puro — Haircare Italiano
          </span>
          <span style={{ fontFamily: "'DM Sans'", fontSize: '0.5rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.28)' }}>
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
                fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 600,
                letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none',
                transition: 'background 0.3s ease, box-shadow 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.background = '#ddb87a'; el.style.boxShadow = '0 10px 36px rgba(201,169,110,0.28)'; el.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.background = '#C9A96E'; el.style.boxShadow = 'none'; el.style.transform = 'none' }}
            >
              Scopri i Prodotti →
            </Link>
            <Link
              href="/trade"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '13px 28px',
                background: 'transparent', color: 'rgba(250,246,240,0.45)',
                fontFamily: "'DM Sans'", fontSize: '0.65rem', fontWeight: 400,
                letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none',
                border: '1px solid rgba(250,246,240,0.14)',
                transition: 'border-color 0.3s ease, color 0.3s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = 'rgba(201,169,110,0.4)'; el.style.color = '#C9A96E'; el.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = 'rgba(250,246,240,0.14)'; el.style.color = 'rgba(250,246,240,0.45)'; el.style.transform = 'none' }}
            >
              Trade / B2B
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Marquee ── */}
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
            <span key={i} style={{
              fontFamily: "'DM Sans'", fontSize: '0.55rem', fontWeight: 500,
              letterSpacing: '0.26em', textTransform: 'uppercase',
              color: i % 3 === 0 ? '#C9A96E' : 'rgba(250,246,240,0.22)',
              padding: '0 28px', whiteSpace: 'nowrap',
            }}>
              {item}
              {i < MARQUEE.length - 1 && <span style={{ color: 'rgba(201,169,110,0.18)', margin: '0 4px' }}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
