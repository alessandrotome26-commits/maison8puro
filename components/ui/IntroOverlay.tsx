'use client'

import { useEffect, useState } from 'react'

/**
 * Colori dell'intro sincronizzati con l'Hero corrente.
 * dark  = Hero navy  (#071830 → #0B2545)
 * light = Hero crema (#FAFAF8 → #F5EEE6)  ← prossima versione
 */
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
        @keyframes m8p-fade-in     { from{opacity:0} to{opacity:1} }
        @keyframes m8p-brand-in    { from{opacity:0;letter-spacing:0.75em} to{opacity:1;letter-spacing:0.42em} }
        @keyframes m8p-bottle-in   { from{opacity:0;transform:translateY(-44px) scale(0.82)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes m8p-squeeze     { 0%{transform:scaleY(1) scaleX(1)} 50%{transform:scaleY(0.74) scaleX(1.2)} 100%{transform:scaleY(0.81) scaleX(1.11)} }
        @keyframes m8p-drop-fall   { 0%{transform:translateY(0) scale(1);opacity:1} 75%{transform:translateY(130px) scale(1);opacity:1} 92%{transform:translateY(139px) scale(0.35,0.18);opacity:0.35} 100%{transform:translateY(140px) scale(0);opacity:0} }
        @keyframes m8p-ripple      { from{width:0;height:0;opacity:0.75;border-width:1.5px} to{width:96px;height:38px;opacity:0;border-width:0.4px} }
        @keyframes m8p-splash-side { from{width:0;opacity:0} to{width:30px;opacity:0.5} }
        @keyframes m8p-skip-in     { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }

        /* Il sipario scherma tutto lo schermo, poi si ritrae nel punto d'impatto */
        .m8p-curtain-open   { clip-path: circle(160% at 50% 78%); transition: none; }
        .m8p-curtain-closed { clip-path: circle(0%   at 50% 78%); transition: clip-path 1.05s cubic-bezier(0.4,0,0.2,1); }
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

        {/* Bagliore ambientale */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-10%', right: '-8%',
          width: '420px', height: '420px', borderRadius: '50%',
          background: `radial-gradient(circle, ${THEME.glow} 0%, transparent 65%)`,
          filter: 'blur(55px)',
          animation: 'blob-float-1 22s ease-in-out infinite',
        }} />

        {/* Brand name */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.6rem', letterSpacing: '0.42em',
          textTransform: 'uppercase', color: THEME.brand,
          marginBottom: '44px',
          animation: 'm8p-brand-in 1.0s cubic-bezier(0.22,1,0.36,1) 0.4s both',
        }}>
          maison8puro
        </p>

        {/* Bottiglia + goccia */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          {/* Bottiglia */}
          <div style={{ animation: 'm8p-bottle-in 0.75s cubic-bezier(0.34,1.56,0.64,1) 1.1s both' }}>
            <div style={{
              animation: 'm8p-squeeze 0.4s cubic-bezier(0.25,0.46,0.45,0.94) 2.1s both',
              transformOrigin: 'bottom center',
            }}>
              <svg width="64" height="96" viewBox="0 0 52 76" fill="none" aria-hidden="true">
                <rect x="18" y="0"  width="16" height="13" rx="3"  fill="#C9A96E" opacity="0.82"/>
                <rect x="20" y="13" width="12" height="7"  rx="2"  fill="#C9A96E" opacity="0.38"/>
                <rect x="8"  y="20" width="36" height="52" rx="7"
                  fill="rgba(201,169,110,0.06)" stroke="#C9A96E" strokeWidth="1.2" opacity="0.88"/>
                <rect x="12" y="26" width="9"  height="30" rx="3"  fill="#C9A96E" opacity="0.05"/>
                <text x="26" y="52" textAnchor="middle" fill="#C9A96E"
                  fontSize="14" fontFamily="'Cormorant Garamond',Georgia,serif"
                  opacity="0.5" fontWeight="300">8</text>
                <line x1="12" y1="63" x2="40" y2="63" stroke="#C9A96E" strokeWidth="0.5" opacity="0.2"/>
                <text x="26" y="70" textAnchor="middle" fill="#C9A96E"
                  fontSize="4" fontFamily="'DM Sans',sans-serif"
                  opacity="0.28" letterSpacing="2">MAISON</text>
              </svg>
            </div>
          </div>

          {/* Goccia */}
          <div style={{
            position: 'absolute', top: '88px',
            left: '50%', transform: 'translateX(-50%)',
            width: '17px', height: '22px',
            background: 'linear-gradient(160deg, #C9A96E 0%, #ddb87a 100%)',
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            boxShadow: '0 0 22px rgba(201,169,110,0.65), 0 0 50px rgba(201,169,110,0.25)',
            animation: 'm8p-drop-fall 0.62s cubic-bezier(0.55,0,1,0.45) 2.52s both',
            transformOrigin: 'top center',
          }} />

          {/* Ripple impatto */}
          <div style={{
            position: 'absolute', top: '228px',
            left: '50%', transform: 'translateX(-50%)',
            borderRadius: '50%',
            border: '1.5px solid rgba(201,169,110,0.55)',
            animation: 'm8p-ripple 0.7s ease 3.14s both',
          }} />

          {/* Splash sx */}
          <div style={{
            position: 'absolute', top: '233px', right: 'calc(50% + 5px)',
            height: '2px',
            background: 'linear-gradient(to left, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash-side 0.35s ease 3.14s both',
            transformOrigin: 'right',
          }} />
          {/* Splash dx */}
          <div style={{
            position: 'absolute', top: '233px', left: 'calc(50% + 5px)',
            height: '2px',
            background: 'linear-gradient(to right, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash-side 0.35s ease 3.14s both',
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
