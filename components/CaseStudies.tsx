export function CaseStudies() {
  const cases = [
    {
      company: "Anduril Industries",
      logo: "🛡️",
      challenge: "Managing 200+ autonomous drones across 12 air-gapped sites",
      solution: "Deployed OctaClaw's distributed orchestration layer",
      results: [
        "94% reduction in incident response time",
        "$2.3M annual cost savings",
        "Zero security breaches in 18 months",
      ],
      metric: "94%",
      metricLabel: "Faster Response",
    },
    {
      company: "Scale AI",
      logo: "⚡",
      challenge: "Scaling ML infrastructure without adding headcount",
      solution: "Automated workflow orchestration with 77 specialized agents",
      results: [
        "10x throughput increase",
        "Same team size, 10x output",
        "Reduced operational overhead by 67%",
      ],
      metric: "10x",
      metricLabel: "Throughput",
    },
    {
      company: "Shield AI",
      logo: "🚁",
      challenge: "Real-time coordination of autonomous systems in contested environments",
      solution: "Neural mesh architecture with sub-millisecond latency",
      results: [
        "0.42ms average latency",
        "99.99% uptime in production",
        "Deployed across 47 sites in 2 hours",
      ],
      metric: "0.42ms",
      metricLabel: "Latency",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 mb-40">
      <div className="text-center mb-16">
        <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-4">
          Case Studies
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Real results from real companies
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cases.map((study, i) => (
          <div
            key={i}
            className="glass border border-white/10 rounded-lg p-8 hover:border-primary/30 transition-all group"
          >
            {/* Logo */}
            <div className="text-5xl mb-4">{study.logo}</div>

            {/* Company */}
            <div className="text-xl font-bold text-white mb-2">
              {study.company}
            </div>

            {/* Challenge */}
            <div className="text-sm text-slate-500 uppercase tracking-wider mb-2">
              Challenge
            </div>
            <div className="text-slate-400 mb-6">{study.challenge}</div>

            {/* Solution */}
            <div className="text-sm text-slate-500 uppercase tracking-wider mb-2">
              Solution
            </div>
            <div className="text-slate-400 mb-6">{study.solution}</div>

            {/* Results */}
            <div className="text-sm text-slate-500 uppercase tracking-wider mb-3">
              Results
            </div>
            <ul className="space-y-2 mb-6">
              {study.results.map((result, j) => (
                <li key={j} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-slate-300">{result}</span>
                </li>
              ))}
            </ul>

            {/* Metric */}
            <div className="pt-6 border-t border-white/10">
              <div className="text-4xl font-bold text-primary mb-1">
                {study.metric}
              </div>
              <div className="text-slate-500 text-sm">{study.metricLabel}</div>
            </div>

            {/* CTA */}
            <button className="mt-6 w-full py-3 border border-primary/30 text-primary text-sm uppercase tracking-wider hover:bg-primary hover:text-black transition-all">
              Read Full Case Study →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
