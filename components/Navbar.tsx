"use client";

import { OctopusIcon } from "./OctopusIcon";
import { useState } from "react";

export function Navbar() {
  const [showEmailInput, setShowEmailInput] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/5 h-20">
      <nav className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <OctopusIcon className="text-accent-red group-hover:text-primary transition-colors" size={24} />
          <span className="text-xl font-bold tracking-tighter uppercase drop-shadow-[0_0_8px_rgba(255,45,45,0.4)]">
            OctaClaw
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
          <a href="#" className="hover:text-primary transition-colors">
            Platform
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Operations
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Intelligence
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Nodes
          </a>
        </div>

        <button 
          onClick={() => setShowEmailInput(!showEmailInput)}
          className="px-5 py-2 border border-primary/40 text-primary font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-black transition-all teal-glow"
        >
          Get Started
        </button>
      </nav>

      {/* Quick email capture dropdown */}
      {showEmailInput && (
        <div className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-primary/20 p-4 animate-slide-down">
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="your@company.com"
              className="flex-1 h-10 bg-white/5 border border-white/10 px-4 font-mono text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all text-white placeholder:text-slate-600 rounded"
              autoFocus
            />
            <button className="px-6 h-10 bg-primary text-black font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all teal-glow rounded">
              Join →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
