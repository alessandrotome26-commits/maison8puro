'use client'

import { useEffect, useState } from 'react'

export function IntroOverlay() {
  const [show, setShow] = useState(false)
  const [portal, setPortal] = useState(false)
  const [done, setDone] = useState(false)
  const [skipVisible, setSkipVisible] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('m8p_intro')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    sessionStorage.setItem('m8p_intro', '1')
    setShow(true)
    const t1 = setTimeout(() => setSkipVisible(true), 1500)
    const t2 = setTimeout(() => setPortal(true), 3100)
    const t3 = setTimeout(() => setDone(true), 4200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const skip = () => {
    setSkipVisible(false)
    setPortal(true)
    setTimeout(() => setDone(true), 1000)
  }

  if (!show || done) return null

  return (
    <>
      <style>{`
        @keyframes m8p-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes m8p-brand-in {
          from { opacity: 0; letter-spacing: 0.7em; }
          to   { opacity: 1; letter-spacing: 0.42em; }
        }
        @keyframes m8p-bottle-in {
          from { opacity: 0; transform: translateY(-40px) scale(0.85); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes m8p-squeeze {
          0%   { transform: scaleY(1) scaleX(1); }
          50%  { transform: scaleY(0.75) scaleX(1.18); }
          100% { transform: scaleY(0.82) scaleX(1.1); }
        }
        @keyframes m8p-drop-fall {
          0%   { transform: translateY(0) scale(1); opacity: 1; }
          75%  { transform: translateY(130px) scale(1); opacity: 1; }
          90%  { transform: translateY(138px) scale(0.4, 0.2); opacity: 0.4; }
          100% { transform: translateY(140px) scale(0); opacity: 0; }
        }
        @keyframes m8p-ripple {
          from { width: 0; height: 0; opacity: 0.7; border-width: 1.5px; }
          to   { width: 90px; height: 36px; opacity: 0; border-width: 0.5px; }
        }
        @keyframes m8p-splash-l {
          from { width: 0; opacity: 0; }
          to   { width: 28px; opacity: 0.5; }
        }
        @keyframes m8p-splash-r {
          from { width: 0; opacity: 0; }
          to   { width: 28px; opacity: 0.5; }
        }
        @keyframes m8p-skip-in {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .m8p-portal-closed {
          clip-path: circle(4% at 50% 78%);
          transition: clip-path 0.05s;
        }
        .m8p-portal-open {
          clip-path: circle(160% at 50% 78%);
          transition: clip-path 1.0s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

      {/* Base overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'linear-gradient(160deg, #FAFAF8 0%, #F5EEE6 55%, #EDE4D8 100%)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          animation: 'm8p-fade-in 0.5s ease both',
          pointerEvents: portal ? 'none' : 'all',
        }}
      >
        {/* Decorative 8 background */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'min(60vw, 600px)', fontWeight: 300, lineHeight: 1,
          color: 'rgba(11,37,69,0.032)', userSelect: 'none', pointerEvents: 'none',
          animation: 'm8p-fade-in 1.5s ease 0.5s both',
        }}>8</div>

        {/* Ambient gold orb */}
        <div style={{
          position: 'absolute', top: '-10%', right: '-8%',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 65%)',
          filter: 'blur(50px)',
          animation: 'blob-float-1 20s ease-in-out infinite',
        }} />

        {/* Brand name */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '0.6rem', letterSpacing: '0.42em', textTransform: 'uppercase',
          color: 'rgba(11,37,69,0.4)', marginBottom: '40px',
          animation: 'm8p-brand-in 1.0s cubic-bezier(0.22,1,0.36,1) 0.4s both',
        }}>
          maison8puro
        </p>

        {/* Bottle + drop container */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          {/* Bottle */}
          <div style={{
            animation: 'm8p-bottle-in 0.7s cubic-bezier(0.34,1.56,0.64,1) 1.1s both',
          }}>
            <div style={{
              animation: 'm8p-squeeze 0.4s cubic-bezier(0.25,0.46,0.45,0.94) 2.1s both',
              transformOrigin: 'bottom center',
            }}>
              <svg width="64" height="96" viewBox="0 0 52 76" fill="none" aria-hidden="true">
                {/* Cap */}
                <rect x="18" y="0" width="16" height="13" rx="3" fill="#C9A96E" opacity="0.8"/>
                {/* Neck */}
                <rect x="20" y="13" width="12" height="7" rx="2" fill="#C9A96E" opacity="0.35"/>
                {/* Body */}
                <rect x="8" y="20" width="36" height="52" rx="7"
                  fill="rgba(201,169,110,0.06)" stroke="#C9A96E" strokeWidth="1.2" opacity="0.85"/>
                {/* Inner liquid hint */}
                <rect x="12" y="26" width="9" height="30" rx="3" fill="#C9A96E" opacity="0.06"/>
                {/* 8 on bottle */}
                <text x="26" y="52" textAnchor="middle" fill="#C9A96E"
                  fontSize="14" fontFamily="'Cormorant Garamond',Georgia,serif"
                  opacity="0.45" fontWeight="300">8</text>
                {/* Label line */}
                <line x1="12" y1="63" x2="40" y2="63" stroke="#C9A96E" strokeWidth="0.5" opacity="0.2"/>
                {/* Brand text tiny */}
                <text x="26" y="70" textAnchor="middle" fill="#C9A96E"
                  fontSize="4" fontFamily="'DM Sans',sans-serif"
                  opacity="0.25" letterSpacing="2">MAISON</text>
              </svg>
            </div>
          </div>

          {/* Drop */}
          <div style={{
            position: 'absolute',
            top: '88px',
            left: '50%', transform: 'translateX(-50%)',
            width: '16px', height: '22px',
            background: 'linear-gradient(160deg, #C9A96E 0%, #ddb87a 100%)',
            borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
            boxShadow: '0 0 18px rgba(201,169,110,0.55), 0 0 40px rgba(201,169,110,0.2)',
            animation: 'm8p-drop-fall 0.6s cubic-bezier(0.55,0,1,0.45) 2.52s both',
            transformOrigin: 'top center',
          }} />

          {/* Ripple on impact */}
          <div style={{
            position: 'absolute',
            top: '228px',
            left: '50%', transform: 'translateX(-50%)',
            borderRadius: '50%',
            border: '1.5px solid rgba(201,169,110,0.5)',
            animation: 'm8p-ripple 0.7s ease 3.12s both',
          }} />

          {/* Splash left */}
          <div style={{
            position: 'absolute', top: '233px', right: 'calc(50% + 4px)',
            height: '2px',
            background: 'linear-gradient(to left, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash-l 0.35s ease 3.12s both',
            transformOrigin: 'right',
          }} />
          {/* Splash right */}
          <div style={{
            position: 'absolute', top: '233px', left: 'calc(50% + 4px)',
            height: '2px',
            background: 'linear-gradient(to right, #C9A96E, transparent)',
            borderRadius: '2px',
            animation: 'm8p-splash-r 0.35s ease 3.12s both',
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
              color: 'rgba(11,37,69,0.3)',
              animation: 'm8p-skip-in 0.5s ease both',
              transition: 'color 0.2s ease',
              padding: '8px',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(11,37,69,0.6)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(11,37,69,0.3)' }}
          >
            Skip →
          </button>
        )}
      </div>

      {/* Portal expansion layer — sits on top, expands from impact point */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, zIndex: 10000,
          background: 'linear-gradient(160deg, #FAFAF8 0%, #F5EEE6 55%, #EDE4D8 100%)',
          pointerEvents: 'none',
        }}
        className={portal ? 'm8p-portal-open' : 'm8p-portal-closed'}
      />
    </>
  )
}
