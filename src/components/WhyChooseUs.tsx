export default function WhyChooseUs() {
  const features = [
    {
      title: "Personalized Service",
      desc: "Boutique attention for every client."
    },
    {
      title: "5-Star Reputation",
      desc: "Consistently top-rated for 15+ years."
    },
    {
      title: "Trusted & Experienced",
      desc: "Local experts who know the block."
    },
    {
      title: "Local Market Knowledge",
      desc: "Data-driven insights you can trust."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start">
          <div className="lg:w-1/2">
            <h4 className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.3em] mb-2">Why Choose Us</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D37] uppercase tracking-tight mb-6">Built on Trust & Integrity</h2>
            <div className="w-12 h-1 bg-[#D4AF37] mb-8"></div>
            <p className="text-sm text-slate-500 mb-10 leading-relaxed max-w-md">
              Buying or selling a home is one of the biggest financial decisions you'll ever make. You need a trusted partner who prioritizes your goals over a quick commission.
            </p>
            <a href="#contact" className="inline-block bg-[#0A1D37] text-[#D4AF37] px-8 py-3 text-xs font-bold rounded-sm uppercase tracking-widest border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A1D37] transition-all">
              Speak With An Agent
            </a>
          </div>
          
          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {features.map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-1.5 shrink-0"></div>
                <div>
                  <h4 className="text-sm font-bold text-[#0A1D37] uppercase mb-1">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
