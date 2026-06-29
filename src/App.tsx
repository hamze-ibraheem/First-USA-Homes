import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#D4AF37] selection:text-[#0A1D37]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a
        href="https://auroraadv.co/?tab=wizard"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-32 h-32 bg-[#D4AF37] text-[#0A1D37] rounded-full flex items-center justify-center p-4 text-center font-black text-sm shadow-2xl hover:scale-105 transition-transform border-4 border-white z-50 uppercase tracking-tighter leading-tight hover:brightness-110"
      >
        Get this<br/>website<br/>for only<br/>$999
      </a>
    </div>
  );
}
