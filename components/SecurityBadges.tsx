export function SecurityBadges() {
  const badges = [
    { name: "SOC 2 Type II", icon: "🔒" },
    { name: "ISO 27001", icon: "🛡️" },
    { name: "GDPR Compliant", icon: "🇪🇺" },
    { name: "HIPAA Ready", icon: "🏥" },
    { name: "FedRAMP", icon: "🏛️" },
    { name: "Zero Trust", icon: "🔐" },
  ];

  return (
    <div className="border-y border-white/5 py-12 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-600 font-mono text-xs tracking-[0.3em] uppercase mb-8">
          Enterprise-Grade Security & Compliance
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-4 glass border border-white/5 rounded-lg hover:border-primary/30 transition-all group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {badge.icon}
              </div>
              <div className="text-slate-400 text-xs text-center font-mono">
                {badge.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
