
import React from 'react';
import { Perfume } from '../types';

interface ProductCardProps {
  perfume: Perfume;
  onClick: (p: Perfume) => void;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ perfume, onClick, index = 0 }) => {
  return (
    <div 
      className={`group cursor-pointer animate-fade-up`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={() => onClick(perfume)}
    >
      <div className="aspect-[3/4] overflow-hidden bg-stone-100 relative mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-700 ease-out translate-y-0 group-hover:-translate-y-2">
        <img 
          src={perfume.image} 
          alt={perfume.name}
          className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-in-out"
        />
        <div className="absolute top-4 left-4">
          <span className="text-[10px] uppercase tracking-widest bg-white/95 px-3 py-1 font-bold shadow-sm">
            {perfume.intensity}
          </span>
        </div>
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-all duration-500"></div>
        <div className="absolute inset-0 border-[0px] group-hover:border-[12px] border-white/20 transition-all duration-500 pointer-events-none"></div>
        
        <button className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] py-4 bg-white text-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500 shadow-xl hover:bg-stone-900 hover:text-white">
          Discover Scent
        </button>
      </div>
      <div className="text-center space-y-2 translate-y-0 group-hover:-translate-y-1 transition-transform duration-500">
        <p className="text-[9px] uppercase tracking-[0.3em] text-amber-700/60 font-bold">{perfume.collection}</p>
        <h3 className="font-serif text-xl tracking-tight text-stone-900 group-hover:text-amber-900 transition-colors">{perfume.name}</h3>
        <div className="w-6 h-[1px] bg-stone-200 mx-auto transition-all group-hover:w-12 group-hover:bg-amber-900"></div>
        <p className="text-sm font-medium text-stone-400 group-hover:text-stone-900 transition-colors">${perfume.price}.00</p>
      </div>
    </div>
  );
};

export default ProductCard;
