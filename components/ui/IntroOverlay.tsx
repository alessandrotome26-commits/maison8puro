'use client'

import { useEffect, useState } from 'react'

const THEME = {
  bg:          'linear-gradient(160deg, #0B2545 0%, #071830 100%)',
  bg8:         'rgba(201,169,110,0.04)',
  brand:       'rgba(201,169,110,0.55)',
  glow:        'rgba(201,169,110,0.08)',
  skipDefault: 'rgba(201,169,110,0.3)',
  skipHover:   'rgba(201,169,110,0.7)',
} as const

export function IntroOverlay() {
  const [show,        setShow]        = useState(false)
  const [portal,      setPortal]      = useState(false)
  const [done,        setDone]        = useState(false)
  const [skipVisible, setSkipVisible] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('m8p_intro')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    sessionStorage.setItem('m8p_intro', '1')
    setShow(true)
    const t1 = setTimeout(() => setSkipVisible(true), 1500)
    const t2 = setTimeout(() => setPortal(true),      3100)
    const t3 = setTimeout(() => setDone(true),        4200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const skip = () => {
    setSkipVisible(false)
    setPortal(true)
    setTimeout(() => setDone(true), 1100)
  }

  if (!show || done) return null

  return (
    <>
      <style>{`
        @keyframes m8p-fade-in   { from{opacity:0} to{opacity:1} }
        @keyframes m8p-brand-in  { from{opacity:0;letter-spacing:0.75em} to{opacity:1;letter-spacing:0.42em} }
        @keyframes m8p-bottle-in { from{opacity:0;transform:translateY(-48px) scale(0.8)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes m8p-squeeze   { 0%{transform:scaleY(1) scaleX(1)} 50%{transform:scaleY(0.74) scaleX(1.22)} 100%{transform:scaleY(0.81) scaleX(1.12)} }
        @keyframes m8p-drop-fall {
          0%   { transform:translateY(0) scaleY(1) scaleX(1); opacity:1 }
          70%  { transform:translateY(110px) scaleY(1.1) scaleX(0.9); opacity:1 }
          88%  { transform:translateY(118px) scaleY(0.3) scaleX(1.4); opacity:0.5 }
          100% { transform:translateY(120px) scaleY(0) scaleX(0); opacity:0 }
        }
        @keyframes m8p-ripple    { from{width:0;height:0;opacity:0.75} to{width:100px;height:40px;opacity:0} }
        @keyframes m8p-splash    { from{width:0;opacity:0} to{width:32px;opacity:0.45} }
        @keyframes m8p-skip-in   { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        .m8p-curtain-open   { clip-path:circle(160% at 50% 72%) }
        .m8p-curtain-closed { clip-path:circle(0%   at 50% 72%); transition:clip-path 1.05s cubic-bezier(0.4,0,0.2,1) }
      `}</style>

      <div
        aria-hidden="true"
        className={portal ? 'm8p-curtain-closed' : 'm8p-curtain-open'}
        style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: THEME.bg,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          animation: 'm8p-fade-in 0.45s ease both',
          pointerEvents: portal ? 'none' : 'all',
        }}
      >
        {/* 8 decorativo */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'min(62vw, 640px)', fontWeight: 300, lineHeight: 1,
          color: THEME.bg8, userSelect: 'none', pointerEvents: 'none',
          animation: 'm8p-fade-in 1.6s ease 0.5s both',
        }}>8</div>

        {/* Bagliore */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-10%', right: '-8%',
          width: '420px', height: '420px', borderRadius: '50%',
          background: `radial-gradient(circle, ${THEME.glow} 0%, transparent 65%)`,
          filter: 'blur(55px)',
        }} />

        {/* Brand */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.6rem', letterSpacing: '0.42em',
          textTransform: 'uppercase', color: THEME.brand,
          marginBottom: '40px',
          animation: 'm8p-brand-in 1.0s cubic-bezier(0.22,1,0.36,1) 0.4s both',
        }}>
          maison8puro
        </p>

        {/*
          Container a dimensioni fisse: 80px × 280px.
          Tutto posizionato in assoluto qui dentro → drop sempre centrato
          rispetto alla bottiglia, indipendentemente dal testo o dalla viewport.
        */}
        <div style={{ position: 'relative', width: '80px', height: '280px' }}>

          {/* Bottiglia — centrata orizzontalmente */}
          <div style={{
            position: 'absolute', top: 0, left: '50%',
            transform: 'translateX(-50%)',
            animation: 'm8p-bottle-in 0.75s cubic-bezier(0.34,1.56,0.64,1) 1.1s both',
          }}>
            <div style={{
              animation: 'm8p-squeeze 0.4s cubic-bezier(0.25,0.46,0.45,0.94) 2.1s both',
              transformOrigin: 'bottom center',
            }}>
              {/*
                viewBox 0 0 52 96.
                Il pump nozzle è centrato a x=26 (metà di 52).
                Renderizzato a 64px → scale = 64/52 = 1.23.
                Centro nozzle in px: 26 × 1.23 ≈ 32px dal bordo sinistro del SVG.
                Drop posizionato a left:50% del container (40px) - translateX(-50%)
                su container 80px → centro a 40px. SVG è centrato nello stesso modo.
                Tutto allineato.
              */}
              <svg width="64" height="96" viewBox="0 0 52 96" fill="none" aria-hidden="true">
                {/* Pump tube/nozzle che punta a destra */}
                <rect x="26" y="4" width="20" height="5" rx="2.5" fill="#C9A96E" opacity="0.65"/>
                {/* Pump head */}
                <rect x="16" y="2" width="18" height="16" rx="3" fill="#C9A96E" opacity="0.78"/>
                {/* Neck */}
                <rect x="19" y="18" width="14" height="8" rx="2" fill="#C9A96E" opacity="0.35"/>
                {/* Body */}
                <rect x="8" y="26" width="36" height="65" rx="7"
                  fill="rgba(201,169,110,0.05)" stroke="#C9A96E" strokeWidth="1.2" opacity="0.85"/>
                {/* Inner liquid */}
                <rect x="13" y="32" width="9" height="34" rx="3" fill="#C9A96E" opacity="0.05"/>
                {/* 8 */}
                <text x="26" y="65" textAnchor="middle" fill="#C9A96E"
                  fontSize="14" fontFamily="'Cormorant Garamond',Georgia,serif"
                  opacity="0.48" fontWeight="300">8</text>
                {/* Label line */}
                <line x1="12" y1="77" x2="40" y2="77" stroke="#C9A96E" strokeWidth="0.5" opacity="0.18"/>
                <text x="26" y="86" textAnchor="middle" fill="#C9A96E"
                  fontSize="4" fontFamily="'DM Sans',sans-serif"
                  opacity="0.25" letterSpacing="2">MAISON</text>
              </svg>
            </div>
          </div>

          {/* Goccia — esce dal pump nozzle (top della bottiglia), cade in basso */}
          {/* Il nozzle è a y≈10 nel SVG, scalato = 10*(96/96)=10px dal top del container */}
          <div style={{
            position: 'absolute',
            top: '8px',           /* all'altezza del pump nozzle */
            left: '50%',
            transform: 'translateX(-50%)',
            width: '14px', height: '18px',
            background: 'linear-gradient(160deg, #C9A96E 0%, #ddb87a 100%)',
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            boxShadow: '0 0 18px rgba(201,169,110,0.6), 0 0 40px rgba(201,169,110,0.2)',
            animation: 'm8p-drop-fall 0.65s cubic-bezier(0.55,0,1,0.45) 2.52s both',
            transformOrigin: 'top center',
          }} />

          {/* Ripple al punto d'impatto (bottom del container) */}
          <div style={{
            position: 'absolute',
            top: '234px', left: '50%', transform: 'translateX(-50%)',
            borderRadius: '50%',
            border: '1.5px solid rgba(201,169,110,0.55)',
            animation: 'm8p-ripple 0.75s ease 3.17s both',
          }} />

          {/* Splash sx */}
          <div style={{
            position: 'absolute', top: '239px', right: 'calc(50% + 5px)',
            height: '2px',
            background: 'linear-gradient(to left, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash 0.35s ease 3.17s both',
            transformOrigin: 'right',
          }} />
          {/* Splash dx */}
          <div style={{
            position: 'absolute', top: '239px', left: 'calc(50% + 5px)',
            height: '2px',
            background: 'linear-gradient(to right, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash 0.35s ease 3.17s both',
            transformOrigin: 'left',
          }} />
        </div>

        {/* Skip */}
        {skipVisible && (
          <button
            onClick={skip}
            style={{
              position: 'absolute', bottom: '32px', right: '40px',
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: THEME.skipDefault,
              animation: 'm8p-skip-in 0.5s ease both',
              transition: 'color 0.2s ease',
              padding: '8px',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = THEME.skipHover }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = THEME.skipDefault }}
          >
            Skip →
          </button>
        )}
      </div>
    </>
  )
}
