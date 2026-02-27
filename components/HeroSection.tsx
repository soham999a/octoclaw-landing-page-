"use client";

import { EmailForm } from "./EmailForm";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [signupCount, setSignupCount] = useState(2847);

  useEffect(() => {
    // Simulate live signups
    const interval = setInterval(() => {
      setSignupCount(prev => prev + Math.floor(Math.random() * 3));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-6 text-center mb-32 relative">
      {/* Urgency badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red/10 border border-accent-red/30 rounded-full mb-6 animate-pulse">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-red opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-red"></span>
        </span>
        <span className="font-mono text-accent-red text-xs tracking-wider uppercase">
          Only 47 Enterprise Spots Remaining
        </span>
      </div>

      <p className="font-mono text-accent-red text-sm tracking-[0.3em] mb-6 uppercase">
        // Enterprise AI Orchestration
      </p>
      
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.95] text-white animate-fade-in">
        Control all 8 arms <br /> of your enterprise.
      </h1>
      
      <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8 font-light leading-relaxed">
        Deploy autonomous agent swarms in <span className="text-primary font-semibold">under 60 seconds</span>. 
        Trusted by defense-tech leaders to orchestrate mission-critical operations in air-gapped environments.
      </p>

      {/* Social proof */}
      <div className="flex items-center justify-center gap-2 mb-8 text-sm text-slate-500 font-mono">
        <div className="flex -space-x-2">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent-red/20 border-2 border-background-dark"></div>
          ))}
        </div>
        <span className="text-primary font-semibold">{signupCount.toLocaleString()}</span>
        <span>CTOs already secured access</span>
      </div>

      <EmailForm />

      <p className="text-xs text-slate-600 mt-4 font-mono">
        🔒 Enterprise-grade security · No credit card required · Deploy in 60s
      </p>
    </section>
  );
}
