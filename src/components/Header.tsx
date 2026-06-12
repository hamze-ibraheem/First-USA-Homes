import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white border-b border-slate-100 z-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-[#0A1D37] flex items-center justify-center rounded-sm rotate-45 group shrink-0">
              <div className="-rotate-45 text-[#D4AF37] font-bold text-xl">F</div>
            </div>
            <div className="flex flex-col leading-tight ml-4">
              <span className="text-lg font-black tracking-tighter text-[#0A1D37] uppercase">
                First USA Homes
              </span>
              <span className="text-[10px] tracking-[0.2em] font-semibold text-[#D4AF37] -mt-1 uppercase">
                Realty Group
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-[#0A1D37] transition-colors">Services</a>
            <a href="#why-us" className="hover:text-[#0A1D37] transition-colors">Why Us</a>
            <a href="#testimonials" className="hover:text-[#0A1D37] transition-colors">Reviews</a>
            <a href="tel:5551234567" className="font-bold text-[#0A1D37] flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></span> (555) 123-4567
            </a>
            <a href="#contact" className="bg-[#0A1D37] text-[#D4AF37] px-6 py-2 rounded-sm font-bold border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A1D37] transition-all text-xs tracking-widest uppercase">
              Free Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#0A1D37] hover:text-[#D4AF37] transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white pb-6 px-8 border-t border-slate-100 shadow-xl flex flex-col gap-4">
          <a href="#services" onClick={() => setIsOpen(false)} className="block pt-4 font-bold text-[#0A1D37] text-sm uppercase tracking-widest">Services</a>
          <a href="#why-us" onClick={() => setIsOpen(false)} className="block font-bold text-[#0A1D37] text-sm uppercase tracking-widest">Why Us</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)} className="block font-bold text-[#0A1D37] text-sm uppercase tracking-widest">Reviews</a>
          <div className="flex items-center gap-2 text-[#0A1D37] mt-2">
            <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></span>
            <span className="font-bold tracking-wide">(555) 123-4567</span>
          </div>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block text-center bg-[#0A1D37] text-[#D4AF37] px-6 py-3 rounded-sm font-bold border border-[#D4AF37] mt-4 text-xs tracking-widest uppercase">
            Free Consultation
          </a>
        </div>
      )}
    </header>
  );
}
