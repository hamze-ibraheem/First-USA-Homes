import { Home, Key, TrendingUp } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Buy a Home',
      desc: 'Tailored search for your dream American property. Precision targeting for your lifestyle.',
      action: 'Start Search'
    },
    {
      icon: Key,
      title: 'Sell Your Home',
      desc: 'Premium marketing and negotiation for top value. Fast, secure, and stress-free closings.',
      action: 'List Now'
    },
    {
      icon: TrendingUp,
      title: 'Free Valuation',
      desc: "Know your home's worth in today's active market. Get a thorough, data-driven analysis.",
      action: 'Get Report'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D37] mb-4 uppercase tracking-tight">Our Services</h2>
          <div className="w-12 h-1 bg-[#D4AF37]"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className="bg-slate-50 p-8 border border-slate-100 rounded-sm hover:border-[#D4AF37] transition-all group flex flex-col items-start min-h-[240px]">
              <div className="w-12 h-12 bg-[#0A1D37] text-[#D4AF37] rounded-sm flex items-center justify-center mb-6">
                <service.icon size={24} strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-[#0A1D37] mb-2 uppercase">{service.title}</h3>
              <p className="text-xs text-slate-500 mb-6 flex-grow leading-relaxed">{service.desc}</p>
              <a href="#contact" className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-tighter group-hover:text-[#0A1D37] transition-colors mt-auto flex items-center gap-1">
                {service.action} <span>&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
