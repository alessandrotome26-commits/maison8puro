import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, products, lineInfo } from '@/lib/products'
import { INCIList } from '@/components/products/INCIList'
import { ProductCard } from '@/components/products/ProductCard'

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  return {
    title: `${product.name} — MAISON8PURO`,
    description: product.shortDescription,
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const info = lineInfo[product.line]
  const related = products.filter((p) => p.line === product.line && p.id !== product.id).slice(0, 3)

  return (
    <>
      {/* Breadcrumb */}
      <div
        className="pt-28 pb-4"
        style={{ background: 'linear-gradient(180deg, #071830 0%, #0B2545 100%)' }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <nav aria-label="Percorso di navigazione" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {[
              { href: '/', label: 'Home' },
              { href: '/prodotti', label: 'Prodotti' },
              { href: null, label: product.name },
            ].map((crumb, i, arr) => (
              <span key={crumb.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.68rem',
                      color: 'rgba(250,246,240,0.4)',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.68rem',
                      color: '#C9A96E',
                      letterSpacing: '0.05em',
                    }}
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                )}
                {i < arr.length - 1 && (
                  <span style={{ color: 'rgba(250,246,240,0.2)', fontSize: '0.6rem' }} aria-hidden="true">›</span>
                )}
              </span>
            ))}
          </nav>
        </div>
      </div>

      {/* Product hero */}
      <section
        style={{
          background: 'linear-gradient(180deg, #0B2545 0%, #FAF6F0 100%)',
          paddingBottom: '0',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Product visual */}
            <div>
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: '2px',
                  background: product.gradient,
                  aspectRatio: '3/4',
                }}
                role="img"
                aria-label={`${product.name} — ${product.line}`}
              >
                {/* Strand overlay */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 533" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M -30,200 C 100,120 200,300 300,200 C 400,100 450,260 530,190" stroke="rgba(250,246,240,0.18)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M 0,400 C 130,330 230,420 330,360 C 430,300 460,390 540,350" stroke="rgba(250,246,240,0.1)" strokeWidth="1" fill="none" strokeLinecap="round" />
                </svg>

                {/* Center logo mark */}
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <div className="text-center">
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.7rem', letterSpacing: '0.4em', color: 'rgba(250,246,240,0.3)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                      MAISON
                    </p>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.5rem', fontWeight: 300, color: 'rgba(250,246,240,0.2)', lineHeight: 1 }}>
                      8
                    </p>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.7rem', letterSpacing: '0.35em', color: 'rgba(250,246,240,0.3)', textTransform: 'uppercase' }}>
                      PURO
                    </p>
                  </div>
                </div>

                {/* Bottom info */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ background: 'linear-gradient(to top, rgba(7,24,48,0.75) 0%, transparent 100%)' }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.65rem',
                        fontWeight: 500,
                        letterSpacing: '0.18em',
                        color: info.color,
                        textTransform: 'uppercase',
                      }}
                    >
                      Linea {info.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.65rem',
                        color: 'rgba(250,246,240,0.6)',
                      }}
                    >
                      {product.size}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Product info */}
            <div className="lg:pt-6 pb-16">
              {/* Line badge */}
              <div
                className="inline-flex items-center gap-2 mb-6 px-3 py-1.5"
                style={{
                  background: `${info.color}15`,
                  border: `1px solid ${info.color}40`,
                  borderRadius: '2px',
                }}
              >
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: info.color }} aria-hidden="true" />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.62rem',
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    color: info.color,
                    textTransform: 'uppercase',
                  }}
                >
                  Linea {info.label}
                </span>
              </div>

              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  color: '#0B2545',
                  marginBottom: '0.5rem',
                }}
              >
                {product.name}
              </h1>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.9rem',
                  fontStyle: 'italic',
                  color: '#8A7B6E',
                  marginBottom: '1.5rem',
                }}
              >
                {product.subtitle}
              </p>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.92rem',
                  lineHeight: 1.8,
                  color: '#5A4A3A',
                  marginBottom: '2rem',
                }}
              >
                {product.description}
              </p>

              {/* Benefits */}
              <div className="mb-6">
                <p className="eyebrow mb-3" style={{ fontSize: '0.6rem' }}>Benefici</p>
                <ul className="space-y-2 list-none">
                  {product.benefits.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.82rem',
                        color: '#2A2A2A',
                      }}
                    >
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#C9A96E', flexShrink: 0 }} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage */}
              <div
                className="mb-6 p-4"
                style={{
                  background: 'rgba(11,37,69,0.04)',
                  borderLeft: '2px solid rgba(201,169,110,0.4)',
                  borderRadius: '0 2px 2px 0',
                }}
              >
                <p className="eyebrow mb-2" style={{ fontSize: '0.58rem' }}>Come si usa</p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.82rem',
                    lineHeight: 1.7,
                    color: '#5A4A3A',
                  }}
                >
                  {product.usage}
                </p>
              </div>

              {/* Price + CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '2.5rem',
                    fontWeight: 300,
                    color: '#0B2545',
                  }}
                >
                  €{product.price}
                </span>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.72rem',
                    color: '#8A7B6E',
                  }}
                >
                  {product.size}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="btn-primary">
                  Trova in Salone
                  <span style={{ fontSize: '1rem' }}>→</span>
                </button>
                <Link href="/trade" className="btn-outline" style={{ color: '#0B2545', borderColor: 'rgba(11,37,69,0.25)' }}>
                  Info per Distributori
                </Link>
              </div>

              {/* INCI */}
              <div className="mt-8">
                <INCIList inci={product.inci} keyIngredients={product.keyIngredients} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section style={{ background: '#FAF6F0' }}>
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
            <p className="eyebrow mb-3">Completa il Rituale</p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                fontWeight: 300,
                color: '#0B2545',
                marginBottom: '2rem',
              }}
            >
              Altri prodotti della Linea {info.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
