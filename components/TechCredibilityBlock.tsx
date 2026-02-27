export function TechCredibilityBlock() {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-40">
      <div className="mb-6 flex items-center gap-4">
        <span className="font-mono text-accent-red text-xs tracking-[0.3em] font-bold uppercase">
          System Architecture v1.0
        </span>
        <div className="h-px flex-1 bg-accent-red/30"></div>
      </div>

      <div className="bg-black/80 border border-white/5 p-10 font-mono text-sm leading-relaxed text-slate-400">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p>
              <span className="text-primary">&gt;</span> INITIALIZING OCTACLAW KERNEL...
            </p>
            <p>
              <span className="text-primary">&gt;</span> STATUS:{" "}
              <span className="text-primary">OPTIMIZED</span>
            </p>
            <p>
              <span className="text-primary">&gt;</span> NEURAL_MESH: ACTIVE [8/8 ARMS]
            </p>
            <p className="mt-8">
              Our core orchestration layer utilizes{" "}
              <span className="text-primary">Distributed State Consistency</span> to
              ensure that every agent arm operates with perfect situational awareness.
              Whether deployed in{" "}
              <span className="text-primary">On-Prem Air-Gapped</span> environments or
              hybrid cloud stacks, OctaClaw maintains a cryptographic chain of custody
              for every decision made by the autonomous swarm.
            </p>
          </div>

          <div className="space-y-4 border-l border-white/10 pl-12 hidden lg:block">
            <p className="text-slate-600">// METRICS_FEED</p>

            <div className="flex justify-between items-center text-xs">
              <span>LATENCY_MS</span>
              <span className="text-primary">0.00042</span>
            </div>
            <div className="w-full h-1 bg-white/5 overflow-hidden">
              <div className="w-3/4 h-full bg-primary/40"></div>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span>THROUGHPUT_TPS</span>
              <span className="text-primary">45,900</span>
            </div>
            <div className="w-full h-1 bg-white/5 overflow-hidden">
              <div className="w-1/2 h-full bg-accent-red/40"></div>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span>SECURITY_LOCK</span>
              <span className="text-primary">ENABLED</span>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-[10px] text-slate-600 uppercase">
              Warning: Unauthorized access to the orchestration kernel will trigger
              immediate node incineration protocols.
            </div>
          </div>
        </div>
      </div>

      <div className="h-px bg-accent-red/30 mt-6"></div>
    </section>
  );
}
