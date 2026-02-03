
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Mission from './components/Mission';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  useEffect(() => {
    // Simple intersection observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="scroll-animate opacity-0">
          <ProductGrid />
        </div>

        <div className="scroll-animate opacity-0">
          <Mission />
        </div>

        {/* Mid-Page Call to Action */}
        <section className="h-[60vh] relative overflow-hidden flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1529139570505-02439e726169?auto=format&fit=crop&q=80&w=2000" 
            className="absolute inset-0 w-full h-full object-cover"
            alt="Lifestyle background"
          />
          <div className="absolute inset-0 bg-stone-900/40"></div>
          <div className="relative z-10 text-center px-6">
            <h2 className="text-white text-4xl md:text-6xl font-serif italic mb-8">Wear your faith, <br /> Share your light.</h2>
            <button className="bg-white text-stone-900 px-10 py-4 uppercase text-xs tracking-widest font-bold hover:bg-stone-100 transition-all hover:scale-105 active:scale-95">
              Shop New Arrivals
            </button>
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Floating AI Agent */}
      <AIChatbot />
    </div>
  );
};

export default App;
