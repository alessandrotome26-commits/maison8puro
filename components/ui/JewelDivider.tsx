'use client'

export function JewelDivider() {
  return (
    <div style={{ width: '100%', overflow: 'visible', lineHeight: 0, position: 'relative', zIndex: 5 }}>
      <style>{`
        @keyframes jd-twinkle {
          0%, 100% { opacity: 0.72; filter: brightness(0.9); }
          50%       { opacity: 1;    filter: brightness(1.25); }
        }
        .jd-g1 { animation: jd-twinkle 3.1s ease-in-out infinite 0.0s }
        .jd-g2 { animation: jd-twinkle 2.8s ease-in-out infinite 0.6s }
        .jd-g3 { animation: jd-twinkle 3.4s ease-in-out infinite 1.2s }
        .jd-g4 { animation: jd-twinkle 2.6s ease-in-out infinite 0.4s }
        .jd-g5 { animation: jd-twinkle 3.0s ease-in-out infinite 1.0s }
        .jd-g6 { animation: jd-twinkle 3.3s ease-in-out infinite 0.2s }
        .jd-g7 { animation: jd-twinkle 2.9s ease-in-out infinite 0.8s }
        .jd-g8 { animation: jd-twinkle 3.2s ease-in-out infinite 1.4s }
      `}</style>

      <svg
        viewBox="0 0 1000 148"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {/* Gem principale rosa */}
          <radialGradient id="jd-gem-main" cx="35%" cy="28%" r="68%">
            <stop offset="0%"   stopColor="#FFFFFF" stopOpacity="0.95"/>
            <stop offset="25%"  stopColor="#F5D0E2" stopOpacity="1"/>
            <stop offset="60%"  stopColor="#E8B4C8" stopOpacity="1"/>
            <stop offset="100%" stopColor="#C07898" stopOpacity="1"/>
          </radialGradient>

          {/* Gem piccola */}
          <radialGradient id="jd-gem-small" cx="30%" cy="25%" r="70%">
            <stop offset="0%"   stopColor="#FFFFFF"  stopOpacity="1"/>
            <stop offset="35%"  stopColor="#F8E0EC"  stopOpacity="1"/>
            <stop offset="100%" stopColor="#D4A0B8"  stopOpacity="1"/>
          </radialGradient>

          {/* Gem centrale — più brillante */}
          <radialGradient id="jd-gem-center" cx="33%" cy="26%" r="66%">
            <stop offset="0%"   stopColor="#FFFFFF"  stopOpacity="1"/>
            <stop offset="20%"  stopColor="#FFE8F2"  stopOpacity="1"/>
            <stop offset="50%"  stopColor="#EAB8CC"  stopOpacity="1"/>
            <stop offset="85%"  stopColor="#C87898"  stopOpacity="1"/>
            <stop offset="100%" stopColor="#A05878"  stopOpacity="1"/>
          </radialGradient>

          {/* Catena argento */}
          <linearGradient id="jd-chain" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#C8B8C4" stopOpacity="0.5"/>
            <stop offset="50%"  stopColor="#E0D0DA" stopOpacity="0.85"/>
            <stop offset="100%" stopColor="#C8B8C4" stopOpacity="0.5"/>
          </linearGradient>

          <filter id="jd-glow">
            <feGaussianBlur stdDeviation="2.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* ── Catena festoon principale ─────────────────────────────── */}
        {/* Arco gentile che va da sx a dx, con il punto più basso al centro */}
        <path
          d="M 0,58 C 120,48 240,40 340,38 C 420,36 460,35 500,34 C 540,35 580,36 660,38 C 760,40 880,48 1000,58"
          stroke="url(#jd-chain)" strokeWidth="1.2" strokeLinecap="round"
        />

        {/* Link della catena — piccoli cerchi */}
        {[80,160,240,310,380,440,500,560,620,690,760,840,920].map((x, i) => {
          const t = x / 1000
          const y = 34 + 24 * (t < 0.5 ? (0.5 - t) * 2 : (t - 0.5) * 2)
          return (
            <circle key={i} cx={x} cy={y} r="1.6"
              fill="#D8C8D4" opacity="0.65"/>
          )
        })}

        {/* ── PENDANT 1 — estremo sinistro (piccolo, teardrop) ─────── */}
        <g className="jd-g1" filter="url(#jd-glow)">
          {/* Catenella verticale */}
          <line x1="158" y1="42" x2="158" y2="82" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.7"/>
          <circle cx="158" cy="42" r="3.5" fill="url(#jd-gem-small)"/>
          {/* Teardrop gem */}
          <path d="M 158,82 C 150,87 148,96 152,105 C 156,114 163,114 167,105 C 171,96 169,87 158,82 Z"
            fill="url(#jd-gem-main)"/>
          {/* Highlight */}
          <ellipse cx="155" cy="91" rx="2.8" ry="4.5" fill="white" opacity="0.55"
            transform="rotate(-18 155 91)"/>
        </g>

        {/* ── Piccola gemma accent tra pendant 1 e 2 ────────────────── */}
        <g className="jd-g6">
          <line x1="252" y1="39" x2="252" y2="60" stroke="#D4C5D0" strokeWidth="0.7" opacity="0.6"/>
          <ellipse cx="252" cy="68" rx="7" ry="9" fill="url(#jd-gem-small)"/>
          <ellipse cx="249" cy="64" rx="2.2" ry="3.2" fill="white" opacity="0.55"/>
        </g>

        {/* ── PENDANT 2 — sinistra centro (medio, ovale) ────────────── */}
        <g className="jd-g2" filter="url(#jd-glow)">
          <line x1="340" y1="37" x2="340" y2="76" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.7"/>
          <circle cx="340" cy="37" r="5" fill="url(#jd-gem-main)"/>
          {/* Ovale */}
          <ellipse cx="340" cy="94" rx="12" ry="15" fill="url(#jd-gem-main)"/>
          {/* Faccette */}
          <line x1="340" y1="79" x2="340" y2="109" stroke="white" strokeWidth="0.5" opacity="0.55"/>
          <line x1="328" y1="94" x2="352" y2="94" stroke="white" strokeWidth="0.4" opacity="0.45"/>
          <line x1="331" y1="83" x2="349" y2="105" stroke="white" strokeWidth="0.3" opacity="0.3"/>
          <line x1="349" y1="83" x2="331" y2="105" stroke="white" strokeWidth="0.3" opacity="0.3"/>
          <ellipse cx="335" cy="86" rx="3.8" ry="5.5" fill="white" opacity="0.4"
            transform="rotate(-20 335 86)"/>
        </g>

        {/* ── PENDANT 3 — CENTER (il più grande, con teardrop extra) ── */}
        <g className="jd-g3" filter="url(#jd-glow)">
          {/* Doppia catenella */}
          <line x1="496" y1="34" x2="493" y2="68" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.65"/>
          <line x1="504" y1="34" x2="507" y2="68" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.65"/>
          {/* Gemma connettore */}
          <circle cx="500" cy="34" r="6" fill="url(#jd-gem-center)"/>
          {/* Ovale grande */}
          <ellipse cx="500" cy="97" rx="17" ry="21" fill="url(#jd-gem-center)"/>
          {/* Faccette dettagliate */}
          <line x1="500" y1="76" x2="500" y2="118" stroke="white" strokeWidth="0.55" opacity="0.6"/>
          <line x1="483" y1="97" x2="517" y2="97" stroke="white" strokeWidth="0.5"  opacity="0.55"/>
          <line x1="488" y1="82" x2="512" y2="112" stroke="white" strokeWidth="0.35" opacity="0.35"/>
          <line x1="512" y1="82" x2="488" y2="112" stroke="white" strokeWidth="0.35" opacity="0.35"/>
          <line x1="489" y1="108" x2="500" y2="76"  stroke="white" strokeWidth="0.25" opacity="0.25"/>
          <line x1="511" y1="108" x2="500" y2="76"  stroke="white" strokeWidth="0.25" opacity="0.25"/>
          {/* Highlights */}
          <ellipse cx="492" cy="84" rx="5.5" ry="8" fill="white" opacity="0.45"
            transform="rotate(-22 492 84)"/>
          <circle cx="496" cy="80" r="3" fill="white" opacity="0.65"/>
          {/* Piccolo teardrop sotto */}
          <line x1="500" y1="118" x2="500" y2="126" stroke="#D4C5D0" strokeWidth="0.8" opacity="0.7"/>
          <path d="M 500,126 C 495,130 494,136 497,141 C 499,145 501,145 503,141 C 506,136 505,130 500,126 Z"
            fill="url(#jd-gem-main)"/>
          <ellipse cx="498" cy="131" rx="1.8" ry="3" fill="white" opacity="0.55"/>
        </g>

        {/* ── Piccola gemma accent tra pendant 4 e 5 ────────────────── */}
        <g className="jd-g7">
          <line x1="748" y1="39" x2="748" y2="60" stroke="#D4C5D0" strokeWidth="0.7" opacity="0.6"/>
          <ellipse cx="748" cy="68" rx="7" ry="9" fill="url(#jd-gem-small)"/>
          <ellipse cx="745" cy="64" rx="2.2" ry="3.2" fill="white" opacity="0.55"/>
        </g>

        {/* ── PENDANT 4 — destra centro (medio, specchio del 2) ─────── */}
        <g className="jd-g4" filter="url(#jd-glow)">
          <line x1="660" y1="37" x2="660" y2="76" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.7"/>
          <circle cx="660" cy="37" r="5" fill="url(#jd-gem-main)"/>
          <ellipse cx="660" cy="94" rx="12" ry="15" fill="url(#jd-gem-main)"/>
          <line x1="660" y1="79" x2="660" y2="109" stroke="white" strokeWidth="0.5" opacity="0.55"/>
          <line x1="648" y1="94" x2="672" y2="94" stroke="white" strokeWidth="0.4" opacity="0.45"/>
          <line x1="651" y1="83" x2="669" y2="105" stroke="white" strokeWidth="0.3" opacity="0.3"/>
          <line x1="669" y1="83" x2="651" y2="105" stroke="white" strokeWidth="0.3" opacity="0.3"/>
          <ellipse cx="655" cy="86" rx="3.8" ry="5.5" fill="white" opacity="0.4"
            transform="rotate(-20 655 86)"/>
        </g>

        {/* ── PENDANT 5 — estremo destro (piccolo, specchio del 1) ──── */}
        <g className="jd-g5" filter="url(#jd-glow)">
          <line x1="842" y1="42" x2="842" y2="82" stroke="#D4C5D0" strokeWidth="0.9" opacity="0.7"/>
          <circle cx="842" cy="42" r="3.5" fill="url(#jd-gem-small)"/>
          <path d="M 842,82 C 834,87 832,96 836,105 C 840,114 847,114 851,105 C 855,96 853,87 842,82 Z"
            fill="url(#jd-gem-main)"/>
          <ellipse cx="839" cy="91" rx="2.8" ry="4.5" fill="white" opacity="0.55"
            transform="rotate(-18 839 91)"/>
        </g>

        {/* Gemme accent sulla catena principale */}
        <circle cx="75"  cy="56" r="3.5" fill="url(#jd-gem-small)" opacity="0.8" className="jd-g8"/>
        <circle cx="425" cy="35" r="4"   fill="url(#jd-gem-small)" opacity="0.9" className="jd-g6"/>
        <circle cx="575" cy="35" r="4"   fill="url(#jd-gem-small)" opacity="0.9" className="jd-g2"/>
        <circle cx="925" cy="56" r="3.5" fill="url(#jd-gem-small)" opacity="0.8" className="jd-g4"/>
      </svg>
    </div>
  )
}
