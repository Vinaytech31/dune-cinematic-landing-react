
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-black">
      {/* Golden Arc Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=2076&auto=format&fit=crop')",
            filter: 'brightness(0.8) contrast(1.2)'
          }}
        >
          {/* Celestial Glow effect matching the screenshot */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(197,160,89,0.3)_0%,_transparent_60%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-white text-[12px] md:text-[14px] tracking-[0.6em] uppercase font-light">
            A DUNE OPEN WORLD SURVIVAL MMO
          </h2>
          
          {/* Platform Logos Placeholder */}
          <div className="flex items-center justify-center space-x-6 opacity-60 grayscale scale-75">
             <img src="https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg" className="h-5 w-5 invert" alt="Steam" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/0/00/PlayStation_logo.svg" className="h-5 w-5 invert" alt="PS5" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Xbox_one_logo.svg" className="h-5 w-5 invert" alt="Xbox" />
          </div>
        </motion.div>

        {/* Bottom Discover Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 flex flex-col items-center space-y-4"
        >
          <div className="w-[20px] h-[32px] border border-white/30 rounded-full flex justify-center p-1">
             <motion.div 
               animate={{ y: [0, 8, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-1 h-1 bg-white rounded-full"
             />
          </div>
          <span className="text-[9px] tracking-[0.4em] uppercase text-white/50 font-bold">Discover</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
