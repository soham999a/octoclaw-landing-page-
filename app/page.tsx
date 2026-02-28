import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { FeatureCards } from "@/components/FeatureCards";
import { TechCredibilityBlock } from "@/components/TechCredibilityBlock";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      {/* Noise texture overlay */}
      <div className="fixed inset-0 noise-bg opacity-[0.03] pointer-events-none z-50"></div>

      {/* Dramatic background gradients - the sexy red glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(255,45,45,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute -bottom-[10%] left-0 w-full h-[60%] bg-[linear-gradient(to_top,rgba(255,45,45,0.1)_0%,transparent_100%)]"></div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10 pt-40">
        <HeroSection />
        <TrustBar />
        <FeatureCards />
        <TechCredibilityBlock />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
