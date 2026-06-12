export default function TrustBar() {
  const stats = [
    { value: "5.0", label: "Star Rating" },
    { value: "2.5k+", label: "Clients Served" },
    { value: "15+", label: "Years in Business" },
    { value: "8", label: "Local Experts" },
  ];

  return (
    <section className="bg-[#D4AF37] py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-around gap-6 md:gap-0 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center w-full md:w-auto justify-center flex-1">
              <div className="flex flex-col items-center">
                <span className="text-[#0A1D37] font-black text-2xl md:text-3xl leading-none">{stat.value}</span>
                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-[#0A1D37]/80 mt-1">{stat.label}</span>
              </div>
              {i < stats.length - 1 && (
                <div className="hidden md:block h-8 w-px bg-[#0A1D37]/20 mx-auto"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
