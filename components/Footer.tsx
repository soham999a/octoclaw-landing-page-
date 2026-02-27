import { OctopusIcon } from "./OctopusIcon";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <OctopusIcon className="text-accent-red" size={16} />
          <span className="text-sm font-bold tracking-widest uppercase">
            OctaClaw
          </span>
        </div>

        <div className="font-mono text-[10px] tracking-widest text-slate-600 uppercase flex gap-8">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            End User License
          </a>
        </div>

        <div className="text-[10px] font-mono text-slate-700">
          © 2024 OCTACLAW INDUSTRIES. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
