import { SmoothScroll } from "@/components/common/SmoothScroll"
import { LandingHeader } from "@/components/pages/landing/LandingHeader"
import { HeroSection } from "@/components/pages/landing/HeroSection"
import { AudienceSection } from "@/components/pages/landing/AudienceSection"
import { SocialProofSection } from "@/components/pages/landing/SocialProofSection"
import { LandingFooter } from "@/components/pages/landing/LandingFooter"

export default function LandingPage() {
  return (
    <SmoothScroll>
      <LandingHeader />
      <main>
        <HeroSection />
        <AudienceSection />
        <SocialProofSection />
      </main>
      <LandingFooter />
    </SmoothScroll>
  )
}
