
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  bagCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, bagCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => onNavigate('collection')}
            className="text-xs uppercase tracking-widest hover:text-amber-700 transition-colors font-semibold"
          >
            Collections
          </button>
          <button 
            onClick={() => onNavigate('finder')}
            className="text-xs uppercase tracking-widest hover:text-amber-700 transition-colors font-semibold"
          >
            Scent Finder
          </button>
          <button 
            onClick={() => onNavigate('animator')}
            className="text-xs uppercase tracking-widest hover:text-amber-700 transition-colors font-semibold"
          >
            Cinematic
          </button>
        </div>
        
        <button 
          onClick={() => onNavigate('home')}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <h1 className="font-serif text-2xl lg:text-3xl tracking-tighter italic">L'Essence Céleste</h1>
        </button>

        <div className="flex items-center space-x-6">
          <button className="text-xs uppercase tracking-widest font-semibold">Search</button>
          <button className="relative group flex items-center">
            <span className="text-xs uppercase tracking-widest font-semibold">Bag</span>
            <span className={`ml-2 text-[10px] font-bold bg-amber-800 text-white rounded-full w-5 h-5 inline-flex items-center justify-center transition-all duration-300 ${bagCount > 0 ? 'scale-110' : 'scale-100'}`}>
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
