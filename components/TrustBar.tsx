export function TrustBar() {
  return (
    <div className="border-y border-white/5 py-8 mb-32 bg-black/40">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-12 gap-y-4 font-mono text-[10px] tracking-[0.4em] text-slate-500 uppercase">
        <span>SOC2 READY</span>
        <span className="text-accent-red">/</span>
        <span>ZERO-TRUST</span>
        <span className="text-accent-red">/</span>
        <span>&lt;60S DEPLOY</span>
        <span className="text-accent-red">/</span>
        <span>77+ AGENTS</span>
      </div>
    </div>
  );
}
