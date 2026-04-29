import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import { LenisProvider } from '@/components/providers/LenisProvider'

export const metadata: Metadata = {
  title: 'MAISON8PURO — Haircare Professionale Italiano',
  description:
    'Haircare professionale italiano formulato senza SLES, parabeni o siliconi. Principi attivi botanici di eccellenza: Curcuma, Amla, Spirulina, Acido Ialuronico.',
  keywords: ['haircare italiano', 'prodotti capelli naturali', 'clean beauty', 'shampoo senza sles', 'made in italy'],
  openGraph: {
    title: 'MAISON8PURO',
    description: 'Purezza. Perfezione. Infinito.',
    locale: 'it_IT',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <LoadingScreen />
        <div className="grain-overlay" aria-hidden="true" />
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  )
}
