export default function Pricing() {
  const plans = [
    { name: "Starter Tier", price: "$49", features: ["1 Production Deployment", "Custom Tailwind CSS Layout", "Standard Email Architecture"] },
    { name: "Growth Tier", price: "$149", features: ["Unlimited Systems", "Full Next.js Core Optimization", "24/7 Priority Support Handler"] }
  ];

  return (
    <section className="py-24 px-4 bg-[#070a13] border-t border-slate-900 text-center relative overflow-hidden">
      {/* Tech Grid Overlay Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d408_1px,transparent_1px),linear-gradient(to_bottom,#06b6d408_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Scalable Matrix</div>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-16">
          Flexible System Packages
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 text-center">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className="bg-[#090d16]/90 backdrop-blur-sm border border-slate-800/50 p-10 rounded-2xl transition-all duration-500 ease-out group cursor-pointer hover:bg-[#0f1422] hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-2"
            >
              <h3 className="text-xl font-black text-slate-400 mb-2 transition-colors duration-300 group-hover:text-white">
                {plan.name}
              </h3>
              
              <div className="text-4xl md:text-5xl font-black text-cyan-400 my-6 transition-all duration-300 group-hover:scale-105 drop-shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                {plan.price}
                <span className="text-base font-normal text-slate-500 ml-1">/mo</span>
              </div>
              
              <ul className="space-y-4 mb-8 text-sm text-slate-400 text-left border-t border-slate-800/80 pt-6">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center space-x-2">
                    <span className="text-cyan-500 font-bold">✓</span>
                    <span className="transition-colors duration-300 group-hover:text-slate-300">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Action Button for the Package */}
              <div className="w-full bg-[#121829] border border-slate-800 text-slate-300 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent font-bold py-3 rounded-xl transition-all duration-300 text-sm">
                Deploy This Node
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
