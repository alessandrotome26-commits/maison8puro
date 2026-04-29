'use client'

import { PartnershipForm } from '@/components/trade/PartnershipForm'
import { products, lineInfo } from '@/lib/products'
import type { ProductLine } from '@/types'

const certs = [
  { label: 'CPNP', sub: 'Cosmetic Products Notification Portal', icon: 'EU' },
  { label: 'Made in Italy', sub: 'Formulato e prodotto in Italia', icon: 'IT' },
  { label: 'Vegan Friendly', sub: 'Zero ingredienti di origine animale', icon: 'V' },
  { label: 'SLES Free', sub: 'Nessun solfato aggressivo', icon: '0' },
  { label: 'Paraben Free', sub: 'Conservanti naturali esclusivamente', icon: '0' },
  { label: 'Silicone Free', sub: 'Nessun silicone nella formula', icon: '0' },
]

const whyPartner = [
  {
    title: 'Posizionamento mid-premium',
    body: 'Comparabile a Davines o Oway nel segmento clean professional. Margini distributori competitivi con pricing accessibile per il consumatore finale.',
  },
  {
    title: 'Differenziazione autentica',
    body: 'In un mercato saturo di brand "naturali", Maison8Puro porta una storia vera, ingredienti tracciabili e formule senza compromessi.',
  },
  {
    title: 'Supporto marketing completo',
    body: 'Brand kit digitale, materiali POP, training per i tuoi team vendita e supporto per attivazioni in-salon. Non sei solo.',
  },
  {
    title: 'Flessibilità di range',
    body: 'Puoi iniziare con una singola linea e scalare gradualmente. Ordini minimi negoziabili per nuovi partner nei primi 6 mesi.',
  },
]

