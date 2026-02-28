import { EmailForm } from "./EmailForm";

export function FinalCTA() {
  return (
    <section className="relative bg-black py-32 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-[radial-gradient(ellipse_at_bottom,rgba(255,45,45,0.2)_0%,transparent_70%)] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
          Ready to deploy controlled autonomy?
        </h2>
        
        <p className="text-slate-400 mb-12 text-lg max-w-2xl mx-auto">
          Join defense-tech leaders who've secured their competitive advantage. 
          <span className="text-primary font-semibold"> No credit card required.</span>
        </p>

        <EmailForm buttonText="Get Started" />

        <div className="mt-8 flex items-center justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-primary">✓</span>
            <span>Deploy in 60s</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary">✓</span>
            <span>SOC2 Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary">✓</span>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
