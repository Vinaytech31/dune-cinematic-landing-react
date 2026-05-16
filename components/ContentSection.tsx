
import React from 'react';
import { motion } from 'framer-motion';

const ContentSection: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A] text-white">
      
      {/* Watch Trailer Section */}
      <section className="py-24 px-6 md:px-12 flex flex-col items-center text-center">
        <h3 className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-12">Watch Trailer</h3>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full max-w-4xl aspect-video rounded-sm overflow-hidden border border-white/5 group cursor-pointer"
        >
          <img src="https://images.unsplash.com/photo-1509316426465-21f97f7241b2?q=80&w=2076&auto=format&fit=crop" className="w-full h-full object-cover" alt="Trailer" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-all">
            <div className="w-20 h-20 border border-white/30 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-all">
              <svg className="w-6 h-6 ml-1" fill="white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
        </motion.div>

        {/* Small 3-grid thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-6">
          <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1968&auto=format&fit=crop" className="aspect-video object-cover rounded-sm border border-white/5" />
          <img src="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2074&auto=format&fit=crop" className="aspect-video object-cover rounded-sm border border-white/5" />
          <img src="https://images.unsplash.com/photo-1496016943515-7d33598c11e6?q=80&w=2088&auto=format&fit=crop" className="aspect-video object-cover rounded-sm border border-white/5" />
        </div>
      </section>

      {/* Massive Sandworm Section */}
      <section className="py-24 px-6 md:px-12 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-5xl mx-auto rounded-sm overflow-hidden"
        >
          <img src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop" className="w-full h-auto object-cover grayscale-[0.2]" alt="Sandworms" />
        </motion.div>
      </section>

      {/* Influencer Circular/Hex Section */}
      <section className="py-24 px-6 md:px-12 flex justify-center space-x-12">
        {[1, 2, 3].map((i) => (
          <div key={i} className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border border-[#C5A059]/30 p-2">
            <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_30%,_rgba(197,160,89,0.1)_100%)]"></div>
            <img src={`https://i.pravatar.cc/300?img=${i+10}`} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        ))}
      </section>

      {/* Hans Zimmer Composer Section */}
      <section className="py-24 px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto border border-[#C5A059]/20 p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-12"
        >
          {/* Angular corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C5A059]"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C5A059]"></div>

          <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-sm overflow-hidden">
            <img src="https://i.pravatar.cc/400?u=composer" className="w-full h-full object-cover grayscale" alt="Hans Zimmer" />
          </div>
          <div className="w-full md:w-2/3 space-y-6">
            <h4 className="text-[#C5A059] text-xl md:text-2xl font-bold uppercase tracking-wide">Best Composer of <br /> Modern Times</h4>
            <p className="text-[11px] text-white/50 leading-relaxed tracking-wider uppercase">
              The composer's highly innovative approach to the score boiled down to the idea of inventing instruments and sounds that don't exist — at least on our planet. To shape the dark, metallic atmosphere of the film, Zimmer worked with Chas Smith, a sculptor whose creations were meant to be struck. Hans Zimmer on innovating for Dune's score: "Invent instruments that don't exist. Invent sounds that don't exist."
            </p>
          </div>
        </motion.div>
      </section>

      {/* Partners Section */}
      <section className="py-12 border-y border-white/5 flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:opacity-80 transition-all">
         <span className="text-[10px] font-bold tracking-[0.4em]">FUNCOM</span>
         <span className="text-[10px] font-bold tracking-[0.4em]">LEGENDARY</span>
         <span className="text-[10px] font-bold tracking-[0.4em]">LEVEL INFINITE</span>
         <span className="text-[10px] font-bold tracking-[0.4em]">UBISOFT</span>
         <span className="text-[10px] font-bold tracking-[0.4em]">UNITY</span>
      </section>

      {/* Screenshots from Game */}
      <section className="py-24 px-6 md:px-12 text-center">
        <h3 className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-12">Screens from Game</h3>
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full max-w-5xl mx-auto aspect-[21/9] rounded-sm overflow-hidden relative border border-white/5"
        >
          <img src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop" className="w-full h-full object-cover" alt="Game Screenshot" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </motion.div>
      </section>

      {/* Pre-Order Form Footer */}
      <section className="py-32 bg-black flex flex-col items-center px-6 text-center border-t border-white/5">
        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white mb-6">Do you like the Game? Then you can pre-order now.</h3>
        <p className="text-[10px] text-white/40 max-w-xl uppercase tracking-widest leading-loose mb-12">
          But if your game account has problems due to the region you are connected to, you can contact us and have your problem solved. All you have to do is write your e-mail address in the field below and send us a request.
        </p>

        <div className="w-full max-w-md flex flex-col space-y-4">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="bg-transparent border border-white/20 rounded-sm px-6 py-4 text-[10px] tracking-[0.4em] text-white focus:border-[#C5A059] outline-none transition-all"
          />
          <button className="bg-[#C5A059] text-black py-4 font-bold text-[10px] tracking-[0.4em] uppercase hover:bg-white transition-all rounded-sm">
            Send a Request
          </button>
        </div>
      </section>

    </div>
  );
};

export default ContentSection;
