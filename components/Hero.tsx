
import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1547483732-2ab8a0886423?auto=format&fit=crop&q=80&w=2000" 
          alt="Perfume bottle in luxury setting"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <span className="text-xs uppercase tracking-[0.5em] font-bold mb-6 block animate-fade-up stagger-1">
          Haute Parfumerie Paris
        </span>
        <h1 className="font-serif text-6xl md:text-8xl mb-8 leading-tight animate-fade-up stagger-2">
          The Scent of <br />
          <span className="italic">Pure Emotion</span>
        </h1>
        <p className="text-lg md:text-xl font-light mb-12 max-w-xl mx-auto opacity-90 leading-relaxed animate-fade-up stagger-3">
          Artisanally crafted fragrances that whisper the stories of forgotten gardens and midnight stars.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-up stagger-4">
          <button 
            onClick={onExplore}
            className="px-10 py-5 bg-white text-stone-900 text-xs uppercase tracking-widest font-bold hover:bg-amber-50 hover:tracking-[0.2em] transition-all duration-500 w-full sm:w-auto shadow-2xl"
          >
            Explore Collections
          </button>
          <button className="px-10 py-5 border border-white/50 backdrop-blur-sm text-white text-xs uppercase tracking-widest font-bold hover:bg-white hover:text-stone-900 transition-all duration-500 w-full sm:w-auto">
            Book a Consultation
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest font-bold text-white/50 rotate-90 mb-8 origin-left">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
