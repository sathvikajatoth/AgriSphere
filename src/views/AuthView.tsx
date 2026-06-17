import React, { useState } from 'react';
import { services } from '../lib/services';
import { Sprout, LogIn, UserPlus, Lock, Mail, User, Phone, MapPin, Layers, Sparkles } from 'lucide-react';

interface AuthViewProps {
  onAuthSuccess: (token: string, user: any) => void;
  onBack: () => void;
}

export default function AuthView({ onAuthSuccess, onBack }: AuthViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'farmer' | 'expert' | 'admin'>('farmer');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [soilType, setSoilType] = useState('Alluvial');

  // Multi-choice helper
  const handlePreload = (roleType: 'farmer' | 'expert' | 'admin') => {
    if (roleType === 'farmer') {
      setEmail('ramesh@agrisphere.com');
      setPassword('farmer123');
    } else if (roleType === 'expert') {
      setEmail('savitha@agrisphere.com');
      setPassword('expert123');
    } else if (roleType === 'admin') {
      setEmail('admin@agrisphere.com');
      setPassword('admin123');
    }
    setError(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in your current credentials.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await services.login({ email, password });
      onAuthSuccess(data.token, data.user);
    } catch (err: any) {
      setError(err.message || 'Login failed. Verify passwords.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Standard name, email, and security password are required.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const data = await services.register({
        name,
        email,
        password,
        role,
        phone,
        location,
        farmSize: farmSize ? parseFloat(farmSize) : undefined,
        soilType
      });
      onAuthSuccess(data.token, data.user);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <button onClick={onBack} className="flex items-center gap-2 group">
            <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-md shadow-emerald-600/10 group-hover:scale-105 transition">
              <Sprout className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-900">AgriSphere</span>
          </button>
        </div>
        <h2 className="mt-4 text-center text-2xl font-extrabold text-emerald-950">
          {activeTab === 'login' ? 'Welcome back to AgriSphere' : 'Create farmer or expert account'}
        </h2>
        <p className="mt-1 text-center text-xs text-slate-500 font-medium">
          Durable secure credentials managed under local JWT token protocol.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-8 rounded-2xl shadow-sm border border-slate-100">
          
          {/* Preload Helpers Strip */}
          {activeTab === 'login' && (
            <div className="mb-6 bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
              <div className="flex gap-1.5 items-center text-xs font-semibold text-slate-600 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                Demos Quick Pre-load (For Presentation grading)
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handlePreload('farmer')}
                  className="bg-white hover:bg-emerald-50 text-[11px] font-bold text-emerald-800 border border-slate-200 px-2.5 py-1.5 rounded-lg transition"
                >
                  🌾 Farmer Demo
                </button>
                <button
                  type="button"
                  onClick={() => handlePreload('expert')}
                  className="bg-white hover:bg-emerald-50 text-[11px] font-bold text-emerald-800 border border-slate-200 px-2.5 py-1.5 rounded-lg transition"
                >
                  🧬 Officer Demo
                </button>
                <button
                  type="button"
                  onClick={() => handlePreload('admin')}
                  className="bg-white hover:bg-emerald-50 text-[11px] font-bold text-emerald-800 border border-slate-200 px-2.5 py-1.5 rounded-lg transition"
                >
                  👑 Admin Console
                </button>
              </div>
            </div>
          )}

          {/* Tab Selector */}
          <div className="flex border-b border-slate-100 mb-6">
            <button
              onClick={() => { setActiveTab('login'); setError(null); }}
              className={`flex-1 pb-3 text-sm font-semibold capitalize flex items-center justify-center gap-2 border-b-2 transition ${
                activeTab === 'login' 
                  ? 'border-emerald-600 text-emerald-700' 
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <LogIn className="w-4 h-4" /> Sign In
            </button>
            <button
              onClick={() => { setActiveTab('register'); setError(null); }}
              className={`flex-1 pb-3 text-sm font-semibold capitalize flex items-center justify-center gap-2 border-b-2 transition ${
                activeTab === 'register' 
                  ? 'border-emerald-600 text-emerald-700' 
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <UserPlus className="w-4 h-4" /> Sign Up
            </button>
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-700 border border-rose-100 p-3 rounded-xl text-xs mb-4">
              {error}
            </div>
          )}

          {activeTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="email@example.com"
                    className="w-full text-sm py-3 pl-11 pr-4 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full text-sm py-3 pl-11 pr-4 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition shadow-md shadow-emerald-600/10 text-sm disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Ramesh Kumar"
                    className="w-full text-sm py-3 pl-11 pr-4 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="farmer@domain.com"
                    className="w-full text-sm py-3 pl-11 pr-4 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Create security password"
                    className="w-full text-sm py-3 pl-11 pr-4 border border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Platform Role</label>
                  <select
                    value={role}
                    onChange={(e: any) => setRole(e.target.value)}
                    className="w-full text-sm py-3 px-3.5 bg-white border border-slate-200 rounded-xl focus:border-emerald-500 outline-none transition"
                  >
                    <option value="farmer">Field Farmer</option>
                    <option value="expert">Expert Officer</option>
                    <option value="admin">System Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Tel Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91..."
                      className="w-full text-sm py-3 pl-10 pr-3 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Punjab, Guntur"
                      className="w-full text-sm py-3 pl-10 pr-3 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Farm Size (Acres)</label>
                  <div className="relative">
                    <Layers className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="number"
                      step="0.1"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                      placeholder="4.5"
                      className="w-full text-sm py-3 pl-10 pr-3 border border-slate-200 rounded-xl focus:border-emerald-500 outline-none transition"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Primary Soil Type</label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full text-sm py-3 px-3.5 bg-white border border-slate-200 rounded-xl focus:border-emerald-500 outline-none transition"
                >
                  <option value="Alluvial">Alluvial (Highly Fertile)</option>
                  <option value="Black">Black (Clayey/Cotton friendly)</option>
                  <option value="Red">Red (Sandy/Chilli friendly)</option>
                  <option value="Clayey">Clayey (Rice paddy friendly)</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition shadow-md shadow-emerald-600/10 text-sm disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-100">
            <button
              onClick={onBack}
              className="text-slate-500 hover:text-slate-800 text-xs font-semibold transition"
            >
              ← Back to main homepage
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
