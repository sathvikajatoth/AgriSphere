import React, { useState, useEffect } from 'react';
import { services } from '../lib/services';
import { AdminUsageStats, User } from '../types';
import { Users, BarChart3, Trash2, ShieldAlert, Sparkles, Database, ShieldX, CheckSquare } from 'lucide-react';

export default function AdminPanel() {
  const [stats, setStats] = useState<AdminUsageStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminWorkspace = async () => {
    setLoading(true);
    setError(null);
    try {
      const metrics = await services.getAdminStats();
      setStats(metrics);
      const directory = await services.getUsers();
      setUsers(directory);
    } catch (err: any) {
      setError(err.message || 'Verification failed. Admin privileges required.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminWorkspace();
  }, []);

  const handleDeleteUser = async (id: string, name: string) => {
    if (!window.confirm(`Are you absolutely sure you want to remove user "${name}" from AgriSphere's persistent server?`)) {
      return;
    }
    try {
      await services.deleteUser(id);
      fetchAdminWorkspace();
    } catch (err) {
      console.error(err);
    }
  };

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-100 p-8 rounded-2xl text-center space-y-4 font-sans">
        <ShieldX className="w-12 h-12 text-rose-600 mx-auto" />
        <h3 className="text-slate-800 font-bold">Unauthorized sovereign view</h3>
        <p className="text-xs text-rose-700/80 max-w-sm mx-auto leading-relaxed">
          The selected credentials do not hold agricultural officer or system administration clearance keys. Sign out and enter as "admin@agrisphere.com" to monitor diagnostics.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            Central AgriSphere Sovereign Console
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Control crop registries, monitor active API prompts, manage registered farmer accounts, and evaluate server statistics.</p>
        </div>
      </div>

      {loading && (
        <div className="bg-white border border-slate-100 p-12 rounded-2xl text-center space-y-3">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin mx-auto" />
          <span className="text-xs text-slate-500 font-medium block">Syncing administrative records...</span>
        </div>
      )}

      {stats && !loading && (
        <div className="space-y-8">
          
          {/* Main stats blocks */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Registered Growers</span>
              <strong className="text-3xl font-black text-slate-800 font-mono block mt-2.5">{stats.totalUsers} <span className="text-xs text-slate-400">Farmers</span></strong>
            </div>
            
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Soil Predictions</span>
              <strong className="text-3xl font-black text-slate-800 font-mono block mt-2.5">{stats.totalPredictions} <span className="text-xs text-slate-400">Scans</span></strong>
            </div>

            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] text-slate-450 block font-bold uppercase leading-none">Pathology Scans</span>
              <strong className="text-3xl font-black text-slate-800 font-mono block mt-2.5">{stats.totalDiseaseScans} <span className="text-xs text-slate-400">Scans</span></strong>
            </div>

            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm">
              <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Gemini LLM Prompts</span>
              <strong className="text-3xl font-black text-emerald-600 font-mono block mt-2.5">{stats.totalChatMessages} <span className="text-xs text-emerald-500">Tokens</span></strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* User directories management */}
            <div className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-2 block flex items-center gap-1.5 font-mono">
                <Users className="w-4 h-4 text-slate-400" /> Active Platform Users Directory
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 font-bold uppercase text-slate-400 bg-slate-50/50">
                      <th className="py-3 px-4 rounded-l-xl">User Profile</th>
                      <th className="py-3 px-4">Authorized Role</th>
                      <th className="py-3 px-4">Soil / Coordinates</th>
                      <th className="py-3 px-4 text-right rounded-r-xl">Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((item) => (
                      <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/40 transition">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-800">{item.name}</div>
                          <div className="text-[10px] text-slate-400 font-semibold">{item.email}</div>
                        </td>
                        <td className="py-3.5 px-4 font-bold font-sans">
                          {item.role === 'admin' ? (
                            <span className="bg-purple-100 text-purple-800 px-2.1 py-0.5 rounded text-[10px] uppercase font-mono">Super Admin</span>
                          ) : item.role === 'expert' ? (
                            <span className="bg-blue-100 text-blue-800 px-2.1 py-0.5 rounded text-[10px] uppercase">Pathologist Expert</span>
                          ) : (
                            <span className="bg-emerald-100 text-emerald-800 px-2.1 py-0.5 rounded text-[10px] uppercase">Field Farmer</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-600">{item.location || 'Not Specified'}</div>
                          {item.farmSize && <div className="text-[10px] text-slate-400">{item.farmSize} Acres, {item.soilType}</div>}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            disabled={item.role === 'admin'}
                            onClick={() => handleDeleteUser(item.id, item.name)}
                            className="text-slate-400 hover:text-rose-600 p-2 rounded-xl transition disabled:opacity-30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Platform statistics & summary warnings */}
            <div className="lg:col-span-4 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none flex items-center gap-1.5 font-mono">
                <BarChart3 className="w-4.5 h-4.5 text-slate-400" /> Platform Usage Analytics
              </h3>
              
              <div className="space-y-4">
                {stats.cropAnalytics.map((val, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{val.crop} Sowing Analysis</span>
                      <span>{val.count} Matches</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-600 rounded-full" 
                        style={{ width: `${(val.count / stats.totalPredictions) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Admin warning */}
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3 text-xs text-amber-800 leading-relaxed pt-4 border-t border-slate-100">
                <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-900 block font-bold mb-0.5">Sovereign Database checks</strong>
                  Action deletion is irreversible. Modifying user profiles instantly affects authentication capabilities across connected devices.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
