"use client";

import { useState, useEffect } from "react";
import { EmailForm } from "./EmailForm";

export function ExitIntent() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in"
      onClick={() => setIsVisible(false)}
    >
      <div
        className="bg-background-dark border-2 border-accent-red rounded-lg p-12 max-w-2xl w-full mx-4 animate-scale-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors text-2xl"
        >
          ✕
        </button>

        {/* Content */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-6">⚠️</div>
          <h3 className="text-4xl font-bold text-white mb-4">
            Wait! Don't miss out.
          </h3>
          <p className="text-xl text-slate-300 mb-2">
            Only <span className="text-accent-red font-bold">47 spots</span> left in our enterprise beta
          </p>
          <p className="text-slate-400">
            Join 2,847 CTOs who've already secured early access
          </p>
        </div>

        {/* Special offer */}
        <div className="bg-accent-red/10 border border-accent-red/30 rounded-lg p-6 mb-8">
          <div className="text-center">
            <div className="text-accent-red font-bold text-sm uppercase tracking-wider mb-2">
              🎁 Exclusive Exit Offer
            </div>
            <div className="text-white text-2xl font-bold mb-2">
              Get 3 Months Free
            </div>
            <div className="text-slate-400 text-sm">
              When you join the waitlist in the next 5 minutes
            </div>
          </div>
        </div>

        {/* Email form */}
        <EmailForm 
          buttonText="Claim My 3 Free Months →" 
          placeholder="your@company.com"
        />

        <p className="text-center text-xs text-slate-600 mt-6">
          🔒 No credit card required · Cancel anytime · SOC2 certified
        </p>
      </div>
    </div>
  );
}
