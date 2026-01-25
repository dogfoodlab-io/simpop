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

const ActivityMonitor: React.FC = () => {
  const [events, setEvents] = useState<ActivityEvent[]>([]);

  const fetchRecentActivity = async () => {
    const { data: actions } = await supabase
      .from('action_plans')
      .select('*, agent_personas(name), interaction_contexts(name)')
      .order('created_at', { ascending: false })
      .limit(10);

    const { data: memories } = await supabase
      .from('memory_events')
      .select('*, agent_personas(name)')
      .order('timestamp', { ascending: false })
      .limit(10);

    const combined: ActivityEvent[] = [
      ...(actions || []).map(a => ({
        id: a.id,
        type: 'ACTION' as const,
        content: `${(a as any).agent_personas?.name || 'Unknown'}: "${a.payload.content}" in ${(a as any).interaction_contexts?.name || 'Unknown'}`,
        timestamp: a.created_at,
        status: a.status
      })),
      ...(memories || []).map(m => ({
        id: m.id,
        type: 'MEMORY' as const,
        content: `Memory (${(m as any).agent_personas?.name || 'Unknown'}): ${m.content.substring(0, 50)}...`,
        timestamp: m.timestamp
      }))
    ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    setEvents(combined);
  };

  useEffect(() => {
    fetchRecentActivity();

    console.log('ActivityMonitor: Setting up realtime...');
    const channel = supabase
      .channel('dashboard-activity')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'action_plans' },
        (payload) => {
          console.log('ActivityMonitor: action_plans change:', payload);
          fetchRecentActivity(); // Refresh for consistency
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'memory_events' },
        (payload) => {
          console.log('ActivityMonitor: memory_events change:', payload);
          fetchRecentActivity(); // Refresh for consistency
        }
      )
      .subscribe((status) => {
        console.log('ActivityMonitor: Realtime Status:', status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="glass rounded-2xl border border-white/10 flex flex-col h-[600px] overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <h3 className="font-bold flex items-center gap-2">
          <Zap size={18} className="text-emerald-400" />
          Live Community Feed
        </h3>
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 animate-pulse">Live</span>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {events.length === 0 ? (
          <div className="text-white/20 text-center py-20 italic">No activity recorded yet...</div>
        ) : (
          events.map(event => (
            <div key={event.id} className="flex gap-4 items-start animate-in fade-in slide-in-from-left-2 duration-500">
              <div className={`p-2 rounded-lg mt-1 ${
                event.type === 'ACTION' ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {event.type === 'ACTION' ? <MessageSquare size={14} /> : <Zap size={14} />}
              </div>
              <div className="space-y-1">
                <div className="text-sm text-white/80">{event.content}</div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/30">{new Date(event.timestamp).toLocaleTimeString()}</span>
                  {event.status && (
                    <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      event.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-400' : 
                      event.status === 'FAILED' ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-white/40'
                    }`}>
                      {event.status}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityMonitor;
