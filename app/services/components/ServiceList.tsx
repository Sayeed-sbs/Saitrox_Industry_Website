export default function ServiceList() {
  const offerings = [
    { title: "Web Design", desc: "Crafting beautiful, intuitive interfaces tailored to your brand identity." },
    { title: "App Development", desc: "Building scalable native applications for seamless mobile user systems." },
    { title: "SEO Optimization", desc: "Enhancing organic search visibility to maximize target audience traffic." }
  ];

  return (
    <section className="py-24 px-4 bg-white max-w-6xl mx-auto text-center">
      {/* 🌟 Fully Visible Section Badge & Gradient Title */}
      <div className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-3">Capabilities</div>
      <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-16">
        <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-700 bg-clip-text text-transparent">
          Our Specialized Services
        </span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8 text-left">
        {offerings.map((service, idx) => (
          <div 
            key={idx} 
            className="p-8 bg-slate-50 border border-slate-200/60 rounded-2xl shadow-sm cursor-pointer transition-all duration-500 ease-out hover:bg-slate-900 hover:border-cyan-500/50 hover:text-white hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:-translate-y-2 group"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-3 transition-colors duration-500 group-hover:text-cyan-400">
              {service.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed transition-colors duration-500 group-hover:text-slate-300">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
