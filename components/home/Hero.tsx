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

/** Farfalla — fedele all'illustrazione ink su Nectar Pomposity (swallowtail/papilio) */
function ButterflyMotif({ size = 160, opacity = 0.05 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 200 164" fill="none" aria-hidden="true">
      <g stroke="#C9A96E" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}>
        {/* Ala superiore sinistra — forma larga e arrotondata */}
        <path d="M 100,82 C 88,65 65,40 40,22 C 18,6 4,12 2,30 C 0,50 18,72 52,82 C 70,88 88,84 100,82"
          strokeWidth="1.0" fill="none"/>
        {/* Ala superiore destra */}
        <path d="M 100,82 C 112,65 135,40 160,22 C 182,6 196,12 198,30 C 200,50 182,72 148,82 C 130,88 112,84 100,82"
          strokeWidth="1.0" fill="none"/>
        {/* Ala inferiore sinistra — con coda swallowtail */}
        <path d="M 100,86 C 80,96 45,108 28,120 C 14,130 16,142 28,144 C 44,146 60,132 72,118 C 84,104 95,90 100,86"
          strokeWidth="1.0" fill="none"/>
        {/* Ala inferiore destra */}
        <path d="M 100,86 C 120,96 155,108 172,120 C 186,130 184,142 172,144 C 156,146 140,132 128,118 C 116,104 105,90 100,86"
          strokeWidth="1.0" fill="none"/>
        {/* Coda sinistra */}
        <path d="M 44,138 L 36,158 L 46,152" strokeWidth="0.7"/>
        {/* Coda destra */}
        <path d="M 156,138 L 164,158 L 154,152" strokeWidth="0.7"/>

        {/* Venature ala sup sx */}
        <path d="M 100,82 C 85,70 60,50 38,34"  strokeWidth="0.45"/>
        <path d="M 100,82 C 80,75 55,65 30,60"  strokeWidth="0.4"/>
        <path d="M 100,82 C 82,78 60,76 38,78"  strokeWidth="0.35"/>
        {/* Venature ala sup dx */}
        <path d="M 100,82 C 115,70 140,50 162,34"  strokeWidth="0.45"/>
        <path d="M 100,82 C 120,75 145,65 170,60"  strokeWidth="0.4"/>
        <path d="M 100,82 C 118,78 140,76 162,78"  strokeWidth="0.35"/>
        {/* Venature ala inf sx */}
        <path d="M 100,86 C 85,100 62,114 42,124" strokeWidth="0.4"/>
        <path d="M 100,86 C 88,102 70,116 52,128" strokeWidth="0.35"/>
        {/* Venature ala inf dx */}
        <path d="M 100,86 C 115,100 138,114 158,124" strokeWidth="0.4"/>
        <path d="M 100,86 C 112,102 130,116 148,128" strokeWidth="0.35"/>

        {/* Ocelli — cerchi decorativi sulle ali (caratteristica swallowtail) */}
        <circle cx="38" cy="46" r="7"   strokeWidth="0.7"/>
        <circle cx="38" cy="46" r="3.5" strokeWidth="0.5"/>
        <circle cx="162" cy="46" r="7"   strokeWidth="0.7"/>
        <circle cx="162" cy="46" r="3.5" strokeWidth="0.5"/>
        <circle cx="52"  cy="122" r="5"  strokeWidth="0.6"/>
        <circle cx="148" cy="122" r="5"  strokeWidth="0.6"/>

        {/* Macchie decorative */}
        <circle cx="22" cy="62"  r="2.5" fill="#C9A96E" strokeWidth="0"/>
        <circle cx="178" cy="62" r="2.5" fill="#C9A96E" strokeWidth="0"/>
        <circle cx="30"  cy="76" r="1.8" fill="#C9A96E" strokeWidth="0"/>
        <circle cx="170" cy="76" r="1.8" fill="#C9A96E" strokeWidth="0"/>

        {/* Corpo */}
        <ellipse cx="100" cy="82" rx="3.5" ry="24" strokeWidth="0.9"/>
        {/* Segmenti corpo */}
        <line x1="97" y1="72" x2="103" y2="72" strokeWidth="0.4"/>
        <line x1="97" y1="80" x2="103" y2="80" strokeWidth="0.4"/>
        <line x1="97" y1="88" x2="103" y2="88" strokeWidth="0.4"/>
        <line x1="97" y1="96" x2="103" y2="96" strokeWidth="0.4"/>

        {/* Antenne — curve eleganti con pallina */}
        <path d="M 98,59 C 92,46 84,36 78,28" strokeWidth="0.6"/>
        <path d="M 102,59 C 108,46 116,36 122,28" strokeWidth="0.6"/>
        <circle cx="76"  cy="26" r="2.5" strokeWidth="0.6"/>
        <circle cx="124" cy="26" r="2.5" strokeWidth="0.6"/>
      </g>
    </svg>
  )
}

