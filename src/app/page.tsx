import Hero from './sections/Hero'
import Benefits from './sections/Benefits'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import PortfolioGallery from './sections/PortfolioGallery'

export default function Page() {
  return (
    <>
      <Hero />
      <Benefits />
      <PortfolioGallery/>
      <Pricing />
      <FAQ />
      <CTA />
    </>
  )
}
