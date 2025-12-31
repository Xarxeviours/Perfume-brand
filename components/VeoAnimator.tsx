
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

const VeoAnimator: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) return;

    // API Key selection process mandatory for Veo
    try {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        setStatus('Please select a paid API key for video generation.');
        await (window as any).aistudio.openSelectKey();
        // Proceeding after triggering dialog per instructions
      }
    } catch (err) {
      console.error('Error selecting key', err);
    }

    setIsGenerating(true);
    setVideoUrl(null);
    setStatus('Preparing your cinematic vision...');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const base64Image = image.split(',')[1];
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'A cinematic, high-fashion motion scene involving perfume and luxury textures.',
        image: {
          imageBytes: base64Image,
          mimeType: 'image/jpeg',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio,
        }
      });

      setStatus('Maison AI is breathing life into your scene...');
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        setStatus('Polishing the frames... This takes a few moments.');
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
        setStatus('Your masterpiece is ready.');
      }
    } catch (error: any) {
      console.error('Generation failed', error);
      if (error?.message?.includes('Requested entity was not found')) {
        setStatus('API key issue. Please reset and select a valid paid project key.');
        await (window as any).aistudio.openSelectKey();
      } else {
        setStatus('An error occurred during creation. Please try again.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pt-40 pb-32 px-6 bg-stone-50 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 animate-fade-up">
        {/* Control Panel */}
        <div className="lg:w-1/3 space-y-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-800 font-bold mb-4 block">Experimental Studio</span>
            <h2 className="font-serif text-5xl tracking-tighter italic">L'Essence en Mouvement</h2>
            <p className="mt-6 text-stone-500 text-sm leading-relaxed">
              Upload a photograph of your favorite scent or scenery. Our Veo AI will translate the static beauty into a cinematic dreamscape.
            </p>
          </div>

          <div className="space-y-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-stone-200 hover:border-amber-800 transition-all cursor-pointer flex flex-col items-center justify-center bg-white group overflow-hidden relative"
            >
              {image ? (
                <>
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] uppercase tracking-widest font-bold">Change Image</div>
                </>
              ) : (
                <div className="text-center p-8">
                  <svg className="w-8 h-8 mx-auto text-stone-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400">Click to upload photo</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Atmosphere Prompt (Optional)</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the motion: e.g., Gold petals swirling in a breeze..."
                className="w-full bg-white border border-stone-100 p-4 text-xs focus:ring-1 focus:ring-amber-800 outline-none h-24 resize-none"
              />
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setAspectRatio('16:9')}
                className={`flex-1 py-3 text-[10px] uppercase tracking-widest font-bold border transition-all ${aspectRatio === '16:9' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-400 border-stone-200'}`}
              >
                16:9 Landscape
              </button>
              <button 
                onClick={() => setAspectRatio('9:16')}
                className={`flex-1 py-3 text-[10px] uppercase tracking-widest font-bold border transition-all ${aspectRatio === '9:16' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-400 border-stone-200'}`}
              >
                9:16 Portrait
              </button>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !image}
              className={`w-full py-5 text-xs uppercase tracking-[0.4em] font-bold transition-all duration-500 shadow-xl ${isGenerating ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : 'bg-amber-800 text-white hover:bg-amber-950 active:scale-95'}`}
            >
              {isGenerating ? 'Generating...' : 'Breathe Life'}
            </button>
            <p className="text-[9px] text-stone-400 text-center uppercase tracking-widest leading-relaxed">
              Note: A paid API key with billing enabled is required for Veo generation. <br />
              <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-800">Learn more about billing.</a>
            </p>
          </div>
        </div>

        {/* Display Panel */}
        <div className="lg:w-2/3 min-h-[500px] flex items-center justify-center bg-stone-100 relative group overflow-hidden border border-stone-200">
          <div className="absolute inset-0 bg-stone-200/50 animate-pulse opacity-20 pointer-events-none"></div>
          
          {!isGenerating && !videoUrl && !status && (
            <div className="text-center max-w-sm px-8">
              <p className="font-serif text-2xl text-stone-300 italic">Your cinematic sequence will appear here.</p>
            </div>
          )}

          {status && !videoUrl && (
            <div className="text-center z-10 px-8">
              <div className="w-16 h-[1px] bg-amber-800 mx-auto mb-8 animate-[scan_2s_infinite]"></div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-amber-900 mb-2">{status}</p>
              {isGenerating && <p className="text-[9px] text-stone-400 italic">This usually takes about 60-90 seconds.</p>}
            </div>
          )}

          {videoUrl && (
            <div className="w-full h-full flex items-center justify-center bg-black animate-in fade-in duration-1000">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className={`max-w-full max-h-full ${aspectRatio === '16:9' ? 'w-full' : 'h-full'}`}
              />
              <div className="absolute top-6 right-6">
                 <button 
                  onClick={() => { setVideoUrl(null); setStatus(''); }}
                  className="bg-white/20 backdrop-blur-md text-white p-3 hover:bg-white/40 transition-all rounded-full"
                 >
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VeoAnimator;
