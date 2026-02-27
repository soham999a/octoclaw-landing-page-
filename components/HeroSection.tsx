import { EmailForm } from "./EmailForm";

export function HeroSection() {
  return (
    <section className="max-w-5xl mx-auto px-6 text-center mb-32">
      <p className="font-mono text-accent-red text-sm tracking-[0.3em] mb-6 uppercase">
        // Enterprise AI Orchestration
      </p>
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.95] text-white">
        Control all 8 arms <br /> of your enterprise.
      </h1>
      <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 font-light leading-relaxed">
        Autonomous agent orchestration for high-stakes defense-tech stacks.
        Deploy, monitor, and scale sovereign intelligence in restricted environments.
      </p>
      <EmailForm />
    </section>
  );
}
