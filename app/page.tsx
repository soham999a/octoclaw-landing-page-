import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { SocialProof } from "@/components/SocialProof";
import { ProductDemo } from "@/components/ProductDemo";
import { FeatureCards } from "@/components/FeatureCards";
import { CaseStudies } from "@/components/CaseStudies";
import { Testimonials } from "@/components/Testimonials";
import { TechCredibilityBlock } from "@/components/TechCredibilityBlock";
import { SecurityBadges } from "@/components/SecurityBadges";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";
import { FloatingCTA } from "@/components/FloatingCTA";
import { LiveActivity } from "@/components/LiveActivity";
import { ExitIntent } from "@/components/ExitIntent";

export default function HomePage() {
  return (
    <>
      {/* Noise texture overlay */}
      <div className="fixed inset-0 noise-bg opacity-[0.03] pointer-events-none z-50"></div>

      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(255,45,45,0.12)_0%,transparent_50%)]"></div>
        <div className="absolute -bottom-[10%] left-0 w-full h-[60%] bg-[linear-gradient(to_top,rgba(255,45,45,0.08)_0%,transparent_100%)]"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10 pt-40">
        <HeroSection />
        <TrustBar />
        <SocialProof />
        <ProductDemo />
        <FeatureCards />
        <CaseStudies />
        <Testimonials />
        <TechCredibilityBlock />
        <SecurityBadges />
        <FAQ />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Conversion boosters */}
      <StickyCTA />
      <FloatingCTA />
      <LiveActivity />
      <ExitIntent />
    </>
  );
}
