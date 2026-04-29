'use client'

const PRESS = ['Cosmoprof', 'Vogue Italia', 'Marie Claire', 'Grazia', 'Allure', 'WWD Beauty']
const items = [...PRESS, ...PRESS, ...PRESS]

export function PressStrip() {
  return (
    <div
      style={{
        background: '#FAF6F0',
        borderTop: '1px solid rgba(11,37,69,0.06)',
        borderBottom: '1px solid rgba(11,37,69,0.06)',
        height: '56px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
      aria-label="Come visto su"
    >
      {/* Label fisso */}
      <div
        style={{
          flexShrink: 0,
          paddingLeft: 'clamp(24px, 5%, 56px)',
          paddingRight: '24px',
          borderRight: '1px solid rgba(11,37,69,0.06)',
          marginRight: '32px',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.55rem',
            fontWeight: 500,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(11,37,69,0.3)',
          }}
        >
          Come visto su
        </span>
      </div>

      {/* Marquee */}
      <div style={{ flex: 1, overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}>
        <div
          className="press-marquee"
          style={{ display: 'flex', width: 'max-content', alignItems: 'center' }}
        >
          {items.map((name, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.9rem',
                  fontWeight: 400,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(11,37,69,0.22)',
                  padding: '0 28px',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(11,37,69,0.55)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(11,37,69,0.22)' }}
              >
                {name}
              </span>
              <span style={{ color: 'rgba(201,169,110,0.4)', fontSize: '0.5rem' }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .press-marquee {
          animation: press-scroll 30s linear infinite;
        }
        .press-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes press-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  )
}
