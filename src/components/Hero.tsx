export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-[#0A1D37] relative overflow-hidden flex flex-col justify-center">
      <div className="absolute -right-16 -top-16 w-64 h-64 md:w-96 md:h-96 border-[1px] border-[#D4AF37]/20 rotate-12"></div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-10 w-full mt-12 md:mt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 uppercase tracking-tight">
            Your Trusted Partner in <br className="hidden md:block"/><span className="text-[#D4AF37]">Buying & Selling</span> Homes
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-light mb-10 max-w-md">
            Precision, integrity, and local expertise for the American market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="px-8 py-3 bg-[#D4AF37] text-[#0A1D37] rounded-sm font-bold shadow-lg hover:brightness-110 transition-all text-sm tracking-widest uppercase text-center inline-block">
              Browse Listings
            </a>
            <a href="#contact" className="px-8 py-3 bg-transparent border border-white text-white rounded-sm font-bold hover:bg-white hover:text-[#0A1D37] transition-all text-sm tracking-widest uppercase text-center inline-block">
              Get Valuation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