export default function TradePage() {
  return (
    <>
      {/* Hero B2B */}
      <section
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #071830 0%, #0B2545 100%)' }}
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M -50,200 C 200,120 500,260 800,180 C 1100,100 1300,220 1600,160" stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.1" strokeLinecap="round" />
        </svg>

        <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Lang switcher */}
          <div className="flex gap-2 mb-10" role="group" aria-label="Lingua">
            {['IT', 'EN', 'FR', 'DE'].map((lang, i) => (
              <button
                key={lang}
                className="cursor-pointer px-3 py-1"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.62rem',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  background: i === 0 ? 'rgba(201,169,110,0.15)' : 'transparent',
                  border: `1px solid ${i === 0 ? 'rgba(201,169,110,0.5)' : 'rgba(201,169,110,0.12)'}`,
                  color: i === 0 ? '#C9A96E' : 'rgba(201,169,110,0.35)',
                  borderRadius: '2px',
                  transition: 'all 0.3s',
                }}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-5" style={{ animation: 'fade-up 0.6s ease both' }}>
                Partner Program
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                  fontWeight: 300,
                  lineHeight: 1.05,
                  color: '#FAF6F0',
                  letterSpacing: '-0.01em',
                  marginBottom: '1.5rem',
                  animation: 'fade-up 0.7s ease 0.1s both',
                }}
              >
                Porta MAISON8PURO nel tuo mercato.
              </h1>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 300,
                  color: 'rgba(250,246,240,0.55)',
                  lineHeight: 1.75,
                  maxWidth: '52ch',
                  marginBottom: '2.5rem',
                  animation: 'fade-up 0.7s ease 0.2s both',
                }}
              >
                Stiamo selezionando distributori, grossisti e e-tailer specializzati per l'espansione europea. Se rappresenti il settore professional haircare in uno o più mercati UE, vogliamo conoscerti.
              </p>

              {/* Key numbers for buyers */}
              <div
                className="grid grid-cols-3 gap-4"
                style={{ animation: 'fade-up 0.7s ease 0.3s both' }}
              >
                {[
                  { val: '15', label: 'Prodotti pronti' },
                  { val: '4', label: 'Linee di prodotto' },
                  { val: '0', label: 'Ingredienti vietati' },
                ].map(({ val, label }) => (
                  <div
                    key={label}
                    className="p-4"
                    style={{
                      background: 'rgba(250,246,240,0.03)',
                      border: '1px solid rgba(201,169,110,0.12)',
                      borderRadius: '2px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '2rem',
                        fontWeight: 300,
                        color: '#C9A96E',
                        lineHeight: 1,
                        marginBottom: '0.25rem',
                      }}
                    >
                      {val}
                    </p>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.68rem',
                        color: 'rgba(250,246,240,0.4)',
                        lineHeight: 1.3,
                      }}
                    >
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick pitch */}
            <div
              className="p-8"
              style={{
                background: 'rgba(250,246,240,0.03)',
                border: '1px solid rgba(201,169,110,0.12)',
                borderRadius: '2px',
                animation: 'fade-up 0.8s ease 0.2s both',
              }}
            >
              <p className="eyebrow mb-4" style={{ color: 'rgba(201,169,110,0.7)', fontSize: '0.58rem' }}>
                In 60 secondi
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.4rem',
                  fontWeight: 400,
                  color: '#FAF6F0',
                  marginBottom: '1rem',
                  lineHeight: 1.3,
                }}
              >
                Perché distribuire Maison8Puro?
              </h2>
              <ul className="space-y-3 list-none">
                {whyPartner.map(({ title, body }) => (
                  <li key={title} className="flex gap-3">
                    <span style={{ color: '#C9A96E', fontSize: '0.7rem', marginTop: '3px', flexShrink: 0 }} aria-hidden="true">✦</span>
                    <div>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.78rem',
                          fontWeight: 500,
                          color: '#FAF6F0',
                          marginBottom: '0.2rem',
                        }}
                      >
                        {title}
                      </p>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.75rem',
                          color: 'rgba(250,246,240,0.45)',
                          lineHeight: 1.6,
                        }}
                      >
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section style={{ background: 'linear-gradient(180deg, #0B2545 0%, #071830 100%)' }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
          <p className="eyebrow mb-8 text-center">Certificazioni &amp; Compliance</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {certs.map(({ label, sub, icon }) => (
              <div
                key={label}
                className="text-center p-4"
                style={{
                  background: 'rgba(250,246,240,0.03)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  borderRadius: '2px',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201,169,110,0.35)'
                  e.currentTarget.style.background = 'rgba(201,169,110,0.04)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(201,169,110,0.1)'
                  e.currentTarget.style.background = 'rgba(250,246,240,0.03)'
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(201,169,110,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 0.75rem',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    color: '#C9A96E',
                    letterSpacing: '0.05em',
                  }}
                  aria-hidden="true"
                >
                  {icon}
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: '#FAF6F0',
                    marginBottom: '0.25rem',
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.6rem',
                    color: 'rgba(250,246,240,0.35)',
                    lineHeight: 1.4,
                  }}
                >
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product catalog for buyers */}
      <section style={{ background: '#FAF6F0' }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-3">Catalogo Prodotti</p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                  fontWeight: 300,
                  color: '#0B2545',
                }}
              >
                15 prodotti. 4 linee. Zero compromessi.
              </h2>
            </div>
            <button className="btn-navy flex-shrink-0">
              Scarica Catalogo PDF
              <span style={{ fontSize: '0.9rem', marginLeft: '4px' }}>↓</span>
            </button>
          </div>

          {(Object.entries(lineInfo) as [ProductLine, typeof lineInfo.universale][]).map(([key, info]) => {
            const lineProducts = products.filter((p) => p.line === key)
            return (
              <div key={key} className="mb-10">
                <div
                  className="flex items-center gap-4 mb-4 py-3"
                  style={{ borderBottom: '1px solid rgba(11,37,69,0.1)' }}
                >
                  <div style={{ width: '20px', height: '3px', background: info.color, borderRadius: '2px', flexShrink: 0 }} aria-hidden="true" />
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '1.3rem',
                      fontWeight: 400,
                      color: '#0B2545',
                    }}
                  >
                    Linea {info.label}
                  </h3>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.68rem',
                      color: info.color,
                      marginLeft: 'auto',
                    }}
                  >
                    {lineProducts.length} prodotti
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table
                    className="w-full"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.8rem',
                      borderCollapse: 'collapse',
                    }}
                  >
                    <thead>
                      <tr>
                        {['Prodotto', 'Formato', 'Ingredienti Chiave', 'Prezzo Consigliato'].map((h) => (
                          <th
                            key={h}
                            style={{
                              textAlign: 'left',
                              padding: '0.6rem 1rem 0.6rem 0',
                              fontSize: '0.6rem',
                              fontWeight: 500,
                              letterSpacing: '0.15em',
                              textTransform: 'uppercase',
                              color: '#8A7B6E',
                              borderBottom: '1px solid rgba(11,37,69,0.08)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {lineProducts.map((p) => (
                        <tr
                          key={p.id}
                          style={{ borderBottom: '1px solid rgba(11,37,69,0.05)', transition: 'background 0.2s' }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(11,37,69,0.02)' }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                        >
                          <td style={{ padding: '0.75rem 1rem 0.75rem 0', color: '#0B2545', fontWeight: 500 }}>{p.name}</td>
                          <td style={{ padding: '0.75rem 1rem 0.75rem 0', color: '#8A7B6E' }}>{p.size}</td>
                          <td style={{ padding: '0.75rem 1rem 0.75rem 0' }}>
                            <div className="flex flex-wrap gap-1">
                              {p.keyIngredients.map((ing) => (
                                <span
                                  key={ing}
                                  style={{
                                    fontSize: '0.6rem',
                                    padding: '2px 6px',
                                    background: `${info.color}12`,
                                    border: `1px solid ${info.color}30`,
                                    color: (info.color as string) === '#0B2545' ? '#4A6B8A' : info.color,
                                    borderRadius: '2px',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {ing}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td style={{ padding: '0.75rem 0', color: '#0B2545', fontFamily: "'Cormorant Garamond', serif", fontSize: '1rem', fontWeight: 400 }}>
                            €{p.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Partnership form */}
      <section style={{ background: 'linear-gradient(180deg, #071830 0%, #0B2545 100%)' }}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left intro */}
            <div className="lg:col-span-2">
              <p className="eyebrow mb-5">Inizia la Conversazione</p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                  fontWeight: 300,
                  color: '#FAF6F0',
                  lineHeight: 1.15,
                  marginBottom: '1.5rem',
                }}
              >
                Richiesta di Partnership
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.88rem',
                  color: 'rgba(250,246,240,0.5)',
                  lineHeight: 1.75,
                  marginBottom: '2rem',
                }}
              >
                Compila il modulo con i dettagli sulla tua attività. Risponderemo entro 48 ore lavorative con un PDF tecnico completo e le condizioni commerciali.
              </p>

              <div className="space-y-4">
                {[
                  { step: '01', label: 'Compila il modulo' },
                  { step: '02', label: 'Ricevi il catalogo tecnico' },
                  { step: '03', label: 'Call con il team commerciale' },
                  { step: '04', label: 'Primo ordine di test' },
                ].map(({ step, label }) => (
                  <div key={step} className="flex items-center gap-4">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '1.5rem',
                        fontWeight: 300,
                        color: 'rgba(201,169,110,0.35)',
                        width: '2.5rem',
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    >
                      {step}
                    </span>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.82rem',
                        color: 'rgba(250,246,240,0.6)',
                      }}
                    >
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <PartnershipForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
