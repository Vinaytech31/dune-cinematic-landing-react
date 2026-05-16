
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-6 px-12 bg-gradient-to-b from-black/80 to-transparent">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Logo Left */}
        <div className="flex flex-col">
          <div className="text-sm font-syncopate font-bold tracking-[0.5em] text-white leading-none">D U N E</div>
          <div className="text-[7px] tracking-[0.4em] text-white/50 uppercase ml-[0.1em] mt-1">A W A K E N I N G</div>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex items-center space-x-12">
          <a href="#" className="text-[9px] tracking-[0.3em] font-medium uppercase text-white/60 hover:text-white transition-all">Story</a>
          <a href="#" className="text-[9px] tracking-[0.3em] font-medium uppercase text-white/60 hover:text-white transition-all">Music</a>
          <a href="#" className="text-[9px] tracking-[0.3em] font-medium uppercase text-white/60 hover:text-white transition-all">Graphics</a>
        </div>

        {/* Right Pre-Order Button */}
        <div>
          <button className="px-10 py-2 border border-[#C5A059] text-[9px] tracking-[0.3em] font-bold uppercase text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all rounded-sm backdrop-blur-sm">
            Pre-Order
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
