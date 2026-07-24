import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="bg-[#0b0f19] border-b border-cyan-500/20 text-slate-100 p-4 sticky top-0 z-50 backdrop-blur-md bg-opacity-95 shadow-[0_4px_20px_rgba(6,182,212,0.05)]">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Left Side: Real Logo Image */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-cyan-500/30 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all duration-300">
            <Image 
              src="/logo.png" 
              alt="Saitrox Logo" 
              fill
              className="object-cover scale-110"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-blue-400 transition-all duration-300">
              SAITROX
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
              INDUSTRIES
            </span>
          </div>
        </Link>

        {/* Right Side: Animated Navigation Links */}
        <div className="space-x-6 text-sm font-medium tracking-wide">
          {[
            { label: "Home", path: "/" },
            { label: "About", path: "/about" },
            { label: "Services", path: "/services" },
            { label: "Contact", path: "/contact" }
          ].map((link) => (
            <Link 
              key={link.path}
              href={link.path} 
              className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
