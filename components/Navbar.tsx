
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-8 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold italic">S</div>
          <span className="text-xl font-extrabold tracking-tighter">SIMPOP</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <a href="#platform" className="hover:text-white transition-colors">Platform</a>
          <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
          <a href="#developers" className="hover:text-white transition-colors">Developers</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        <div>
          <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition-all active:scale-95">
            Get Early Access
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
