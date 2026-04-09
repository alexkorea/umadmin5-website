import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { IntroSection } from "@/components/home/intro-section"
import { ServicesSection } from "@/components/home/services-section"
import { ProcessSection } from "@/components/home/process-section"
import { TrustSection } from "@/components/home/trust-section"
import { BlogPreviewSection } from "@/components/home/blog-preview-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <ProcessSection />
        <TrustSection />
        <BlogPreviewSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
