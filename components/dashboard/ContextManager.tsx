import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { MessageSquare, Plus, Trash2, Users, RotateCcw } from 'lucide-react';

interface InteractionContext {
  id: string;
  name: string;
  participant_ids: string[];
  summary: string;
  sentiment_state: string;
  created_at: string;
}

interface ContextManagerProps {
  agents: { id: string, name: string }[];
  contexts: InteractionContext[];
  loading: boolean;
  onUpdate: () => void;
}

const ContextManager: React.FC<ContextManagerProps> = ({ agents, contexts, loading, onUpdate }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);

  const addContext = async () => {
    if (!newName.trim()) return;

    const { error } = await supabase
      .from('interaction_contexts')
      .insert([{ 
        name: newName, 
        participant_ids: selectedAgents,
        summary: 'A new conversation begins.',
        sentiment_state: 'Neutral'
      }]);

    if (error) {
      console.error('Error adding context:', error);
    } else {
      onUpdate();
      setIsAdding(false);
      setNewName('');
      setSelectedAgents([]);
    }
  };

  const deleteContext = async (id: string) => {
    const { error } = await supabase
      .from('interaction_contexts')
      .delete()
      .eq('id', id);

    if (error) console.error('Error deleting context:', error);
    else onUpdate();
  };

  const toggleAgent = (id: string) => {
    setSelectedAgents(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const getParticipantNames = (ids: string[]) => {
    return ids.map(id => agents.find(a => a.id === id)?.name).filter(Boolean).join(', ');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black tracking-tighter">Interaction <span className="text-gradient">Contexts</span></h2>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-blue-600 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-blue-500 transition-all"
        >
          {isAdding ? <RotateCcw size={18} /> : <Plus size={18} />}
          {isAdding ? 'Cancel' : 'New Context'}
        </button>
      </div>

      {isAdding && (
        <div className="glass p-6 rounded-2xl border border-white/10 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest px-1">Context Name</label>
            <input 
              type="text" 
              placeholder="e.g. Town Square, Secret Lab" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Participants</label>
              <span className="text-[10px] text-blue-400 font-bold">{selectedAgents.length} selected</span>
            </div>
            {agents.length > 0 ? (
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                {agents.map(agent => (
                  <button
                    key={agent.id}
                    onClick={() => toggleAgent(agent.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border flex items-center gap-2 ${
                      selectedAgents.includes(agent.id)
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                        : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20 hover:text-white/60'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${selectedAgents.includes(agent.id) ? 'bg-blue-400 animate-pulse' : 'bg-white/20'}`} />
                    {agent.name}
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center bg-white/5 rounded-xl border border-dashed border-white/10">
                <p className="text-white/30 text-sm">No agents available. Create some above first!</p>
              </div>
            )}
          </div>

          <button 
            onClick={addContext}
            disabled={!newName.trim() || selectedAgents.length === 0}
            className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:hover:scale-100 mt-2 shadow-lg shadow-white/5"
          >
            Create Context
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-white/40 italic">Syncing contexts...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contexts.map(context => (
            <div key={context.id} className="glass p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button 
                  onClick={() => deleteContext(context.id)}
                  className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/10 rounded-lg text-white/50 hover:text-red-400 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="flex gap-4 mb-4">
                <div className="bg-blue-500/20 p-3 rounded-xl h-fit">
                  <MessageSquare className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{context.name}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-tighter mt-1">
                    <Users size={10} />
                    <span>{context.participant_ids?.length || 0} participants</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs text-white/40 line-clamp-1">
                  <span className="text-blue-400/60 mr-2">POOLED:</span>
                  {getParticipantNames(context.participant_ids) || 'No participants'}
                </div>
                
                <p className="text-sm text-white/50 line-clamp-2 italic border-l-2 border-white/10 pl-3 bg-white/5 py-2 pr-2 rounded-r-lg">
                  "{context.summary || 'A new conversation begins.'}"
                </p>
              </div>
            </div>
          ))}
          {contexts.length === 0 && !isAdding && (
            <div className="md:col-span-2 py-12 text-center glass rounded-2xl border border-dashed border-white/10">
              <p className="text-white/30">No interaction contexts found. Create one to start the simulation.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ContextManager;
