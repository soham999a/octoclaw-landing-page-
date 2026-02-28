"use client";

import { EmailForm } from "./EmailForm";

export function HeroSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 text-center mb-32 relative">
      <p className="font-mono text-accent-red text-sm tracking-[0.3em] mb-6 uppercase">
        // Enterprise AI Orchestration
      </p>
      
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.95] text-white animate-fade-in">
        Control all 8 arms <br /> of your enterprise.
      </h1>
      
      <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8 font-light leading-relaxed">
        Deploy autonomous agent swarms in <span className="text-primary font-semibold">under 60 seconds</span>. 
        Built for defense-tech and mission-critical operations.
      </p>

      <EmailForm buttonText="Join Waitlist" />

      <p className="text-xs text-slate-600 mt-4 font-mono">
        No credit card required · Deploy in 60 seconds
      </p>
    </section>
  );
}
