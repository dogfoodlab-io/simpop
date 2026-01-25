import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { User, Plus, Trash2, Edit2, RotateCcw, Sparkles } from 'lucide-react';

interface AgentPersona {
  id: string;
  name: string;
  biography: string;
  traits: any;
  goal_hierarchy: string;
  avatar_url: string;
}

interface AgentManagerProps {
  agents: AgentPersona[];
  loading: boolean;
  onUpdate: () => void;
}

const AgentManager: React.FC<AgentManagerProps> = ({ agents, loading, onUpdate }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isBulkAdding, setIsBulkAdding] = useState(false);
  const [newAgent, setNewAgent] = useState({ name: '', biography: '', goal_hierarchy: '' });
  const [vibe, setVibe] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const addAgent = async () => {
    const { error } = await supabase
      .from('agent_personas')
      .insert([newAgent]);

    if (error) console.error('Error adding agent:', error);
    else {
      onUpdate();
      setIsAdding(false);
      setNewAgent({ name: '', biography: '', goal_hierarchy: '' });
    }
  };

  const bulkGenerate = async () => {
    if (!vibe) return;
    setIsGenerating(true);
    try {
      const response = await fetch('http://127.0.0.1:54321/functions/v1/persona-generator', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH',
          'Authorization': `Bearer sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH`
        },
        body: JSON.stringify({ vibe, count: 5 })
      });
      
      const result = await response.json();
      if (result.success) {
        onUpdate();
        setIsBulkAdding(false);
        setVibe('');
      } else {
        console.error('Generation failed:', result.error);
      }
    } catch (e) {
      console.error('Error triggering generation:', e);
    } finally {
      setIsGenerating(false);
    }
  };

  const deleteAgent = async (id: string) => {
    const { error } = await supabase
      .from('agent_personas')
      .delete()
      .eq('id', id);

    if (error) console.error('Error deleting agent:', error);
    else onUpdate();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black tracking-tighter">Agent <span className="text-gradient">Personas</span></h2>
        <div className="flex gap-3">
          <button 
            onClick={() => { setIsBulkAdding(!isBulkAdding); setIsAdding(false); }}
            className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${isBulkAdding ? 'bg-purple-600 text-white' : 'bg-purple-600/20 text-purple-400 hover:bg-purple-600/30'}`}
          >
            <Sparkles size={18} />
            {isBulkAdding ? 'Cancel' : 'Bulk Generate'}
          </button>
          <button 
            onClick={() => { setIsAdding(!isAdding); setIsBulkAdding(false); }}
            className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${isAdding ? 'bg-emerald-600 text-white' : 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30'}`}
          >
            {isAdding ? <RotateCcw size={18} /> : <Plus size={18} />}
            {isAdding ? 'Cancel' : 'New Agent'}
          </button>
        </div>
      </div>

      {isBulkAdding && (
        <div className="glass p-6 rounded-2xl border border-white/10 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Community Vibe / Direction</label>
            <textarea 
              placeholder="e.g. A high-fantasy tavern, a cyberpunk hacker collective, or a group of enthusiastic bird watchers." 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 h-24"
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
            />
          </div>
          <button 
            onClick={bulkGenerate}
            disabled={isGenerating || !vibe}
            className="w-full bg-purple-600 text-white font-black py-3 rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <RotateCcw className="animate-spin" size={20} />
                Generating 5 Personas...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Personas
              </>
            )}
          </button>
        </div>
      )}

      {isAdding && (
        <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
          <input 
            type="text" 
            placeholder="Agent Name" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50"
            value={newAgent.name}
            onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })}
          />
          <textarea 
            placeholder="Biography / Persona" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500/50 h-32"
            value={newAgent.biography}
            onChange={(e) => setNewAgent({ ...newAgent, biography: e.target.value })}
          />
          <button 
            onClick={addAgent}
            className="w-full bg-white text-black font-black py-3 rounded-xl hover:scale-[1.02] transition-all"
          >
            Create Agent
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-white/40">Loading agents...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map(agent => (
            <div key={agent.id} className="glass p-6 rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-emerald-500/20 p-3 rounded-xl">
                  <User className="text-emerald-400" size={24} />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-white/50 hover:text-white transition-colors">
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => deleteAgent(agent.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-white/50 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{agent.name}</h3>
              <p className="text-sm text-white/50 line-clamp-3 mb-4">{agent.biography}</p>
              <div className="flex flex-wrap gap-2">
                {agent.traits && Object.entries(agent.traits).map(([key, val]) => (
                  <span key={key} className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-emerald-400/70">
                    {key}: {val as any}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AgentManager;
