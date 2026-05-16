
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen.tsx';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import ContentSection from './components/ContentSection.tsx';
import GeminiLoreExplorer from './components/GeminiLoreExplorer.tsx';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden selection:bg-[#C5A059] selection:text-black">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Navbar />
          <main>
            <Hero />
            <ContentSection />
            {/* AI-powered Lore Archive Section */}
            <GeminiLoreExplorer />
          </main>

          <footer className="py-16 bg-black border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
              <div className="flex flex-col items-center mb-12">
                <div className="text-xl font-syncopate font-bold tracking-[0.6em] text-white">DUNE</div>
                <div className="text-[8px] tracking-[0.5em] text-white/40 uppercase mt-1">A W A K E N I N G</div>
              </div>

              {/* Social Icons Placeholder */}
              <div className="flex space-x-8 mb-12 opacity-30 grayscale">
                 <div className="w-4 h-4 border border-white rotate-45"></div>
                 <div className="w-4 h-4 border border-white rotate-45"></div>
                 <div className="w-4 h-4 border border-white rotate-45"></div>
                 <div className="w-4 h-4 border border-white rotate-45"></div>
              </div>

              <div className="flex space-x-8 text-[9px] tracking-[0.4em] text-white/30 uppercase mb-8">
                 <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
              </div>
              
              <div className="text-[8px] tracking-[0.4em] text-white/10 uppercase">
                &copy; 2022 DUNE. ALL RIGHTS RESERVED.
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
};

export default App;
