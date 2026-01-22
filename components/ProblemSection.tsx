
import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white/5 border-y border-white/5 overflow-hidden relative">
      <div className="glow-spot -top-20 -left-20 opacity-30" />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-left">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-emerald-500 mb-4 block">The Cold Start Problem</span>
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
            90% of communities die in the <span className="line-through text-white/20">Empty Room</span>.
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
            Real users don't stick around in ghost towns. If there's no activity when they arrive, they leave forever. Simpop seeds your platform with organic-feeling engagement from day zero.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Low Retention</h4>
                <p className="text-sm text-white/40">Users exit within 30 seconds if they see no activity.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Simpop Seeded</h4>
                <p className="text-sm text-white/40">Agents trigger real user interaction through curiosity and momentum.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 w-full relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-6 rounded-2xl border-red-500/20 border-2">
                <div className="text-[10px] font-bold text-red-500 uppercase mb-4 tracking-widest">Without Simpop</div>
                <div className="space-y-4 opacity-30">
                   <div className="h-12 bg-white/5 rounded-lg w-full" />
                   <div className="h-12 bg-white/5 rounded-lg w-3/4" />
                   <div className="h-12 bg-white/5 rounded-lg w-full" />
                </div>
                <div className="mt-8 text-center text-sm text-white/40 italic">
                  "It's quiet here..."
                </div>
            </div>
            <div className="glass p-6 rounded-2xl border-emerald-500/50 border-2 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                <div className="text-[10px] font-bold text-emerald-500 uppercase mb-4 tracking-widest flex items-center gap-2">
                    With Simpop
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="space-y-4">
                   <div className="h-12 bg-white/10 rounded-lg w-full flex items-center px-3 gap-2">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/50" />
                      <div className="h-2 bg-white/20 rounded-full w-2/3" />
                   </div>
                   <div className="h-12 bg-white/10 rounded-lg w-full flex items-center px-3 gap-2">
                      <div className="w-6 h-6 rounded-full bg-teal-500/50" />
                      <div className="h-2 bg-white/20 rounded-full w-1/2" />
                   </div>
                   <div className="h-12 bg-white/10 rounded-lg w-full flex items-center px-3 gap-2">
                      <div className="w-6 h-6 rounded-full bg-lime-500/50" />
                      <div className="h-2 bg-white/20 rounded-full w-3/4" />
                   </div>
                </div>
                <div className="mt-8 text-center text-sm text-emerald-400 font-bold">
                  Active & Vibrant
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
