
import React from 'react';
import { KnowledgeArticle } from '../types';

const articles: KnowledgeArticle[] = [
  {
    id: '1',
    title: 'The Advance Fee Trap',
    category: 'Recruitment Fraud',
    description: 'Scammers promise a high-paying job but demand payment for "training materials" or "laptop insurance" first.',
    redFlags: ['Requests for Bitcoin/Gift Cards', 'Payment required before start', 'Unrealistic salary'],
    severity: 'CRITICAL'
  },
  {
    id: '2',
    title: 'Ghost Job Postings',
    category: 'Data Mining',
    description: 'Fake listings designed to collect your SSN, address, and phone number for future identity theft.',
    redFlags: ['No official company website', 'Recruiter uses generic email', 'Instant job offer'],
    severity: 'HIGH'
  },
  {
    id: '3',
    title: 'Impersonation Attacks',
    category: 'Phishing',
    description: 'Scammers pretend to be from real HR departments (e.g., Google, Microsoft) using look-alike domains.',
    redFlags: ['Domain @google-hr-portal.com', 'Message via Telegram only', 'Pressure to act fast'],
    severity: 'MEDIUM'
  }
];

export const KnowledgeBase: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10 animate-fade-in">
      <div className="text-center">
        <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Scam Encyclopedia</h2>
        <p className="text-slate-400 mt-2">Decode the tactics used by threat actors in modern recruitment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all flex flex-col h-full shadow-lg group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded uppercase tracking-widest border border-cyan-400/20">
                {article.category}
              </span>
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                article.severity === 'CRITICAL' ? 'bg-red-500 text-white' : 
                article.severity === 'HIGH' ? 'bg-orange-500 text-white' : 'bg-yellow-500 text-black'
              }`}>
                {article.severity}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{article.title}</h3>
            <p className="text-slate-400 text-sm mb-6 flex-grow">{article.description}</p>
            
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Typical Indicators</p>
              {article.redFlags.map((flag, idx) => (
                <div key={idx} className="flex items-center text-xs text-slate-300">
                  <span className="text-red-500 mr-2">!</span>
                  {flag}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-cyan-900/10 border border-cyan-500/20 rounded-2xl p-8 text-center mt-12">
        <h3 className="text-xl font-bold text-white mb-2">Notice a new pattern?</h3>
        <p className="text-slate-400 text-sm mb-4">Our community network relies on reporting. If you found a new scam type, scan it and mark it for audit.</p>
        <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black px-6 py-2 rounded-lg text-xs uppercase tracking-widest transition-all active:scale-95">
          Submit Evidence
        </button>
      </div>
    </div>
  );
};
