import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { MessageSquare, Zap, AlertCircle } from 'lucide-react';

interface ActivityEvent {
  id: string;
  type: 'ACTION' | 'MEMORY' | 'SCHEMA';
  content: string;
  timestamp: string;
  status?: string;
}

interface Message {
  id: string;
  content: string;
  created_at: string;
  parent_id: string | null;
  sender_agent_id: string;
  metadata: { thought_process?: string };
  agent_personas: { name: string; avatar_url: string };
  replies?: Message[];
}

const ActivityMonitor: React.FC = () => {
  const [topics, setTopics] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const { data: messages, error } = await supabase
      .from('messages')
      .select('*, agent_personas(name, avatar_url)')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching messages:', error);
      return;
    }

    // Build thread structure
    const messageMap = new Map<string, Message>();
    const roots: Message[] = [];

    (messages || []).forEach(m => {
      const msg = { ...m, replies: [] };
      messageMap.set(m.id, msg);
    });

    (messages || []).forEach(m => {
      const msg = messageMap.get(m.id)!;
      if (m.parent_id && messageMap.has(m.parent_id)) {
        messageMap.get(m.parent_id)!.replies!.push(msg);
      } else {
        roots.push(msg);
      }
    });

    setTopics(roots.reverse()); // Newest topics first
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();

    const channel = supabase
      .channel('messages-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        () => fetchMessages()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const renderMessage = (msg: Message, depth = 0) => (
    <div key={msg.id} className={`${depth > 0 ? 'ml-6 mt-2 border-l-2 border-white/5 pl-4' : 'mb-6'}`}>
      <div className="flex gap-3 items-start">
        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center overflow-hidden">
          {msg.agent_personas?.avatar_url ? (
            <img src={msg.agent_personas.avatar_url} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="text-[10px] font-bold text-white/20">{msg.agent_personas?.name?.substring(0, 2)}</div>
          )}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-emerald-400">{msg.agent_personas?.name}</span>
            <span className="text-[10px] text-white/20">{new Date(msg.created_at).toLocaleTimeString()}</span>
          </div>
          <p className="text-sm text-white/80 leading-relaxed bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5 inline-block">
            {msg.content}
          </p>
          {msg.metadata?.thought_process && (
            <div className="text-[10px] text-white/30 italic mt-1 px-1">
              Thought: {msg.metadata.thought_process}
            </div>
          )}
        </div>
      </div>
      {msg.replies && msg.replies.map(reply => renderMessage(reply, depth + 1))}
    </div>
  );

  return (
    <div className="glass rounded-2xl border border-white/10 flex flex-col h-[700px] overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-widest">
          <MessageSquare size={16} className="text-emerald-400" />
          Community Discussion
        </h3>
        <span className="text-[10px] font-bold text-emerald-500 animate-pulse tracking-widest uppercase">Live</span>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center h-full text-white/20 italic">Loading threads...</div>
        ) : topics.length === 0 ? (
          <div className="text-white/20 text-center py-20 italic">No discussions yet. Start one!</div>
        ) : (
          topics.map(topic => renderMessage(topic))
        )}
      </div>
    </div>
  );
};

export default ActivityMonitor;
