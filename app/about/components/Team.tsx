import Image from 'next/image';

export default function Team() {
  const members = [
    { 
      name: "Alex Rivera", 
      role: "Lead Full-Stack Developer", 
      imageSrc: "/Alex Rivera.jpg" // 🌟 Clean path without empty spaces
    },
    { 
      name: "Lisa Su", 
      role: "Head of UI/UX Design", 
      imageSrc: "/Lisa Su.jpg" // 🌟 Clean path without empty spaces
    },
    { 
      name: "Jensen Huang", 
      role: "Project Systems Manager", 
      imageSrc: "/Jensen Huang.jpg" // 🌟 Clean path without empty spaces
    }
  ];

  return (
    <section className="py-24 px-4 bg-[#070a13] border-t border-slate-900 text-center relative overflow-hidden">
      {/* Immersive Dark Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d408_1px,transparent_1px),linear-gradient(to_bottom,#06b6d408_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">Human Infrastructure</div>
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-16">
          Meet Our Engineering Core
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {members.map((member, idx) => (
            <div 
              key={idx} 
              className="bg-[#090d16]/90 backdrop-blur-sm p-8 rounded-2xl border border-slate-800/40 transition-all duration-500 ease-out group cursor-pointer hover:bg-[#0f1422] hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-2"
            >
              {/* 📷 Real Team Image Frame Container */}
              <div className="w-24 h-24 rounded-full border-2 border-slate-800 p-1 mx-auto mb-6 transition-all duration-500 ease-out cursor-pointer group-hover:scale-105 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] overflow-hidden relative">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image 
                    src={member.imageSrc} 
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105" // 🌟 Fixed heads clipping with object-top
                  />
                </div>
              </div>
              
              {/* Text Meta */}
              <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-400">
                {member.name}
              </h3>
              <p className="text-slate-400 text-sm mt-1 transition-colors duration-300 group-hover:text-slate-200">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
