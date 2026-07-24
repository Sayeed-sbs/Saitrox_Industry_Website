import Biography from "./Biography";
import Team from "./components/Team";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* 🌌 UNIFIED: Deep Slate Tech Header (Matches Services Page!) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1e293b] to-[#0f172a] pt-32 pb-24 text-center border-b border-slate-900">
        
        {/* Soft diagonal flare accents */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#06b6d415,transparent)] pointer-events-none"></div>

        <div className="relative z-10 space-y-3 px-4">
          <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.2)]">
            Corporate Intelligence Protocol
          </div>
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-300 bg-clip-text text-transparent tracking-tight">
            About Our Syndicate
          </h1>
          <p className="text-slate-300 font-medium text-sm max-w-sm mx-auto leading-relaxed">
            The passion, engineering, and data-driven minds behind Saitrox infrastructure.
          </p>
        </div>
      </div>
      
      <Biography />
      <Team />
    </div>
  );
}
