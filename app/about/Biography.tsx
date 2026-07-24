export default function Biography() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto bg-white">
      {/* Interactive Card Container with smooth 500ms inverted theme transition */}
      <div className="bg-slate-50 p-8 md:p-12 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden group cursor-pointer transition-all duration-500 ease-out hover:bg-[#090d16] hover:border-cyan-500/50 hover:shadow-[0_10px_40px_rgba(6,182,212,0.15)] hover:-translate-y-1.5">
        
        {/* Subtle decorative glowing orb */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl transition-all duration-500 group-hover:bg-cyan-500/10"></div>
        
        {/* Card Header Title */}
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight flex items-center transition-colors duration-500 group-hover:text-white">
          <span className="text-cyan-600 mr-2.5 transition-colors duration-500 group-hover:text-cyan-400">▪</span> 
          Our Structural Journey
        </h2>
        
        {/* First Descriptive Paragraph */}
        <p className="text-slate-600 leading-relaxed mb-4 text-sm md:text-base transition-colors duration-500 group-hover:text-slate-300">
          Founded in 2024, Saitrox Industries started with a simple vision: to bridge the gap between complex low-level engineering and beautiful, user-centered web systems. What began as a tiny two-person research collective has rapidly scaled into a high-tier digital architecture boutique.
        </p>
        
        {/* Second Highlighted Paragraph */}
        <p className="text-slate-700 font-medium leading-relaxed text-sm md:text-base transition-colors duration-500 group-hover:text-slate-400 group-hover:font-normal">
          We specialize in helping fast-growing global startups deploy high-performance web platforms. Our core philosophy centers around execution speed, pixel-perfect clean layouts, and writing sustainable code topologies that scale seamlessly with your daily operational vectors.
        </p>
      </div>
    </section>
  );
}
