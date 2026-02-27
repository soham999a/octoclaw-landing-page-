"use client";

import { useState } from "react";

export function ProductDemo() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <section className="max-w-7xl mx-auto px-6 mb-40">
      <div className="text-center mb-12">
        <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-4">
          See It In Action
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Watch OctaClaw orchestrate <br /> your entire infrastructure
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Real-time agent coordination across 8 autonomous arms
        </p>
      </div>

      {/* Tab navigation */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {["dashboard", "deployment", "monitoring"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all ${
              activeTab === tab
                ? "bg-primary text-black"
                : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Demo container */}
      <div className="relative glass border border-white/10 rounded-lg overflow-hidden">
        {/* Fake browser chrome */}
        <div className="bg-black/40 border-b border-white/10 px-4 py-3 flex items-center gap-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-red/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-primary/50"></div>
          </div>
          <div className="flex-1 text-center text-slate-500 text-sm font-mono">
            octaclaw.ai/dashboard
          </div>
        </div>

        {/* Demo content */}
        <div className="aspect-video bg-gradient-to-br from-background-dark via-accent-red/5 to-primary/5 p-8">
          {activeTab === "dashboard" && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📊</div>
                <div className="text-2xl font-bold text-white mb-2">
                  Real-Time Dashboard
                </div>
                <div className="text-slate-400">
                  Monitor all 8 agent arms simultaneously
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
                  {[
                    { label: "Active Agents", value: "77" },
                    { label: "Tasks/sec", value: "45.9K" },
                    { label: "Uptime", value: "99.99%" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-black/40 p-4 rounded">
                      <div className="text-2xl font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "deployment" && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🚀</div>
                <div className="text-2xl font-bold text-white mb-2">
                  60-Second Deployment
                </div>
                <div className="text-slate-400 mb-8">
                  From zero to production in under a minute
                </div>
                <div className="max-w-md mx-auto bg-black/60 p-6 rounded font-mono text-left text-sm">
                  <div className="text-primary mb-2">$ octaclaw deploy</div>
                  <div className="text-slate-500">
                    ✓ Initializing kernel...<br />
                    ✓ Deploying 8 agent arms...<br />
                    ✓ Establishing neural mesh...<br />
                    ✓ Running health checks...<br />
                  </div>
                  <div className="text-primary mt-2">
                    ✓ Deployment complete in 47s
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "monitoring" && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📈</div>
                <div className="text-2xl font-bold text-white mb-2">
                  Real-Time Monitoring
                </div>
                <div className="text-slate-400">
                  Track every decision across your agent swarm
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <button className="px-8 py-4 bg-primary text-black font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all teal-glow rounded">
            Request Live Demo →
          </button>
        </div>
      </div>
    </section>
  );
}
