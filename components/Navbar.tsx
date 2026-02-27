"use client";

import { OctopusIcon } from "./OctopusIcon";

export function Navbar() {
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

        <button className="px-5 py-2 border border-primary/40 text-primary font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-black transition-all teal-glow">
          Get Started
        </button>
      </nav>
    </header>
  );
}
