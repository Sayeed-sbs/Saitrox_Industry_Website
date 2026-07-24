import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const socials = [
    {
      name: "GitHub",
      url: "https://github.com",
      svgPath: "M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      svgPath: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com",
      svgPath: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    },
    {
      name: "YouTube",
      url: "https://youtube.com",
      svgPath: "M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      svgPath: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
    },
    {
      name: "Discord",
      url: "https://discord.com",
      svgPath: "M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.075.075 0 0 1-.006.127 12.298 12.298 0 0 1-1.873.894.077.077 0 0 1-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z"
    }

  ];

  return (
    <footer className="bg-[#070a13] text-slate-500 pt-16 pb-10 border-t border-slate-900 shadow-[0_-4px_30px_rgba(0,0,0,0.4)]">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Main Columns Matrix */}
        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-slate-900/80">
          
          {/* Column 1: Brand Info & Real Logo */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group w-fit">
              <div className="relative w-9 h-9 overflow-hidden rounded-lg border border-cyan-500/20 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.3)] transition-all duration-300">
                <Image 
                  src="/logo.png" 
                  alt="Saitrox Logo" 
                  fill
                  className="object-cover scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  SAITROX
                </span>
                <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
                  INDUSTRIES
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Engineered for global web infrastructure, premium system architecture, and cutting-edge digital development layers.
            </p>
          </div>

          {/* Column 2: Quick Links Navigation Matrix */}
          <div>
            <h3 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-4 border-l-2 border-cyan-500 pl-3">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home Base", path: "/" },
                { label: "Corporate About", path: "/about" },
                { label: "Architecture Services", path: "/services" },
                { label: "Secure Contact", path: "/contact" }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    href={link.path}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-xs flex items-center group"
                  >
                    <span className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 mr-1.5">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Connectivity Nodes */}
          <div>
            <h3 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-4 border-l-2 border-cyan-500 pl-3">
              Connect Channels
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Follow our structural deployment commits and network pipeline metrics.
            </p>
            <div className="flex space-x-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Saitrox on ${social.name}`}
                  className="w-9 h-9 bg-[#0f1422] border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 group"
                >
                  <svg 
                    className="w-4 h-4 fill-current transform group-hover:scale-110 transition-transform duration-300" 
                    viewBox="0 0 24 24"
                  >
                    <path d={social.svgPath} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Panel: Legal Matrix */}
        <div className="text-[11px] text-slate-600 pt-8 tracking-wider flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            © {new Date().getFullYear()} Saitrox Industries. Universal Enterprise Solutions.
          </div>
          <div className="text-[10px] text-slate-700 font-medium">
            BUILT WITH NEXT.JS 16 & TAILWIND CSS
          </div>
        </div>

      </div>
    </footer>
  );
}
