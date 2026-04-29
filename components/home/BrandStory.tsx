import Link from 'next/link'
import { StrandDivider } from '@/components/ui/StrandDivider'
import { content } from '@/lib/content'

const c = content.it.brandStory

export function BrandStory() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FAF6F0' }}
    >
      <StrandDivider color="#C9A96E" className="absolute top-0 left-0 right-0" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-28 md:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: The ritual visual */}
          <div
            className="relative scroll-reveal-left order-2 lg:order-1"
            style={{ aspectRatio: '4/5' }}
          >
            {/* Main placeholder */}
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(160deg, #0B2545 0%, #1A3A6B 40%, #C9A96E 100%)',
                borderRadius: '2px',
              }}
              role="img"
              aria-label="Uma prepara il rituale con curcuma e amla"
            >
              {/* Decorative 8 overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <svg viewBox="0 0 100 160" width="120" height="192" fill="none">
                  <path
                    d="M 50,10 C 80,10 95,28 95,48 C 95,68 80,87 50,93 C 20,87 5,68 5,48 C 5,28 20,10 50,10 Z M 50,93 C 80,99 95,118 95,138 C 95,158 80,172 50,172 C 20,172 5,158 5,138 C 5,118 20,99 50,93 Z"
                    stroke="rgba(250,246,240,0.12)"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </div>
              {/* Bottom label */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{
                  background: 'linear-gradient(to top, rgba(7,24,48,0.8) 0%, transparent 100%)',
                }}
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '0.75rem',
                    fontStyle: 'italic',
                    letterSpacing: '0.1em',
                    color: 'rgba(201,169,110,0.8)',
                  }}
                >
                  "L'otto è il cerchio che non finisce mai."
                </p>
              </div>
            </div>

            {/* Floating ingredient dot */}
            <div
              className="absolute -right-6 top-1/4"
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #C9A96E 0%, #D4763B 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(201,169,110,0.3)',
              }}
              aria-hidden="true"
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  color: '#FAF6F0',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                Made<br />in Italy
              </p>
            </div>
          </div>

          {/* Right: Story text */}
          <div className="order-1 lg:order-2 scroll-reveal-right">
            <p className="eyebrow mb-6 scroll-reveal">{c.eyebrow}</p>

            <h2
              className="scroll-reveal-delay-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                color: '#0B2545',
                marginBottom: '2rem',
              }}
            >
              {c.title}
            </h2>

            {/* Decorative strand line */}
            <div
              className="mb-8 scroll-reveal-delay-1"
              style={{ width: '60px', height: '1px', background: '#C9A96E' }}
              aria-hidden="true"
            />

            <p
              className="scroll-reveal-delay-2"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 300,
                lineHeight: 1.85,
                color: '#5A4A3A',
                maxWidth: '52ch',
                marginBottom: '2.5rem',
              }}
            >
              {c.body}
            </p>

            {/* Manifesto quote */}
            <blockquote
              className="scroll-reveal-delay-2 mb-8 pl-5"
              style={{ borderLeft: '2px solid rgba(201,169,110,0.4)' }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.3rem',
                  fontStyle: 'italic',
                  fontWeight: 300,
                  lineHeight: 1.5,
                  color: '#0B2545',
                  opacity: 0.75,
                }}
              >
                "Puro non è solo un aggettivo. È un patto con chi lo usa."
              </p>
            </blockquote>

            <Link
              href="/storia"
              className="scroll-reveal-delay-2 inline-flex items-center gap-3 brand-story-link"
            >
              {c.cta}
              <span style={{ fontSize: '1rem' }}>→</span>
            </Link>
          </div>
        </div>
      </div>

      <StrandDivider color="#C9A96E" className="absolute bottom-0 left-0 right-0" />
    </section>
  )
}
