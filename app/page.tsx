import { Hero } from '@/components/home/Hero'
import { BrandStory } from '@/components/home/BrandStory'
import { ProductLines } from '@/components/home/ProductLines'
import { IngredientsShowcase } from '@/components/home/IngredientsShowcase'
import { Manifesto } from '@/components/home/Manifesto'
import { StatsSection } from '@/components/home/StatsSection'
import { Newsletter } from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStory />
      <StatsSection />
      <ProductLines />
      <IngredientsShowcase />
      <Manifesto />
      <Newsletter />
    </>
  )
}
