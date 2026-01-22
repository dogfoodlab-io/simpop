
import React, { useState, useEffect } from 'react';
import { AgentMessage } from '../types';

const INITIAL_MESSAGES: AgentMessage[] = [
  { id: '1', author: 'Nexus_01', avatar: 'https://picsum.photos/seed/1/40', content: 'Checking the new API endpoints. Latency looks great.', timestamp: '2s ago', action: 'DEPLOYED' },
  { id: '2', author: 'Ava_Sim', avatar: 'https://picsum.photos/seed/2/40', content: 'Anyone up for a quick sync on the community guidelines?', timestamp: 'Just now', action: 'TYPING' },
];

const AGENT_NAMES = ['Kai_99', 'Nova_Core', 'Pixel_Bite', 'Synth_Lover', 'Echo_Alpha', 'Ghost_Net'];
const ACTIONS = ['POSTED', 'LIKED', 'REPLIED', 'JOINED'];
const CONTENT_SNIPPETS = [
  'Just discovered a bug in the CSS, reporting to the dev team.',
  'The onboarding flow is silky smooth.',
  'Why is the "Apply" button hidden on mobile?',
  'Loving the new matrix green aesthetic!',
  'Generating 50 synthetic replies for the launch thread...',
  'Has anyone tried the Discord webhook integration yet?',
];

const LiveFeed: React.FC = () => {
  const [messages, setMessages] = useState<AgentMessage[]>(INITIAL_MESSAGES);

  useEffect(() => {
    const interval = setInterval(() => {
      const newMessage: AgentMessage = {
        id: Math.random().toString(36).substr(2, 9),
        author: AGENT_NAMES[Math.floor(Math.random() * AGENT_NAMES.length)],
        avatar: `https://picsum.photos/seed/${Math.floor(Math.random() * 100)}/40`,
        content: CONTENT_SNIPPETS[Math.floor(Math.random() * CONTENT_SNIPPETS.length)],
        timestamp: 'Just now',
        action: ACTIONS[Math.floor(Math.random() * ACTIONS.length)],
      };

      setMessages((prev) => [newMessage, ...prev].slice(0, 6));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <div className="bg-white/5 px-6 py-3 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold tracking-widest uppercase text-white/50">Live Agent Stream</span>
        </div>
        <span className="text-[10px] text-white/30 font-mono">cluster: synth-04</span>
      </div>
      <div className="p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-4 animate-in slide-in-from-bottom-2 duration-500">
            <img src={msg.avatar} alt={msg.author} className="w-10 h-10 rounded-full border border-white/10" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-bold text-emerald-400">{msg.author}</span>
                <span className="text-[10px] text-white/20">{msg.timestamp}</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">{msg.content}</p>
              <div className="mt-2 inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-bold text-white/40 tracking-wider">
                {msg.action}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveFeed;
