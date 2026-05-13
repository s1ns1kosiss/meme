import { PageWrapper } from '@/components/layout/PageWrapper'
import { HeroSection } from '@/components/sections/HeroSection'
import { MarqueeSection } from '@/components/sections/MarqueeSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { WorkPreviewSection } from '@/components/sections/WorkPreviewSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTABanner } from '@/components/sections/CTABanner'

export function Home() {
  return (
    <PageWrapper className="pt-0">
      <HeroSection />
      <MarqueeSection />
      <FeaturesSection />
      <StatsSection />
      <WorkPreviewSection />
      <TestimonialsSection />
      <CTABanner />
    </PageWrapper>
  )
}
