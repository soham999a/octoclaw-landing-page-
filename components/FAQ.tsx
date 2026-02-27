"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How long does deployment actually take?",
    a: "Most customers are fully deployed in under 60 seconds. Our containerized architecture means you can go from zero to production faster than making coffee.",
  },
  {
    q: "Can OctaClaw work in air-gapped environments?",
    a: "Absolutely. OctaClaw was built for defense-tech from day one. We support fully air-gapped deployments with no external dependencies.",
  },
  {
    q: "What's your uptime SLA?",
    a: "We guarantee 99.99% uptime with our enterprise plan. Our distributed architecture means no single point of failure.",
  },
  {
    q: "How does pricing work?",
    a: "We offer custom enterprise pricing based on your infrastructure size and requirements. Most customers see ROI within 3 months. Book a demo to get a custom quote.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We're SOC 2 Type II certified, ISO 27001 compliant, and built on zero-trust architecture. Your data never leaves your infrastructure.",
  },
  {
    q: "Can I try it before committing?",
    a: "Yes! We offer a 30-day pilot program for qualified enterprises. No credit card required to start.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="max-w-4xl mx-auto px-6 mb-40">
      <div className="text-center mb-16">
        <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-4">
          FAQ
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Questions? We've got answers.
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="glass border border-white/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 flex items-center justify-between text-left"
            >
              <span className="text-white font-semibold text-lg pr-4">
                {faq.q}
              </span>
              <span
                className={`text-primary text-2xl transition-transform ${
                  openIndex === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {openIndex === i && (
              <div className="px-8 pb-6 text-slate-400 leading-relaxed animate-slide-down">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-400 mb-4">Still have questions?</p>
        <button className="px-8 py-3 border border-primary/30 text-primary uppercase tracking-wider text-sm hover:bg-primary hover:text-black transition-all">
          Book a Demo Call →
        </button>
      </div>
    </section>
  );
}
