export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-8 flex flex-col lg:flex-row gap-0">
        
        {/* Left Side Info / Title */}
        <div className="lg:w-5/12 bg-slate-50 p-10 border border-slate-100 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-[#0A1D37] uppercase leading-tight mb-4">Let's Find Your Dream Home</h3>
          <p className="text-[11px] text-slate-500 uppercase tracking-wide mb-8">Complete the form for an immediate callback.</p>
          <div className="w-12 h-1 bg-[#D4AF37] mb-8"></div>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            Our team of local experts is ready to answer your questions and help you navigate the realtime market. No obligation, no pressure.
          </p>
        </div>

        {/* Right Side Form */}
        <div className="lg:w-7/12 bg-white border border-slate-200 border-t-0 lg:border-t lg:border-l-0 p-8 lg:p-10 shadow-sm">
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full Name" className="w-full p-3 text-xs bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-[#D4AF37] transition-colors uppercase placeholder-slate-400" required />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="tel" placeholder="Phone" className="w-full p-3 text-xs bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-[#D4AF37] transition-colors uppercase placeholder-slate-400" required />
              <input type="email" placeholder="Email" className="w-full p-3 text-xs bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-[#D4AF37] transition-colors uppercase placeholder-slate-400" required />
            </div>
            
            <div className="flex items-center gap-6 py-2 my-1">
              <label className="flex items-center gap-2 text-[10px] font-bold text-[#0A1D37] uppercase cursor-pointer">
                <input type="radio" name="intent" value="buy" className="accent-[#D4AF37] w-3.5 h-3.5" defaultChecked /> BUY
              </label>
              <label className="flex items-center gap-2 text-[10px] font-bold text-[#0A1D37] uppercase cursor-pointer">
                <input type="radio" name="intent" value="sell" className="accent-[#D4AF37] w-3.5 h-3.5" /> SELL
              </label>
              <label className="flex items-center gap-2 text-[10px] font-bold text-[#0A1D37] uppercase cursor-pointer">
                <input type="radio" name="intent" value="both" className="accent-[#D4AF37] w-3.5 h-3.5" /> BOTH
              </label>
            </div>
            
            <textarea placeholder="How can we help?" className="w-full p-3 text-xs bg-white border border-slate-200 rounded-sm h-24 resize-none focus:outline-none focus:border-[#D4AF37] transition-colors uppercase placeholder-slate-400"></textarea>
            
            <button type="submit" className="mt-2 w-full bg-[#D4AF37] text-[#0A1D37] font-black py-4 rounded-sm shadow-md hover:brightness-105 active:scale-95 transition-all text-xs tracking-widest uppercase">
              Send Request
            </button>
            <p className="text-[9px] text-slate-400 text-center italic mt-2 uppercase tracking-wide">Your privacy is our priority.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
