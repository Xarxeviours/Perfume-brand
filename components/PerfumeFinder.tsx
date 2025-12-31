
import React, { useState } from 'react';
import { getScentRecommendation } from '../services/gemini';
import { ScentRecommendation } from '../types';

const PerfumeFinder: React.FC = () => {
  const [mood, setMood] = useState('');
  const [occasion, setOccasion] = useState('');
  const [preferences, setPreferences] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<ScentRecommendation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const rec = await getScentRecommendation(mood, occasion, preferences);
      setRecommendation(rec);
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        {!recommendation ? (
          <div className="bg-white p-8 md:p-16 shadow-2xl border border-stone-100 animate-fade-up">
            <div className="max-w-xl mx-auto">
              <h2 className="font-serif text-5xl mb-4 text-center tracking-tight">The AI Alchemist</h2>
              <p className="text-stone-400 text-center mb-12 text-sm uppercase tracking-widest font-medium">
                Designing your essence through digital logic and artistic intuition.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 group-focus-within:text-amber-800 transition-colors">How do you wish to feel?</label>
                  <input 
                    type="text" 
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    placeholder="e.g., Majestic, ethereal, grounded..."
                    className="w-full bg-white border-b-2 border-stone-100 py-4 focus:outline-none focus:border-amber-700 transition-all duration-500 placeholder:text-stone-300"
                    required
                  />
                </div>

                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 group-focus-within:text-amber-800 transition-colors">Where will this scent travel?</label>
                  <input 
                    type="text" 
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="e.g., A rain-washed city street, a silent library..."
                    className="w-full bg-white border-b-2 border-stone-100 py-4 focus:outline-none focus:border-amber-700 transition-all duration-500 placeholder:text-stone-300"
                    required
                  />
                </div>

                <div className="space-y-3 group">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 group-focus-within:text-amber-800 transition-colors">Notes from your memory</label>
                  <textarea 
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    placeholder="e.g., Wet concrete, citrus rinds, ancient paper..."
                    className="w-full bg-white border-b-2 border-stone-100 py-4 focus:outline-none focus:border-amber-700 transition-all duration-500 h-24 resize-none placeholder:text-stone-300"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className={`relative overflow-hidden w-full py-6 text-xs uppercase tracking-[0.3em] font-bold bg-[#1A1A1A] text-white hover:bg-amber-950 transition-all duration-500 ${loading ? 'opacity-90 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Brewing Formula...
                    </span>
                  ) : 'Consult the Algorithm'}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="view-transition-enter">
            <div className="bg-white p-12 md:p-20 shadow-2xl border border-stone-100 text-center relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-amber-800 group-hover:h-2 transition-all duration-700"></div>
               
               <div className="mb-8 animate-fade-up stagger-1">
                 <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-amber-700">Olfactory Profile Created</span>
               </div>
               
               <h2 className="font-serif text-6xl md:text-7xl mb-12 animate-fade-up stagger-2 tracking-tighter italic">{recommendation.profileName}</h2>
               
               <div className="grid md:grid-cols-2 gap-16 text-left mb-16">
                 <div className="animate-fade-up stagger-3">
                   <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300 mb-6 border-b border-stone-100 pb-2">Concept</h4>
                   <p className="text-stone-700 leading-relaxed italic text-lg">{recommendation.reasoning}</p>
                 </div>
                 <div className="animate-fade-up stagger-4">
                   <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300 mb-6 border-b border-stone-100 pb-2">The Notes</h4>
                   <div className="flex flex-wrap gap-3">
                     {recommendation.suggestedNotes.map((note, i) => (
                       <span key={i} className="px-4 py-2 bg-stone-50 border border-stone-100 text-xs text-stone-600 rounded-full hover:bg-amber-50 hover:text-amber-900 transition-colors cursor-default">
                         {note}
                       </span>
                     ))}
                   </div>
                   <div className="mt-10">
                      <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-300 mb-4">Atmosphere</h4>
                      <p className="text-2xl font-serif text-stone-800 tracking-wide">{recommendation.vibe}</p>
                   </div>
                 </div>
               </div>

               <div className="border-t border-stone-100 pt-12 flex flex-col items-center animate-fade-up" style={{ animationDelay: '0.6s' }}>
                 <p className="text-stone-400 text-xs mb-8 uppercase tracking-widest">A bespoke recommendation by L'Essence AI</p>
                 <button 
                  onClick={() => setRecommendation(null)}
                  className="text-xs uppercase tracking-[0.3em] font-bold bg-stone-900 text-white px-10 py-5 hover:bg-amber-950 transition-all duration-500 shadow-lg"
                 >
                   Start New Journey
                 </button>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerfumeFinder;
