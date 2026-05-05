import { Hero } from '@/components/home/Hero'
import { PressStrip } from '@/components/home/PressStrip'
import { EightMeaning } from '@/components/home/EightMeaning'
import { ProductLines } from '@/components/home/ProductLines'
import { IngredientsShowcase } from '@/components/home/IngredientsShowcase'
import { Testimonials } from '@/components/home/Testimonials'
import { Manifesto } from '@/components/home/Manifesto'
import { StatsSection } from '@/components/home/StatsSection'
import { Newsletter } from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <PressStrip />
      <EightMeaning />
      <StatsSection />
      <ProductLines />
      <IngredientsShowcase />
      <Testimonials />
      <Manifesto />
      <Newsletter />
    </>
  )
}
