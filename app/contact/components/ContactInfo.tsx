export default function ContactInfo() {
  return (
    <section className="space-y-8 max-w-xl mx-auto text-left w-full">
      
      {/* 📍 Contact Details Card - Now Dark and Sleek Like the Map! */}
      <div className="bg-[#0f1422] p-6 rounded-2xl border border-slate-800/60 shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out group/info cursor-pointer hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-1.5">
        
        {/* Glowing Cyan Border Heading */}
        <h2 className="text-2xl font-black text-white mb-4 tracking-tight border-l-4 border-cyan-500 pl-3 transition-colors duration-300 group-hover/info:text-cyan-400">
          Contact Details
        </h2>
        
        {/* High-Contrast Technical Text Fields */}
        <div className="space-y-3 text-sm text-slate-400">
          <p className="flex items-center gap-2 transition-colors duration-300 group-hover/info:text-slate-300">
            <span className="text-cyan-400 font-bold">📍</span> 
            <span><strong>Office Address:</strong> House 11/A, Road 92, Gulshan-2, Dhaka 1212</span>
          </p>
          <p className="flex items-center gap-2 transition-colors duration-300 group-hover/info:text-slate-300">
            <span className="text-cyan-400 font-bold">📞</span> 
            <span><strong>Phone:</strong> +880 1766-554433</span>
          </p>
          <p className="flex items-center gap-2 transition-colors duration-300 group-hover/info:text-slate-300">
            <span className="text-cyan-400 font-bold">✉️</span> 
            <span><strong>Email:</strong> info@pu.edu.bd</span>
          </p>
        </div>
      </div>
      
      {/* 🗺️ Hyperlinked Interactive Cyber-Grid Map Frame */}
      <div className="bg-[#0f1422] p-4 rounded-2xl border border-slate-800/60 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
        <h3 className="text-lg font-bold text-white mb-3 tracking-tight">Our Location Map</h3>
        
        <a 
          href="https://www.google.com/maps/place/Presidency+University/@23.796389,90.4148072,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c7a5d8fd74a5:0x43e3fb5fbe432d06!8m2!3d23.796389!4d90.4173821!16s%2Fm%2F0271h99?entry=ttu&g_ep=EgoyMDI2MDcyMS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"             
          rel="noopener noreferrer"   
          title="Click to launch real Google Maps node"
          className="w-full h-64 rounded-xl overflow-hidden border border-slate-800 relative bg-[#070a13] flex flex-col items-center justify-center group/map select-none cursor-pointer block transition-all duration-300 hover:border-cyan-500/40"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d415_1px,transparent_1px),linear-gradient(to_bottom,#06b6d415_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] transition-all duration-500 group-hover/map:scale-105"></div>
          
          <div className="absolute w-32 h-32 rounded-full border border-cyan-500/10 animate-pulse"></div>
          <div className="absolute w-48 h-48 rounded-full border border-cyan-500/5 animate-ping duration-1000"></div>

          <div className="relative z-10 flex flex-col items-center space-y-2">
            <div className="w-4 h-4 bg-cyan-400 rounded-full animate-bounce shadow-[0_0_15px_rgba(6,182,212,0.8)] relative">
              <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-75"></span>
            </div>
            <div className="bg-[#0f1422]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/30 text-center transition-all group-hover/map:border-cyan-400 group-hover/map:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <p className="text-[11px] font-black text-white tracking-wider">PRESIDENCY UNIVERSITY NODE</p>
              <p className="text-[9px] font-mono text-cyan-400 mt-0.5">LAT: 23.7964° N | LON: 90.4148° E</p>
              <p className="text-[8px] uppercase tracking-widest text-slate-500 font-bold mt-1 group-hover/map:text-cyan-400 transition-colors">↳ CLICK TO LAUNCH LIVE MAP</p>
            </div>
          </div>
          
          <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-500 tracking-widest uppercase">
            [ Interactive Node ]
          </div>
        </a>
      </div>
    </section>
  );
}
