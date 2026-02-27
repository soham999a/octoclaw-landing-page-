"use client";

import { useState } from "react";

export function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-primary text-black rounded-full shadow-2xl hover:scale-110 transition-transform teal-glow flex items-center justify-center font-bold text-2xl animate-bounce-slow"
        aria-label="Get early access"
      >
        ⚡
      </button>

      {/* Modal */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="bg-background-dark border border-primary/30 rounded-lg p-8 max-w-md w-full mx-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Secure Your Enterprise Spot
              </h3>
              <p className="text-slate-400">
                Join 2,847 CTOs who've already secured early access
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="your@company.com"
                className="w-full h-12 bg-white/5 border border-white/10 px-4 font-mono text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all text-white placeholder:text-slate-600 rounded"
              />
              <button className="w-full h-12 bg-primary text-black font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all teal-glow rounded">
                Get Instant Access →
              </button>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
