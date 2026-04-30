import { Hero } from '@/components/home/Hero'
import { JewelDivider } from '@/components/ui/JewelDivider'
import { PressStrip } from '@/components/home/PressStrip'
import { BrandStory } from '@/components/home/BrandStory'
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
      <JewelDivider />
      <PressStrip />
      <BrandStory />
      <StatsSection />
      <ProductLines />
      <IngredientsShowcase />
      <Testimonials />
      <Manifesto />
      <Newsletter />
    </>
  )
}
