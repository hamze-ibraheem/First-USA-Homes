import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      text: "If you are looking to buy or sell a home, this is the place to go! First USA Homes made our cross-country move entirely stress-free.",
      author: "Sarah & Michael T.",
      role: "Verified Local Guide"
    },
    {
      text: "The team went above and beyond. We sold our house in under a week above asking price. Their marketing and networking is truly unmatched!",
      author: "David R.",
      role: "Happy Seller"
    },
    {
      text: "Incredibly responsive and knowledgeable. They helped us find our dream home and negotiated a brilliant deal. Truly 5-star service!",
      author: "Emily W.",
      role: "First-Time Buyer"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-200 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0A1D37]/10 to-transparent z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-20">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1D37] uppercase tracking-tight mb-4">What Our Clients Say</h2>
          <div className="w-12 h-1 bg-[#D4AF37]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white/95 p-8 rounded-sm shadow-xl flex flex-col border-l-4 border-[#D4AF37]">
              <div className="flex gap-1 mb-4 text-[#D4AF37]">
                {[...Array(5)].map((_, idx) => <Star key={idx} fill="currentColor" size={16} />)}
              </div>
              <p className="text-sm font-bold text-[#0A1D37] italic mb-8 flex-grow">"{review.text}"</p>
              <div className="flex flex-col">
                <p className="text-xs font-bold text-[#0A1D37] uppercase">{review.author}</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
