"use client";

import { useEffect, useState } from "react";
import { EmailForm } from "./EmailForm";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 800px
      setIsVisible(window.scrollY > 800);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-primary/20 py-4 px-6 animate-slide-up">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <div className="text-white font-bold text-lg mb-1">
            Don't miss out on early access
          </div>
          <div className="text-slate-400 text-sm font-mono">
            Only 47 spots left · Join 2,847 CTOs
          </div>
        </div>
        
        <div className="flex-1 min-w-[300px]">
          <EmailForm compact buttonText="Join Now →" placeholder="your@company.com" />
        </div>
      </div>
    </div>
  );
}
