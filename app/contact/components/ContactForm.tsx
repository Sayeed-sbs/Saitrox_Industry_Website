"use client";

export default function ContactForm() {
  return (
    <section className="p-8 bg-slate-50 border border-slate-200/60 rounded-2xl max-w-xl mx-auto shadow-sm transition-all duration-500 ease-out group cursor-pointer hover:bg-[#090d16] hover:border-cyan-500/50 hover:shadow-[0_10px_40px_rgba(6,182,212,0.15)] hover:-translate-y-1.5">
      {/* Form Heading */}
      <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center tracking-tight transition-colors duration-500 group-hover:text-white">
        Send Us a Message
      </h2>
      
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 transition-colors duration-500 group-hover:text-slate-400">
            Full Name
          </label>
          <input 
            type="text" 
            className="w-full px-4 py-2.5 bg-white text-slate-900 placeholder-slate-500 font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all group-hover:bg-[#0f1422] group-hover:text-white group-hover:border-slate-800 group-hover:placeholder-slate-400" 
            placeholder="e.g. Alex Rivera" 
          />
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 transition-colors duration-500 group-hover:text-slate-400">
            Email Address
          </label>
          <input 
            type="email" 
            className="w-full px-4 py-2.5 bg-white text-slate-900 placeholder-slate-500 font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all group-hover:bg-[#0f1422] group-hover:text-white group-hover:border-slate-800 group-hover:placeholder-slate-400" 
            placeholder="you@example.com" 
          />
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 transition-colors duration-500 group-hover:text-slate-400">
            Your Message
          </label>
          <textarea 
            rows={4} 
            className="w-full px-4 py-2.5 bg-white text-slate-900 placeholder-slate-500 font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all group-hover:bg-[#0f1422] group-hover:text-white group-hover:border-slate-800 group-hover:placeholder-slate-400" 
            placeholder="Describe your project requirements..."
          ></textarea>
        </div>
        
        {/* Animated Neon Button */}
        <button 
          type="submit" 
          className="w-full relative group/btn overflow-hidden bg-gradient-to-r from-cyan-600 to-blue-700 cursor-pointer hover:from-cyan-500 hover:to-blue-600 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300"
        >
          <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover/btn:-translate-x-80 ease"></span>
          Initialize Secure Handshake
        </button>
      </form>
    </section>
  );
}
