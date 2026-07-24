export default function Features() {
  const points = [
    { 
      title: "Distributed Core Architecture", 
      desc: "Server-optimized compilation engines pipeline blazingly fast interaction response vectors worldwide." 
    },
    { 
      title: "React 19 Protocol Stack", 
      desc: "Engineered cleanly on top of pristine type-safe microservice systems utilizing TypeScript declarations safely." 
    },
    { 
      title: "Fluid Pixel Scalability", 
      desc: "Dynamic rendering topologies adjust automatically to present beautiful display assets across device layouts." 
    }
  ];

  return (
    <section className="py-24 px-4 bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* 🌟 New Mini Upper Tracking Badge */}
        <div className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-3">
          Core Competencies
        </div>

        {/* 🎨 Heading with the EXACT same matching gradient as Digital Engineering */}
        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none mb-4">
          <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
            System Optimization Pillars
          </span>
        </h2>

        {/* 📝 New Section Subtext to fill the empty space */}
        <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base mb-16 leading-relaxed">
          Discover how our core technical frameworks maximize computation workflows and deliver robust security structures for global architectures.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {points.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[#090d16] p-8 rounded-2xl border border-slate-900/10 transition-all duration-500 ease-out group cursor-pointer hover:bg-[#0f1422] hover:border-cyan-500/60 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:-translate-y-2"
            >
              {/* Animated Number Badge */}
              <div className="w-12 h-12 bg-cyan-500/5 text-cyan-400 rounded-xl flex items-center justify-center font-black text-lg mb-6 border border-cyan-500/10 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300">
                0{idx + 1}
              </div>
              
              {/* Animated Heading Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                {item.title}
              </h3>
              
              {/* Body Text */}
              <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
