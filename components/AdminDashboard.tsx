
import React, { useEffect, useState } from 'react';
import { scanService } from '../services/apiService';
import { ScanResult, StatCardProps } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const StatCard: React.FC<StatCardProps> = ({ label, value, color }) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-lg group hover:border-slate-600 transition-all">
    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-slate-400 transition-colors">{label}</p>
    <p className={`text-4xl font-black mt-2 tracking-tight ${color}`}>{value}</p>
  </div>
);

export const AdminDashboard: React.FC = () => {
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [stats, setStats] = useState({ total: 0, scams: 0, suspicious: 0, safe: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    setLoading(true);
    try {
      const [h, s] = await Promise.all([
        scanService.getHistory(),
        scanService.getGlobalStats()
      ]);
      setHistory(h);
      setStats(s);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Safe', count: stats.safe },
    { name: 'Suspicious', count: stats.suspicious },
    { name: 'Scam', count: stats.scams },
  ];

  if (loading) return <div className="text-center py-20 text-slate-500 animate-pulse">Loading intelligence data...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Threat Intelligence Center</h2>
          <p className="text-slate-500 text-sm">Monitoring fraudulent recruitment activity across the platform</p>
        </div>
        <button 
          onClick={async () => { await scanService.clearAllData(); refreshData(); }}
          className="text-[10px] font-bold tracking-widest text-red-500 border border-red-900 hover:bg-red-500 hover:text-white px-4 py-2 rounded transition-all"
        >
          PURGE DATA STORE
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Analyses Performed" value={stats.total} color="text-white" />
        <StatCard label="Definite Scams" value={stats.scams} color="text-red-500" />
        <StatCard label="Active Alerts" value={stats.suspicious} color="text-yellow-500" />
        <StatCard label="Success Rate" value={stats.safe} color="text-green-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Real-time Activity Log</h3>
            <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-slate-400">
              <thead className="text-[10px] text-slate-500 uppercase font-black bg-slate-950">
                <tr>
                  <th className="px-6 py-4">TIMESTAMP</th>
                  <th className="px-6 py-4">FORENSIC SNIPPET</th>
                  <th className="px-6 py-4">RISK</th>
                  <th className="px-6 py-4">VERDICT</th>
                </tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-600">Secure. No threats detected in database.</td></tr>
                ) : (
                  history.slice(0, 10).map((scan) => (
                    <tr key={scan.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-mono">{new Date(scan.timestamp).toLocaleTimeString()}</td>
                      <td className="px-6 py-4 max-w-xs truncate">{scan.inputText.substring(0, 50)}...</td>
                      <td className="px-6 py-4"><span className="font-mono font-bold text-cyan-400">{scan.riskScore}%</span></td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-sm text-[9px] font-black tracking-tighter ${
                          scan.verdict === 'SCAM' ? 'bg-red-500 text-white' :
                          scan.verdict === 'SUSPICIOUS' ? 'bg-yellow-500 text-slate-900' :
                          'bg-green-500 text-white'
                        }`}>
                          {scan.verdict}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-8">Verdict Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