/** Airone cenerino — fedele all'illustrazione ink su Plumage Pomposity */
function HeronMotif({ size = 140, opacity = 0.05 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" fill="none" aria-hidden="true">
      <g stroke="#C9A96E" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}>
        {/* Testa ovale */}
        <ellipse cx="54" cy="14" rx="8" ry="9" strokeWidth="0.9"/>
        {/* Becco lungo e appuntito */}
        <path d="M 60,11 L 84,9 L 62,16" strokeWidth="0.85" fill="none"/>
        {/* Ciuffo occipitale (caratteristica airone cenerino) */}
        <path d="M 48,10 C 42,5 36,2 32,4"  strokeWidth="0.6"/>
        <path d="M 47,13 C 40,9 34,8 30,10"  strokeWidth="0.5"/>
        {/* Occhio */}
        <circle cx="56" cy="12" r="2"   fill="#C9A96E" strokeWidth="0"/>
        <circle cx="56" cy="12" r="3.2" strokeWidth="0.5"/>

        {/* Collo lungo e curvo — postura caratteristica airone */}
        <path d="M 52,23 C 50,34 46,48 44,58 C 42,66 44,72 48,76"
          strokeWidth="0.85"/>
        {/* Lato destro collo */}
        <path d="M 58,23 C 57,34 54,48 52,58 C 50,66 52,72 56,76"
          strokeWidth="0.7"/>

        {/* Corpo ovale robusto */}
        <ellipse cx="60" cy="90" rx="22" ry="26" strokeWidth="0.9"/>

        {/* Ala ripiegata visibile — linea lunga sulla schiena */}
        <path d="M 46,76 C 38,78 30,84 28,92 C 26,102 32,112 46,114"
          strokeWidth="0.75"/>
        <path d="M 74,76 C 82,78 90,84 92,92 C 94,102 88,112 74,114"
          strokeWidth="0.75"/>

        {/* Piumaggio del petto — linee verticali caratteristiche */}
        <path d="M 52,76 L 50,98" strokeWidth="0.4"/>
        <path d="M 56,74 L 54,98" strokeWidth="0.4"/>
        <path d="M 60,74 L 58,98" strokeWidth="0.4"/>
        <path d="M 64,74 L 62,98" strokeWidth="0.4"/>
        <path d="M 68,76 L 66,98" strokeWidth="0.4"/>

        {/* Piumaggio ali */}
        <path d="M 40,84 C 36,90 34,98 36,106" strokeWidth="0.4"/>
        <path d="M 44,82 C 40,88 38,98 40,108" strokeWidth="0.4"/>
        <path d="M 80,84 C 84,90 86,98 84,106"  strokeWidth="0.4"/>
        <path d="M 76,82 C 80,88 82,98 80,108"  strokeWidth="0.4"/>

        {/* Piume decorative lunghe (lanceolate) sul petto */}
        <path d="M 56,98 C 52,108 50,118 52,126" strokeWidth="0.5"/>
        <path d="M 60,98 C 58,110 58,120 60,128" strokeWidth="0.5"/>
        <path d="M 64,98 C 66,108 68,118 66,126" strokeWidth="0.5"/>

        {/* Zampa sinistra */}
        <path d="M 52,114 L 50,132" strokeWidth="0.75"/>
        <path d="M 50,132 L 44,136 M 50,132 L 50,138 M 50,132 L 56,136"
          strokeWidth="0.65"/>
        {/* Zampa destra */}
        <path d="M 68,114 L 70,132" strokeWidth="0.75"/>
        <path d="M 70,132 L 64,136 M 70,132 L 70,138 M 70,132 L 76,136"
          strokeWidth="0.65"/>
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
