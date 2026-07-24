import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#070a13] py-32 px-4 text-center border-b border-slate-900">
      {/* Visual Tech Background Layer */}
      <div 
        className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none mix-blend-screen mix-blend-color-dodge"
        style={{ 
          backgroundImage: `url('https://unsplash.com')` 
        }}
      ></div>

      {/* 🌟 ENHANCED UPGRADED TECH GRID LINES (More Noticeable) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d418_1px,transparent_1px),linear-gradient(to_bottom,#06b6d418_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none shadow-[inset_0_0_100px_rgba(7,10,19,0.8)]"></div>
      
      {/* Radial Neon Central Glow Pod */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Content Layout */}
      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        <div className="inline-flex items-center space-x-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.1)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span>ENTERPRISE SYSTEM ARCHITECTURE</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white leading-none">
          Next-Generation <br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(6,182,212,0.2)]">
            Digital Engineering
          </span>
        </h1>
        
        <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Saitrox Industries deploys microservices platforms, compiling robust web interfaces engineered for strict enterprise computing scale.
        </p>
        
        <div className="pt-6">
          <Link 
            href="/contact" 
            className="inline-block relative group overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_35px_rgba(6,182,212,0.45)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
            Initiate System Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
