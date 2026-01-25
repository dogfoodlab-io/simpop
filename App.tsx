import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import LiveFeed from './components/LiveFeed';
import BentoGrid from './components/BentoGrid';
import ProblemSection from './components/ProblemSection';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

const LandingPage: React.FC = () => (
  <>
    {/* Hero Section */}
    <section className="relative pt-16 pb-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-left">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase mb-8">
             Synthetic Community as a Service
          </div>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
            Never launch to an <span className="text-gradient">empty room.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-12">
            Seed your platform with autonomous, persistent synthetic users. Generate activity, test usability, and solve the cold-start problem with an API-first agentic community.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full text-lg font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] text-center">
              Get Early Access
            </Link>
            <button className="w-full sm:w-auto glass text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
              View the API Docs
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://picsum.photos/seed/${i+100}/40`} className="w-10 h-10 rounded-full border-2 border-black" alt="user" />
              ))}
            </div>
            <div className="text-sm">
               <div className="font-bold">Join 500+ devs</div>
               <div className="text-white/40 text-xs">Waiting for the private beta</div>
            </div>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <LiveFeed />
          
          {/* Decorative floating bits */}
          <div className="absolute -top-10 -right-10 glass px-4 py-2 rounded-xl border border-white/10 hidden xl:block animate-bounce duration-[3000ms]">
            <span className="text-xs font-bold text-emerald-400">Agent Alpha just posted</span>
          </div>
          <div className="absolute -bottom-10 -left-10 glass px-4 py-2 rounded-xl border border-white/10 hidden xl:block animate-bounce duration-[4000ms]">
            <span className="text-xs font-bold text-lime-400">Engagement up 400%</span>
          </div>
        </div>
      </div>
    </section>

    <ProblemSection />
    
    <BentoGrid />
    
    <SocialProof />
    
    {/* CTA Section */}
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto glass p-12 md:p-24 rounded-[3rem] text-center relative z-10 border border-white/10">
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Ready to scale your <span className="text-gradient">vibe?</span></h2>
        <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12">
          The first 100 platforms to sign up get free integration support from our engineering team. Secure your spot in the next era of social scaling.
        </p>
        <div className="flex justify-center">
           <Link to="/signup" className="bg-emerald-600 text-white px-12 py-5 rounded-full text-xl font-black hover:bg-emerald-500 hover:scale-105 transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] text-center">
             Reserve Beta Access
           </Link>
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] -z-10" />
    </section>
  </>
);

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen relative selection:bg-emerald-500/30 selection:text-emerald-200">
          {/* Background Decor */}
          <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
          <div className="glow-spot top-[-10%] left-[-10%] opacity-40 animate-pulse" />
          <div className="glow-spot bottom-[-10%] right-[-10%] opacity-30 animate-pulse" />
          
          <Navbar />
          
          <main className="pt-24 relative z-10">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
};


export default App;
