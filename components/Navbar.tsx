
import React from 'react';
import { User } from '../types';

interface NavbarProps {
  currentView: 'scan' | 'admin' | 'knowledge';
  setView: (view: 'scan' | 'admin' | 'knowledge') => void;
  user: User;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, user, onLogout }) => {
  return (
    <nav className="w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer group" onClick={() => setView('scan')}>
            <div className="relative">
              <svg className="h-10 w-10 text-cyan-500 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div className="absolute inset-0 bg-cyan-500 blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
            </div>
            <span className="ml-3 text-2xl font-black italic tracking-tighter text-white">
              SCAM<span className="text-cyan-500">GUARD</span>
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="hidden md:flex items-center space-x-1">
              <button
                onClick={() => setView('scan')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  currentView === 'scan' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                Forensic Scanner
              </button>
              <button
                onClick={() => setView('knowledge')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  currentView === 'knowledge' ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                Encyclopedia
              </button>
              {user.role === 'admin' && (
                <button
                  onClick={() => setView('admin')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    currentView === 'admin' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  Admin Terminal
                </button>
              )}
            </div>

            <div className="flex items-center pl-6 ml-4 border-l border-slate-900">
              <div className="text-right mr-4 hidden sm:block">
                <p className="text-[10px] font-black text-white leading-tight uppercase tracking-widest">{user.name}</p>
                <p className="text-[9px] text-cyan-600 font-bold uppercase tracking-[0.2em]">{user.role} active</p>
              </div>
              <button
                onClick={onLogout}
                className="p-3 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"
                title="Secure Terminal Exit"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
