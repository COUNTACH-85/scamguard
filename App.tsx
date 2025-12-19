
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AnalysisView } from './components/AnalysisView';
import { AdminDashboard } from './components/AdminDashboard';
import { KnowledgeBase } from './components/KnowledgeBase';
import { Login } from './components/Login';
import { User } from './types';
import { authService } from './services/apiService';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'scan' | 'admin' | 'knowledge'>('scan');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = authService.getCurrentSession();
    if (session) {
      setUser(session.user);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-cyan-500 animate-pulse font-mono text-xl tracking-[0.5em] uppercase">Booting ScamGuard OS...</div>
    </div>
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans">
        <header className="py-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>
          <h1 className="text-7xl font-black text-white tracking-tighter uppercase italic mb-2 relative">Scam<span className="text-cyan-500">Guard</span></h1>
          <p className="text-slate-600 text-[10px] font-bold tracking-[0.6em] uppercase relative">Advanced Forensic Intelligence Platform</p>
        </header>
        <Login onLoginSuccess={handleLogin} />
        <footer className="mt-20 py-12 text-center text-slate-800 text-[10px] font-bold tracking-widest uppercase border-t border-slate-900/50 mx-auto max-w-4xl">
          Protocol: SCAMGUARD-v3.1.0-ALPHA | Secure Deployment Node: India-01
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans">
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main className="py-8 animate-fade-in min-h-[70vh]">
        {currentView === 'scan' && <AnalysisView user={user} />}
        {currentView === 'knowledge' && <KnowledgeBase />}
        {currentView === 'admin' && (user.role === 'admin' ? <AdminDashboard /> : <AnalysisView user={user} />)}
      </main>

      <footer className="border-t border-slate-900/50 mt-20 py-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-left">
            <h4 className="text-white font-black italic tracking-tighter uppercase">Scam<span className="text-cyan-500">Guard</span></h4>
            <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest mt-1">Defending the Next Generation of Professionals</p>
          </div>
          <div className="text-right">
            <p className="text-slate-600 text-[9px] font-bold tracking-widest uppercase mb-2">Encryption active: 4096-bit RSA</p>
            <p className="text-cyan-600 text-[10px] font-black uppercase">Active Session: {user.email} (UID: {user.id.slice(0, 8)})</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
