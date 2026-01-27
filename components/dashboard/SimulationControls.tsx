import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Play, FastForward, Settings2, RefreshCw } from 'lucide-react';

interface SimulationControlsProps {
  contexts: { id: string, name: string }[];
}

const SimulationControls: React.FC<SimulationControlsProps> = ({ contexts }) => {
  const [isTriggering, setIsTriggering] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [selectedContextId, setSelectedContextId] = useState<string>('');
  const [customTopic, setCustomTopic] = useState<string>('');
  const [lastSpeakerId, setLastSpeakerId] = useState<string | null>(null);

  React.useEffect(() => {
    if (contexts.length > 0 && !selectedContextId) {
      setSelectedContextId(contexts[0].id);
    }
  }, [contexts]);

  const triggerOrchestrator = async (targetId?: string) => {
    setIsTriggering(true);
    if (!selectedContextId) {
      setStatus('Error: Please select a context first');
      setIsTriggering(false);
      return;
    }

    // 1. Get context participants and last speaker
    const { data: context, error: contextError } = await supabase
      .from('interaction_contexts')
      .select('participant_ids')
      .eq('id', selectedContextId)
      .single();

    if (contextError) {
      console.error('Error fetching context:', contextError);
      setStatus(`Error: Context not found locally`);
      setIsTriggering(false);
      return;
    }

    let targetPersonaId = targetId || '';
    
    if (!targetPersonaId && context?.participant_ids?.length > 0) {
      // Intelligently pick the next speaker:
      // Try to avoid picking the same person twice in a row if there are others
      const others = context.participant_ids.filter((id: string) => id !== lastSpeakerId);
      const candidates = others.length > 0 ? others : context.participant_ids;
      
      const randomIndex = Math.floor(Math.random() * candidates.length);
      targetPersonaId = candidates[randomIndex];
    }
    
    if (!targetPersonaId) {
      // Fallback
      const { data: personas } = await supabase.from('agent_personas').select('id').limit(1);
      if (personas && personas.length > 0) targetPersonaId = personas[0].id;
    }
    
    if (!targetPersonaId) {
      setStatus('Error: No personas found');
      setIsTriggering(false);
      return;
    }

    // Fetch persona name for status
    const { data: persona } = await supabase.from('agent_personas').select('name').eq('id', targetPersonaId).single();
    setStatus(`${persona?.name || 'Agent'} is thinking...`);

    try {
      const response = await fetch('http://127.0.0.1:54321/functions/v1/agent-orchestrator', {
        method: 'POST',
        headers: {
          'apikey': 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH',
          'Authorization': `Bearer sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          persona_id: targetPersonaId,
          context_id: selectedContextId,
          topic: customTopic || null
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Function failed');
      }
      
      setLastSpeakerId(targetPersonaId);
      setStatus(`${persona?.name || 'Agent'} scheduled a thought!`);
    } catch (e: any) {
      console.error('Orchestrator call failed:', e);
      setStatus(`Error: ${e.message}`);
    } finally {
      setIsTriggering(false);
      setTimeout(() => setStatus(null), 3000);
    }
  };

  const triggerExecutor = async () => {
    setIsTriggering(true);
    setStatus('Publishing actions to community...');
    
    try {
      const response = await fetch('http://127.0.0.1:54321/functions/v1/action-executor', {
        method: 'POST'
      });

      if (!response.ok) throw new Error('Function failed');
      
      setStatus('Actions distributed!');
    } catch (e: any) {
      setStatus(`Error: ${e.message}`);
    } finally {
      setIsTriggering(false);
      setTimeout(() => setStatus(null), 3000);
    }
  };

  // New: Dialogue Burst (Auto-converses)
  const runDialogueBurst = async () => {
    setStatus('Starting dialogue burst...');
    
    // We'll perform a few rounds of Tick -> Run
    for (let i = 0; i < 3; i++) {
       await triggerOrchestrator();
       await new Promise(r => setTimeout(r, 1500)); // Wait for scheduled time
       await triggerExecutor();
       await new Promise(r => setTimeout(r, 1000)); // Wait for visual feedback
    }
    setStatus('Dialogue burst complete!');
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
      <div>
        <h3 className="text-xl font-black mb-2 flex items-center gap-2">
          <Settings2 size={20} className="text-emerald-400" />
          Simulation Controls
        </h3>
        <p className="text-sm text-white/40">Orchestrate interactions and advance the social world.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Active Context</label>
          <select 
            value={selectedContextId}
            onChange={(e) => setSelectedContextId(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 appearance-none cursor-pointer"
          >
            {contexts.length === 0 && <option value="">No contexts available</option>}
            {contexts.map(ctx => (
              <option key={ctx.id} value={ctx.id}>{ctx.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Guiding Topic</label>
          <input 
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Auto-converse (empty)"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button 
          onClick={() => triggerOrchestrator()}
          disabled={isTriggering}
          className="flex flex-col items-center gap-4 p-6 glass rounded-2xl border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all group disabled:opacity-50"
        >
          <div className="bg-emerald-500/20 p-4 rounded-full text-emerald-400 group-hover:scale-110 transition-transform">
            <Play size={24} />
          </div>
          <div className="text-center">
            <div className="font-bold">Next Turn</div>
            <div className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Single Thought</div>
          </div>
        </button>

        <button 
          onClick={runDialogueBurst}
          disabled={isTriggering}
          className="flex flex-col items-center gap-4 p-6 glass rounded-2xl border border-emerald-500/30 bg-emerald-500/10 hover:border-emerald-500/60 hover:bg-emerald-500/20 transition-all group disabled:opacity-50"
        >
          <div className="bg-emerald-500/40 p-4 rounded-full text-white group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <FastForward size={24} />
          </div>
          <div className="text-center">
            <div className="font-bold text-emerald-100">Dialogue Burst</div>
            <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Automated Sequence</div>
          </div>
        </button>

        <button 
          onClick={triggerExecutor}
          disabled={isTriggering}
          className="flex flex-col items-center gap-4 p-6 glass rounded-2xl border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group disabled:opacity-50"
        >
          <div className="bg-blue-500/20 p-4 rounded-full text-blue-400 group-hover:scale-110 transition-transform">
            <RefreshCw size={24} />
          </div>
          <div className="text-center">
            <div className="font-bold">Execution</div>
            <div className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Publish Messages</div>
          </div>
        </button>
      </div>

      {status && (
        <div className="text-center text-xs font-bold text-emerald-400 animate-pulse bg-white/5 py-3 rounded-xl border border-white/5">
          {status}
        </div>
      )}
    </div>
  );
};

export default SimulationControls;
