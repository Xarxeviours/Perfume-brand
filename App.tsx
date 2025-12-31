
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import PerfumeFinder from './components/PerfumeFinder';
import VeoAnimator from './components/VeoAnimator';
import ChatBot from './components/ChatBot';
import { PERFUMES } from './constants';
import { ViewState, Perfume } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [bag, setBag] = useState<Perfume[]>([]);

  const handleProductClick = (perfume: Perfume) => {
    setSelectedPerfume(perfume);
    setView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToBag = (perfume: Perfume) => {
    setBag(prev => [...prev, perfume]);
  };

  const renderContent = () => {
    switch (view) {
      case 'home':
        return (
          <div key="home-view" className="view-transition-enter">
            <Hero onExplore={() => setView('collection')} />
            <section className="py-32 px-6 max-w-7xl mx-auto">
              <div className="text-center mb-24 animate-fade-up">
                <span className="text-[10px] uppercase tracking-[0.4em] text-amber-800 font-bold mb-6 block">Curated Fragrances</span>
                <h2 className="font-serif text-5xl md:text-6xl tracking-tighter">The Signature Suite</h2>
                <div className="w-16 h-[2px] bg-amber-800/20 mx-auto mt-8"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                {PERFUMES.map((p, idx) => (
                  <ProductCard key={p.id} perfume={p} onClick={handleProductClick} index={idx} />
                ))}
              </div>
            </section>
            
            <section className="bg-[#1A1A1A] text-white py-40 px-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-900/50 -skew-x-12 translate-x-1/2"></div>
              <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
                <div className="lg:w-1/2 space-y-10 animate-fade-up">
                  <h2 className="font-serif text-6xl italic leading-tight tracking-tight">An Intelligent <br /><span className="text-amber-200">Approach</span> to Scent.</h2>
                  <p className="text-stone-400 text-lg leading-relaxed max-w-lg font-light">
                    Move beyond the physical boundaries of a boutique. Our proprietary algorithm interprets your subconscious desires to translate them into a perfect olfactory formula.
                  </p>
                  <button 
                    onClick={() => setView('finder')}
                    className="group relative px-12 py-6 bg-white text-stone-900 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-amber-100 transition-all duration-500 shadow-2xl overflow-hidden"
                  >
                    <span className="relative z-10">Try Scent Finder</span>
                    <div className="absolute inset-0 bg-amber-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  </button>
                </div>
                <div className="lg:w-1/2 relative group animate-fade-up" style={{ animationDelay: '0.3s' }}>
                   <div className="absolute inset-0 border border-white/10 -m-8 group-hover:m-0 transition-all duration-1000"></div>
                   <img 
                    src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000" 
                    alt="Lab setting" 
                    className="w-full h-[600px] object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-1000"
                   />
                   <div className="absolute -bottom-10 -left-10 bg-white p-12 text-stone-900 shadow-2xl translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                     <p className="font-serif text-3xl italic tracking-tight">"A symphony of data <br />and dew."</p>
                     <p className="text-[10px] uppercase tracking-widest mt-6 font-bold text-stone-400">Head of Digital Arts, Maison Céleste</p>
                   </div>
                </div>
              </div>
            </section>
          </div>
        );
      case 'collection':
        return (
          <div key="collection-view" className="view-transition-enter pt-40 pb-32 px-6 max-w-7xl mx-auto">
            <header className="text-center mb-24 animate-fade-up">
              <h1 className="font-serif text-7xl mb-10 tracking-tighter">The Collection</h1>
              <div className="flex justify-center flex-wrap gap-10 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300">
                <button className="text-stone-900 border-b-2 border-amber-900 pb-2">All Essences</button>
                <button className="hover:text-stone-900 transition-all hover:tracking-[0.4em]">Ephemeral Florals</button>
                <button className="hover:text-stone-900 transition-all hover:tracking-[0.4em]">Deep Woods</button>
                <button className="hover:text-stone-900 transition-all hover:tracking-[0.4em]">The Orientals</button>
                <button className="hover:text-stone-900 transition-all hover:tracking-[0.4em]">Morning Dews</button>
              </div>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
              {PERFUMES.map((p, idx) => (
                <ProductCard key={p.id} perfume={p} onClick={handleProductClick} index={idx} />
              ))}
              {/* Added more visual weight to the collection view */}
              {PERFUMES.map((p, idx) => (
                <ProductCard key={`ext-${p.id}`} perfume={p} onClick={handleProductClick} index={idx + 4} />
              ))}
            </div>
          </div>
        );
      case 'finder':
        return <div key="finder-view" className="view-transition-enter"><PerfumeFinder /></div>;
      case 'animator':
        return <div key="animator-view" className="view-transition-enter"><VeoAnimator /></div>;
      case 'details':
        if (!selectedPerfume) return null;
        return (
          <div key={`details-${selectedPerfume.id}`} className="view-transition-enter pt-40 pb-32 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-24">
              <div className="lg:w-1/2 animate-fade-up">
                <div className="relative group">
                  <div className="absolute -inset-4 border border-stone-200 group-hover:inset-0 transition-all duration-700"></div>
                  <img 
                    src={selectedPerfume.image} 
                    alt={selectedPerfume.name} 
                    className="w-full aspect-[4/5] object-cover bg-stone-100 shadow-2xl relative z-10"
                  />
                </div>
              </div>
              <div className="lg:w-1/2 space-y-16 py-8">
                <div className="animate-fade-up stagger-1">
                  <p className="text-[10px] uppercase tracking-[0.5em] text-amber-800 font-bold mb-4">{selectedPerfume.collection}</p>
                  <h1 className="font-serif text-7xl md:text-8xl mb-8 tracking-tighter leading-none">{selectedPerfume.name}</h1>
                  <p className="text-3xl font-light text-stone-400 tracking-tight italic">${selectedPerfume.price}.00</p>
                </div>
                
                <p className="text-stone-600 leading-relaxed text-xl font-light animate-fade-up stagger-2 max-w-xl">
                  {selectedPerfume.description}
                </p>

                <div className="grid grid-cols-3 gap-12 border-t border-b border-stone-100 py-12 animate-fade-up stagger-3">
                  <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300">Top</h4>
                    <ul className="text-xs space-y-2 font-medium text-stone-600">
                      {selectedPerfume.notes.top.map(n => <li key={n} className="hover:text-amber-800 transition-colors">{n}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300">Heart</h4>
                    <ul className="text-xs space-y-2 font-medium text-stone-600">
                      {selectedPerfume.notes.heart.map(n => <li key={n} className="hover:text-amber-800 transition-colors">{n}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300">Base</h4>
                    <ul className="text-xs space-y-2 font-medium text-stone-600">
                      {selectedPerfume.notes.base.map(n => <li key={n} className="hover:text-amber-800 transition-colors">{n}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-8 animate-fade-up stagger-4">
                  <button 
                    onClick={() => addToBag(selectedPerfume)}
                    className="flex-1 py-6 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-stone-800 hover:shadow-2xl transition-all duration-500 active:scale-[0.98]"
                  >
                    Add to Bag
                  </button>
                  <button className="group p-6 border border-stone-200 hover:border-amber-900 transition-all duration-500">
                    <svg className="w-6 h-6 group-hover:scale-125 group-hover:text-amber-900 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </button>
                </div>
                
                <div className="text-[9px] uppercase tracking-[0.3em] font-bold space-x-12 text-stone-300 animate-fade-up" style={{ animationDelay: '0.6s' }}>
                  <span className="hover:text-stone-900 transition-colors cursor-default">Carbon Neutral Shipping</span>
                  <span className="hover:text-stone-900 transition-colors cursor-default">The Céleste Gift Pack</span>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-amber-100 selection:text-amber-900">
      <Navbar 
        bagCount={bag.length}
        onNavigate={(v) => { 
          setView(v); 
          setSelectedPerfume(null); 
          window.scrollTo({ top: 0, behavior: 'smooth' }); 
        }} 
      />
      <main className="relative">
        {renderContent()}
      </main>
      
      <ChatBot />

      <footer className="bg-stone-900 text-white py-32 px-6 mt-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-8">
            <h2 className="font-serif text-3xl italic tracking-tighter">L'Essence Céleste</h2>
            <p className="text-xs text-stone-400 leading-relaxed font-light uppercase tracking-widest">
              Crafting memories, one drop at a time.
            </p>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-200">The Maison</h4>
            <ul className="text-xs space-y-4 text-stone-500 font-medium">
              <li className="hover:text-white transition-colors cursor-pointer">Our Heritage</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bespoke Atelier</li>
              <li className="hover:text-white transition-colors cursor-pointer">Ethical Sourcing</li>
              <li className="hover:text-white transition-colors cursor-pointer">Journal</li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-200">Support</h4>
            <ul className="text-xs space-y-4 text-stone-500 font-medium">
              <li className="hover:text-white transition-colors cursor-pointer">Maison Concierge</li>
              <li className="hover:text-white transition-colors cursor-pointer">Delivery</li>
              <li className="hover:text-white transition-colors cursor-pointer">Returns</li>
              <li className="hover:text-white transition-colors cursor-pointer">Privacy</li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-200">Newsletter</h4>
            <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest leading-relaxed">Join the inner circle for exclusive previews.</p>
            <div className="flex border-b border-stone-800 py-3 group">
              <input type="email" placeholder="YOUR EMAIL" className="bg-transparent text-[10px] w-full focus:outline-none placeholder:text-stone-700 tracking-widest" />
              <button className="text-[10px] uppercase font-bold tracking-[0.3em] hover:text-amber-200 transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-10">
          <p className="text-[9px] text-stone-600 uppercase tracking-[0.5em]">© 2024 L'Essence Céleste Paris</p>
          <div className="flex space-x-12 text-[9px] text-stone-600 uppercase tracking-[0.5em]">
            <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
            <span className="hover:text-white transition-colors cursor-pointer">Pinterest</span>
            <span className="hover:text-white transition-colors cursor-pointer">LinkedIn</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
