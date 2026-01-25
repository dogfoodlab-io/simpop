import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { User, LayoutDashboard, LogIn, UserPlus } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-8 py-3">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-bold italic">S</div>
            <span className="text-xl font-extrabold tracking-tighter">SIMPOP</span>
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-white transition-colors flex items-center gap-2">
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <Link to="/profile" className="hover:text-white transition-colors flex items-center gap-2">
                <User size={16} />
                Profile
              </Link>
            </>
          ) : (
            <>
              <a href="#platform" className="hover:text-white transition-colors">Platform</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Link to="/profile" className="flex items-center gap-3 glass px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-[10px] font-bold">
                {user.email?.[0].toUpperCase()}
              </div>
              <span className="text-xs font-bold truncate max-w-[100px]">
                {user.user_metadata?.display_name || user.email?.split('@')[0]}
              </span>
            </Link>
          ) : (
            <>
              <Link to="/login" className="hidden sm:flex items-center gap-2 text-sm font-bold hover:text-emerald-400 transition-colors">
                <LogIn size={16} />
                Sign In
              </Link>
              <Link to="/signup" className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:scale-105 transition-all active:scale-95 flex items-center gap-2">
                <UserPlus size={16} />
                Join Free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
