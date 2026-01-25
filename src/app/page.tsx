import Hero from './sections/Hero'
import Benefits from './sections/Benefits'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import PortfolioGallery from './sections/PortfolioGallery'
import FeedbackSection from './sections/FeedbackSection'
import HaircutBenefitsBlock from './sections/HaircutBenefitsBlock'

import {
  heroContent,
  benefits,
  benefits2,
  ctaContent,
  portfolioContent,
  pricingContent,
  faqContent
} from '../app/config/pageConfig'


export default function Page() {
  return (
    <>
      <Hero content={heroContent} />
      <Benefits benefits={benefits} benefits2={benefits2} />
      <PortfolioGallery content={portfolioContent} />
      <Pricing content={pricingContent} />
      <HaircutBenefitsBlock/>
      <FAQ content={faqContent} />
      <FeedbackSection />
      <CTA content={ctaContent} />
    </>
  )
}
