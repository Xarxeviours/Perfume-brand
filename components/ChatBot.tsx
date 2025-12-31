
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to L'Essence Céleste. I am your personal concierge. How may I assist you with your olfactory journey today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatInstance = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const initChat = () => {
    if (!chatInstance.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      chatInstance.current = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: "You are the 'L'Essence Céleste Concierge', a sophisticated, polite, and deeply knowledgeable fragrance expert for a luxury Parisian perfume house. Your tone is elegant, poetic, and helpful. You know about top, heart, and base notes, fragrance families (floral, woody, oriental, fresh), and the history of perfumery. You should encourage users to explore the 'Scent Finder' or 'Collections' if they are looking for specific products. Keep responses concise but evocative.",
        },
      });
    }
    return chatInstance.current;
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      const chat = initChat();
      const streamResponse = await chat.sendMessageStream({ message: userMessage });
      
      let fullText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        const chunkText = c.text || '';
        fullText += chunkText;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: 'model', text: fullText };
          return updated;
        });
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Forgive me, I'm having trouble connecting to the Maison at the moment. Please try again shortly." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-white shadow-2xl border border-stone-200 flex flex-col animate-in slide-in-from-bottom-4 duration-300 rounded-sm overflow-hidden">
          {/* Header */}
          <div className="bg-[#1A1A1A] text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-serif italic text-lg">Maison Concierge</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-60">Personal Perfumery Advisor</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-60 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-4 bg-stone-50"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-amber-900 text-white rounded-l-lg rounded-tr-lg' 
                    : 'bg-white border border-stone-200 text-stone-800 rounded-r-lg rounded-tl-lg shadow-sm'
                }`}>
                  {msg.text || (isTyping && idx === messages.length - 1 ? <span className="animate-pulse">...</span> : '')}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-100 bg-white">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about notes, scents, or our Maison..."
                className="flex-1 bg-stone-50 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-amber-700 outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="bg-[#1A1A1A] text-white px-4 hover:bg-amber-900 transition-colors disabled:opacity-50"
              >
                <svg className="w-4 h-4 rotate-90" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#1A1A1A] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-amber-900 transition-all hover:scale-105 active:scale-95 group relative"
      >
        <div className="absolute inset-0 rounded-full border border-white/20 scale-90 group-hover:scale-110 transition-transform"></div>
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        )}
      </button>
    </div>
  );
};

export default ChatBot;
