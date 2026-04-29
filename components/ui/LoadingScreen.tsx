'use client'

import { useEffect, useState } from 'react'

const PATH_LEN = 600 // safely larger than either SVG path length

export function LoadingScreen() {
  const [phase, setPhase] = useState<'in' | 'exit'>('in')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 1900)
    const t2 = setTimeout(() => setVisible(false), 2600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #071830 0%, #0B2545 60%, #1A3A6B 100%)',
        transition: phase === 'exit'
          ? 'opacity 0.7s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)'
          : 'none',
        opacity: phase === 'exit' ? 0 : 1,
        transform: phase === 'exit' ? 'translateY(-4px) scale(1.02)' : 'none',
        pointerEvents: phase === 'exit' ? 'none' : 'all',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute"
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
          opacity: 0.7,
        }}
      />

      <svg
        viewBox="0 0 100 200"
        width="80"
        height="160"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Top loop — drawn via CSS, no JS DOM manipulation */}
        <path
          d="M 50,10 C 80,10 95,28 95,48 C 95,68 80,87 50,93 C 20,87 5,68 5,48 C 5,28 20,10 50,10 Z"
          stroke="#C9A96E"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray={PATH_LEN}
          strokeDashoffset={PATH_LEN}
          style={{ animation: 'draw-8-loop 1.0s cubic-bezier(0.22,1,0.36,1) 0.15s forwards' }}
        />
        {/* Bottom loop */}
        <path
          d="M 50,93 C 80,99 95,118 95,138 C 95,158 80,192 50,192 C 20,192 5,158 5,138 C 5,118 20,99 50,93 Z"
          stroke="#C9A96E"
          strokeWidth="2.5"
          fill="none"
          opacity="0.75"
          strokeDasharray={PATH_LEN}
          strokeDashoffset={PATH_LEN}
          style={{ animation: 'draw-8-loop 1.0s cubic-bezier(0.22,1,0.36,1) 0.4s forwards' }}
        />
        {/* Center node */}
        <circle
          cx="50"
          cy="93"
          r="2"
          fill="#C9A96E"
          style={{ animation: 'fade-in 0.3s ease 1.4s both' }}
        />
      </svg>

      {/* Brand name */}
      <div
        className="absolute bottom-[35%] text-center"
        style={{ animation: 'fade-in 0.6s ease 1.5s both' }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '0.6rem',
            letterSpacing: '0.4em',
            color: 'rgba(201,169,110,0.7)',
            textTransform: 'uppercase',
          }}
        >
          Maison8Puro
        </p>
      </div>
    </div>
  )
}
