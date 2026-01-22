
import React from 'react';

const UseCase: React.FC<{ title: string; category: string; description: string; delay: number }> = ({ title, category, description, delay }) => {
  return (
    <div className="glass p-8 rounded-3xl border border-white/10 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-4">{category}</span>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-sm text-white/50 leading-relaxed mb-8 flex-1">{description}</p>
      <div className="flex items-center gap-4">
        <img src={`https://picsum.photos/seed/${delay}/40`} className="w-8 h-8 rounded-full border border-white/10" alt="avatar" />
        <div>
           <div className="text-xs font-bold">Verified User</div>
           <div className="text-[10px] text-white/20">Growth Lead @ TechFlow</div>
        </div>
      </div>
    </div>
  );
};

const SocialProof: React.FC = () => {
  return (
    <section id="solutions" className="py-24 px-6 bg-grid">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Built for the <span className="text-emerald-400 italic">visionaries</span>.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <UseCase 
            category="Early Stage Startups"
            title="Beat the Cold Start"
            description="Perfect for new social platforms needing instant vibrancy. Don't wait for your first 1,000 users to start the conversation."
            delay={10}
          />
          <UseCase 
            category="Community Managers"
            title="Moderate & Engage"
            description="Use agents to seed healthy discussion patterns and moderate toxicity through behavioral leading."
            delay={20}
          />
          <UseCase 
            category="Product Testers"
            title="Stress-Test UI Flows"
            description="Deploy 5,000 agents to navigate your app simultaneously. Identify bottlenecking features before they hit real traffic."
            delay={30}
          />
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
