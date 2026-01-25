import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { User, Mail, Shield, Save, CheckCircle, AlertCircle, LogOut } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, signOut } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (user?.user_metadata?.display_name) {
      setDisplayName(user.user_metadata.display_name);
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.updateUser({
      data: { display_name: displayName }
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    }
    setLoading(false);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-4">
          <div className="glass p-6 rounded-3xl border border-white/10 text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-black">
              {displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase()}
            </div>
            <h2 className="font-bold text-xl mb-1">{displayName || 'User'}</h2>
            <p className="text-white/40 text-sm truncate">{user.email}</p>
          </div>
          
          <button 
            onClick={() => signOut()}
            className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-red-500/10 text-red-400 font-bold hover:bg-red-500/20 transition-all border border-red-500/10"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/10">
            <h1 className="text-3xl font-black mb-8 flex items-center gap-4">
              <Shield className="text-emerald-400" size={32} />
              Account Settings
            </h1>

            <form onSubmit={handleUpdateProfile} className="space-y-8">
              {message && (
                <div className={`p-4 rounded-xl flex items-center gap-3 text-sm ${
                  message.type === 'success' 
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                    : 'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}>
                  {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  {message.text}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/50 ml-1">Account Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white/50 cursor-not-allowed"
                    />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={20} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/50 ml-1">Display Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                      placeholder="Enter your name"
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-3 bg-white text-black px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] disabled:opacity-50"
                >
                  <Save size={20} />
                  {loading ? 'Saving Changes...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border border-white/10">
            <h3 className="text-xl font-bold mb-4">Security</h3>
            <p className="text-white/40 mb-6 italic">Password management and MFA features are coming in the next release.</p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-sm font-mono text-white/30">
              User ID: {user.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
