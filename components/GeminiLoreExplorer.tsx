
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';

const GeminiLoreExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setIsLoading(true);
    setResponse(null);

    try {
      // Guideline compliant initialization: Always use process.env.API_KEY directly.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const res = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a cinematic description of '${query}' from the Dune universe. Use an Imperial Archive tone. High vocabulary, mysterious, and awe-inspiring.`,
        config: {
          systemInstruction: "You are the Imperial Mentat Librarian. Your words are calculated, profound, and etched in history.",
          temperature: 0.6,
        },
      });
      // Extract text output using the .text property as per guidelines
      setResponse(res.text || 'The prophecy is unclear.');
    } catch (error) {
      console.error(error);
      setResponse("The connection to the Spacing Guild is lost. Try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-32 bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 max-w-3xl relative z-10">
        <div className="text-center space-y-6 mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-block px-4 py-1 border border-[#C5A059]/30 rounded-full text-[9px] tracking-[0.5em] text-[#C5A059] uppercase mb-4"
          >
            Kwisatz Haderach Interface
          </motion.div>
          <h3 className="text-2xl md:text-4xl font-syncopate font-bold uppercase tracking-widest">
            Imperial <span className="text-white/20">Archive</span>
          </h3>
        </div>

        <div className="relative group mb-12">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search the known universe..."
            className="w-full bg-white/5 border border-white/10 rounded-sm px-8 py-6 text-white placeholder-white/10 focus:outline-none focus:border-[#C5A059]/40 transition-all text-[11px] tracking-[0.3em] uppercase font-light"
          />
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-[#C5A059] text-black rounded-sm hover:scale-105 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M10 18a7.952 7.952 0 0 0 4.897-1.688l4.396 4.396 1.414-1.414-4.396-4.396A7.952 7.952 0 0 0 18 10c0-4.411-3.589-8-8-8s-8 3.589-8 8 3.589 8 8 8zm0-14c3.309 0 6 2.691 6 6s-2.691 6-6 6-6-2.691-6-6 2.691-6 6-6z"/></svg>
            )}
          </button>
        </div>

        <AnimatePresence>
          {response && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-10 border-l border-[#C5A059]/20 bg-white/[0.02] backdrop-blur-sm relative"
            >
              <div className="absolute top-0 right-0 p-4 text-[8px] text-white/10 tracking-[0.2em]">TRANSCRIPT 101-A</div>
              <p className="text-white/70 leading-loose font-light tracking-wide text-sm first-letter:text-3xl first-letter:text-[#C5A059] first-letter:font-syncopate first-letter:mr-2">
                {response}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GeminiLoreExplorer;
