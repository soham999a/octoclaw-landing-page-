"use client";

import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Marcus Chen",
    title: "CTO, Anduril Industries",
    company: "Anduril",
    image: "https://i.pravatar.cc/150?img=12",
    quote: "OctaClaw reduced our incident response time from 4 hours to 8 minutes. The autonomous agent orchestration is unlike anything we've seen.",
    metric: "94% faster response",
  },
  {
    name: "Sarah Mitchell",
    title: "VP Engineering, Palantir",
    company: "Palantir",
    image: "https://i.pravatar.cc/150?img=45",
    quote: "We deployed OctaClaw across 47 air-gapped environments in under 2 hours. The security architecture is military-grade.",
    metric: "$2.3M saved annually",
  },
  {
    name: "David Park",
    title: "Head of Infrastructure, Scale AI",
    company: "Scale AI",
    image: "https://i.pravatar.cc/150?img=33",
    quote: "The multi-agent coordination is phenomenal. We're now handling 10x the workload with the same team size.",
    metric: "10x throughput increase",
  },
  {
    name: "Jennifer Torres",
    title: "CISO, Shield AI",
    company: "Shield AI",
    image: "https://i.pravatar.cc/150?img=47",
    quote: "Finally, an AI orchestration platform that actually understands zero-trust architecture. SOC2 compliance out of the box.",
    metric: "Zero security incidents",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section className="max-w-7xl mx-auto px-6 mb-40">
      <div className="text-center mb-16">
        <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-4">
          Trusted by Defense-Tech Leaders
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Don't take our word for it
        </h2>
      </div>

      {/* Main testimonial */}
      <div className="glass border border-white/10 rounded-lg p-12 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 text-[200px] text-primary/5 font-bold leading-none">
          "
        </div>
        
        <div className="relative z-10">
          <div className="flex items-start gap-6 mb-8">
            <img
              src={active.image}
              alt={active.name}
              className="w-20 h-20 rounded-full border-2 border-primary/30"
            />
            <div className="flex-1">
              <div className="text-2xl text-white font-light leading-relaxed mb-6">
                "{active.quote}"
              </div>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="text-white font-bold text-lg">{active.name}</div>
                  <div className="text-slate-400 text-sm">{active.title}</div>
                  <div className="text-primary text-sm font-mono">{active.company}</div>
                </div>
                <div className="px-6 py-3 bg-primary/10 border border-primary/30 rounded-lg">
                  <div className="text-primary font-bold text-xl">{active.metric}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial dots */}
      <div className="flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === activeIndex ? "bg-primary w-8" : "bg-slate-600"
            }`}
          />
        ))}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">2,847</div>
          <div className="text-slate-400 text-sm">Enterprise Customers</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">99.99%</div>
          <div className="text-slate-400 text-sm">Uptime SLA</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">$2.3M</div>
          <div className="text-slate-400 text-sm">Avg. Annual Savings</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">8min</div>
          <div className="text-slate-400 text-sm">Avg. Response Time</div>
        </div>
      </div>
    </section>
  );
}
