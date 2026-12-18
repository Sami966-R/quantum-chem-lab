import { Github } from "lucide-react";

const SiteFooter = () => (
  <footer className="relative mt-20">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="bg-gradient-to-r from-orange-400 via-purple-400 to-cyan-400 bg-clip-text font-mono text-sm font-bold text-transparent">
          QUANTACURE
        </p>
        <p className="text-xs text-gray-400">
          Quanta Cure © 2025 — Molecular Binding Affinity.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Sami966-R/quantum-chem-lab" className="flex items-center gap-2 hover:text-cyan-400"><Github size={16} /> Frontend</a>
          <a href="https://github.com/Sami966-R/fastapi-backend" className="flex items-center gap-2 hover:text-cyan-400"><Github size={16} /> Backend</a>
        </div>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
