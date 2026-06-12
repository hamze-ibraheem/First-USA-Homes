export default function Footer() {
  return (
    <footer className="bg-[#0A1D37] py-10 text-[9px] text-slate-400 font-medium tracking-widest uppercase border-t-0">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center text-center">
            <span>&copy; {new Date().getFullYear()} First USA Homes Realty</span>
            <span className="hidden sm:inline">|</span>
            <span>123 Main St, Suite 400, USA</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center text-center">
            <a href="mailto:hello@firstusahomes.com" className="text-[#D4AF37] hover:text-white transition-colors">HELLO@FIRSTUSAHOMES.COM</a>
            <span className="hidden sm:inline">|</span>
            <a href="tel:55501234567" className="hover:text-white transition-colors">555.0123.4567</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
