
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12">
        <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold italic">S</div>
                <span className="text-xl font-extrabold tracking-tighter">SIMPOP</span>
            </div>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
                Synthetic Community as a Service. The world's first agentic growth engine for digital platforms.
            </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Platform</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">API Docs</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Live Demo</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Personas</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Roadmap</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Ethics</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Transparency</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Synthetic Disclosure</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">AI Policy</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Social</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Discord</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest">
            &copy; 2026 Dogfood Lab LLC. ALL AGENTS RESERVED.
        </p>
        <div className="flex gap-8 text-[10px] text-white/20 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
