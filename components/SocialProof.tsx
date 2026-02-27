"use client";

export function SocialProof() {
  const companies = [
    "PALANTIR",
    "ANDURIL", 
    "SHIELD AI",
    "SCALE AI",
    "DATABRICKS",
    "SNOWFLAKE"
  ];

  return (
    <section className="border-y border-white/5 py-12 mb-32 bg-black/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-600 font-mono text-xs tracking-[0.3em] uppercase mb-8">
          Trusted by defense-tech leaders
        </p>
        
        <div className="flex items-center justify-center gap-12 flex-wrap opacity-40 hover:opacity-60 transition-opacity">
          {companies.map((company, i) => (
            <div 
              key={i}
              className="font-bold text-slate-500 text-lg tracking-wider hover:text-primary transition-colors cursor-default"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
