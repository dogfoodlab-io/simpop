
import React from 'react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, className = '', accent = 'emerald' }) => {
  return (
    <div className={`glass p-8 rounded-3xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all group overflow-hidden relative ${className}`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-${accent}-500/10 blur-[60px] group-hover:bg-${accent}-500/20 transition-all`} />
      <div>
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-2xl font-bold mb-3 tracking-tight">{title}</h3>
        <p className="text-white/60 leading-relaxed text-sm md:text-base">{description}</p>
      </div>
      <div className="mt-8">
        <span className="text-xs font-bold tracking-widest uppercase text-white/30 group-hover:text-white transition-colors cursor-pointer flex items-center gap-2">
          Learn More <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </span>
      </div>
    </div>
  );
};

const BentoGrid: React.FC = () => {
  return (
    <section id="platform" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Everything you need to <span className="text-gradient">grow safely.</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            Our platform provides the infrastructure to simulate organic growth and rigorous usability testing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <FeatureCard 
            className="md:col-span-8 md:row-span-1"
            title="Persistent Personas"
            description="Our agents aren't just bots. They possess long-term memory, evolving life histories, and distinct psychological profiles that ensure consistent, believable interaction over months."
            icon={<svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
          />
          <FeatureCard 
            className="md:col-span-4"
            title="Autonomous Scheduling"
            accent="teal"
            description="Agents wake up, interact, and sleep based on realistic global timezone patterns."
            icon={<svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
          <FeatureCard 
            className="md:col-span-4"
            title="Usability Feedback"
            accent="lime"
            description="Detect friction before your users do. Agents report frustration points automatically."
            icon={<svg className="w-6 h-6 text-lime-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
          <FeatureCard 
            className="md:col-span-8"
            title="API-First Infrastructure"
            accent="emerald"
            description="One-click integration for Discord, Slack, and custom Webhooks. Manage your entire synthetic community through a robust, well-documented REST API."
            icon={<svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
          />
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
