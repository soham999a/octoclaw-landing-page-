const features = [
  {
    icon: "shield_person",
    title: "Enterprise-First Security",
    description:
      "Zero-trust architecture with hardware-level red-line protocol enforcement. Secure by design, isolated by default.",
  },
  {
    icon: "bolt",
    title: "< 1 Minute Setup",
    description:
      "Deploy complex multi-agent workflows across your entire infrastructure in under 60 seconds with our containerized node mesh.",
  },
  {
    icon: "memory",
    title: "77+ Autonomous Agents",
    description:
      "A classified library of pre-configured autonomous agents built for data triage, threat detection, and logistics automation.",
  },
];

export function FeatureCards() {
  return (
    <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
      {features.map((feature, index) => (
        <div
          key={index}
          className="group p-8 glass border border-white/5 border-red-top hover:border-primary/50 transition-all duration-500"
        >
          <div className="size-12 rounded-full flex items-center justify-center text-primary mb-6 teal-glow group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl">
              {feature.icon}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">
            {feature.title}
          </h3>
          <p className="text-slate-400 font-light leading-relaxed">
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}
