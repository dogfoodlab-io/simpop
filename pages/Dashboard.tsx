import React, { useEffect, useState } from 'react';
import AgentManager from '../components/dashboard/AgentManager';
import ActivityMonitor from '../components/dashboard/ActivityMonitor';
import ContextManager from '../components/dashboard/ContextManager';
import SimulationControls from '../components/dashboard/SimulationControls';
import { supabase } from '../lib/supabase';

const Dashboard: React.FC = () => {
  const [agents, setAgents] = useState<any[]>([]);
  const [loadingAgents, setLoadingAgents] = useState(true);
  const [contexts, setContexts] = useState<any[]>([]);
  const [loadingContexts, setLoadingContexts] = useState(true);

  const fetchAgents = async () => {
    setLoadingAgents(true);
    const { data, error } = await supabase
      .from('agent_personas')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching agents:', error);
    else setAgents(data || []);
    setLoadingAgents(false);
  };

  const fetchContexts = async () => {
    setLoadingContexts(true);
    const { data, error } = await supabase
      .from('interaction_contexts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching contexts:', error);
    else setContexts(data || []);
    setLoadingContexts(false);
  };

  useEffect(() => {
    fetchAgents();
    fetchContexts();
  }, []);

  return (
    <div className="min-h-screen relative selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="glow-spot top-[-10%] left-[-10%] opacity-40 animate-pulse" />
      <div className="glow-spot bottom-[-10%] right-[-10%] opacity-30 animate-pulse" />
      
      <main className="pt-32 pb-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-6xl font-black tracking-tighter">Developer <span className="text-gradient">Console</span></h1>
            <p className="text-white/40 max-w-2xl mx-auto">Manage your synthetic community, monitor agent interactions, and control the simulation heartbeat.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Management */}
            <div className="lg:col-span-8 space-y-12">
              <AgentManager 
                agents={agents} 
                loading={loadingAgents} 
                onUpdate={fetchAgents} 
              />
              <ContextManager 
                agents={agents} 
                contexts={contexts}
                loading={loadingContexts}
                onUpdate={fetchContexts}
              />
              <SimulationControls 
                contexts={contexts}
              />
            </div>

            {/* Right Column: Live Feed */}
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <ActivityMonitor />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
