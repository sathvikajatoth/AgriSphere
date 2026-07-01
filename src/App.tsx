import React, { useState, useEffect } from 'react';
import { services } from './lib/services';
import { User } from './types';
import LandingView from './views/LandingView';
import AuthView from './views/AuthView';
import DashboardHome from './views/DashboardHome';
import CropAdvisor from './views/CropAdvisor';
import DiseaseDetection from './views/DiseaseDetection';
import FertilizerHub from './views/FertilizerHub';
import SchemesPortal from './views/SchemesPortal';
import MarketIntelligence from './views/MarketIntelligence';
import YieldModule from './views/YieldModule';
import AnalyticsDashboard from './views/AnalyticsDashboard';
import AgricultureChatbot from './views/AgricultureChatbot';
import AdminPanel from './views/AdminPanel';

import { 
  Sprout, LogOut, User as UserIcon, LayoutDashboard, Layers, ShieldAlert, Beaker, 
  BookOpen, ShoppingBag, LineChart, MessageSquare, Database, Cpu, Menu, X, Globe2, Sparkles, AlertCircle
} from 'lucide-react';

export default function App() {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('agrisphere_token') || sessionStorage.getItem('agrisphere_token')
  );
  const [user, setUser] = useState<User | null>(null);
  const [viewState, setViewState] = useState<'landing' | 'auth' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  // Profile editing fields
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editFarmSize, setEditFarmSize] = useState('');
  const [editSoilType, setEditSoilType] = useState('Alluvial');

  const syncProfile = async () => {
    if (!token) return;
    try {
      const data = await services.getProfile();
      setUser(data);
      setViewState('app');
      
      // Seed edit fields
      setEditName(data.name);
      setEditPhone(data.phone || '');
      setEditLocation(data.location || '');
      setEditFarmSize(data.farmSize?.toString() || '');
      setEditSoilType(data.soilType || 'Alluvial');
    } catch (err) {
      console.error(err);
      handleLogout();
    }
  };

  useEffect(() => {
    if (token) {
      syncProfile();
    }
  }, [token]);

  const handleAuthSuccess = (newToken: string, newUser: any, rememberMe = true) => {
    if (rememberMe) {
      localStorage.setItem('agrisphere_token', newToken);
    } else {
      sessionStorage.setItem('agrisphere_token', newToken);
    }
    setToken(newToken);
    setUser(newUser);
    setViewState('app');
  };

  const handleLogout = () => {
    localStorage.removeItem('agrisphere_token');
    sessionStorage.removeItem('agrisphere_token');
    setToken(null);
    setUser(null);
    setViewState('landing');
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await services.updateProfile({
        name: editName,
        phone: editPhone,
        location: editLocation,
        farmSize: editFarmSize ? parseFloat(editFarmSize) : undefined,
        soilType: editSoilType
      });
      setUser(updated);
      setProfileModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Navigations mapping
  const navigationItems = [
    { id: 'home', label: 'Farmer Dashboard', icon: LayoutDashboard, roles: ['farmer', 'expert', 'admin'] },
    { id: 'crop', label: 'Crop Matcher', icon: Layers, roles: ['farmer', 'expert', 'admin'] },
    { id: 'disease', label: 'AI Disease Lab', icon: ShieldAlert, roles: ['farmer', 'expert', 'admin'] },
    { id: 'fertilizer', label: 'Nutrient Dosage', icon: Beaker, roles: ['farmer', 'expert', 'admin'] },
    { id: 'yield', label: 'Yield Estimator', icon: Cpu, roles: ['farmer', 'expert', 'admin'] },
    { id: 'market', label: 'Live Mandi prices', icon: ShoppingBag, roles: ['farmer', 'expert', 'admin'] },
    { id: 'schemes', label: 'Welfare Schemes', icon: BookOpen, roles: ['farmer', 'expert', 'admin'] },
    { id: 'charts', label: 'Visual Analytics', icon: LineChart, roles: ['farmer', 'expert', 'admin'] },
    { id: 'chat', label: 'Gemini Farm Agent', icon: MessageSquare, roles: ['farmer', 'expert', 'admin'] },
    { id: 'admin', label: 'Sovereign Console', icon: Database, roles: ['admin'] }
  ];

  const visibleNavs = navigationItems.filter(item => {
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  const renderActiveTab = () => {
    if (!user) return null;
    switch (activeTab) {
      case 'home':
        return <DashboardHome user={user} onNavigateToTab={(tabId) => setActiveTab(tabId)} />;
      case 'crop':
        return <CropAdvisor user={user} />;
      case 'disease':
        return <DiseaseDetection />;
      case 'fertilizer':
        return <FertilizerHub />;
      case 'yield':
        return <YieldModule />;
      case 'market':
        return <MarketIntelligence />;
      case 'schemes':
        return <SchemesPortal />;
      case 'charts':
        return <AnalyticsDashboard />;
      case 'chat':
        return <AgricultureChatbot />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <DashboardHome user={user} onNavigateToTab={(tabId) => setActiveTab(tabId)} />;
    }
  };

  if (viewState === 'landing') {
    return <LandingView onGetStarted={() => setViewState('auth')} />;
  }

  if (viewState === 'auth') {
    return (
      <AuthView 
        onAuthSuccess={handleAuthSuccess} 
        onBack={() => setViewState('landing')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      
      {/* 1. Desktop Left Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-white border-r border-slate-800 flex-shrink-0 relative">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-xl text-white">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">
              Agri<span className="text-emerald-400">Sphere</span>
            </span>
            <span className="text-[9px] block text-slate-400 uppercase font-bold tracking-widest tracking-wide mt-0.5">Sowing Guard</span>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          {visibleNavs.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold transition duration-150 ${
                  isSelected 
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-700/10' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer Profile drawer */}
        {user && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/40">
            <div className="flex gap-3 items-center justify-between">
              <button 
                onClick={() => setProfileModalOpen(true)}
                className="flex gap-2.5 items-center text-left hover:opacity-85 transition"
              >
                <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-sm">
                  {user.name[0].toUpperCase()}
                </div>
                <div>
                  <strong className="text-xs text-slate-200 block truncate max-w-[110px]">{user.name}</strong>
                  <span className="text-[10px] text-slate-500 font-bold uppercase truncate max-w-[110px] block">{user.role}</span>
                </div>
              </button>
              
              <button
                onClick={handleLogout}
                className="text-slate-500 hover:text-rose-500 p-2 rounded-xl transition"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* 2. Main content block and Mobile head */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Mobile Header line */}
        <header className="lg:hidden sticky top-0 z-40 bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shadow-md">
          <div className="flex items-center gap-2.5">
            <Sprout className="w-5 h-5 text-emerald-400" />
            <span className="text-lg font-bold">AgriSphere</span>
          </div>

          <div className="flex gap-2 items-center">
            {user && (
              <button
                onClick={() => setProfileModalOpen(true)}
                className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-xs text-white font-bold"
              >
                {user.name[0].toUpperCase()}
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 hover:bg-white/5 rounded-lg transition"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-16 bg-slate-900 text-white z-50 border-b border-slate-800 shadow-2xl py-6 px-4 space-y-1.5 transition">
            {visibleNavs.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                    isSelected 
                      ? 'bg-emerald-600 text-white' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-rose-455 hover:bg-rose-950/20 text-rose-400 mt-4 pt-4 border-t border-slate-805"
            >
              <LogOut className="w-4.5 h-4.5" />
              Sign Out Session
            </button>
          </div>
        )}

        {/* Safe Sandbox warning line if GEMINI is not defined */}
        {process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY' && (
          <div className="bg-amber-500 text-slate-900 py-1.5 px-6 flex items-center justify-center gap-1.5 text-xs font-bold">
            <AlertCircle className="w-4 h-4 text-emerald-900" />
            <span>AI Studio warning: Gemini API key running in Simulated Mode. Setup a real key in panel secrets to activate natural language models.</span>
          </div>
        )}

        {/* Content body with responsive negative padding */}
        <main className="flex-1 overflow-y-auto px-6 py-8 md:px-8 max-w-7xl w-full mx-auto">
          {renderActiveTab()}
        </main>
      </div>

      {/* 3. Global User profile modal details */}
      {profileModalOpen && user && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex border-b border-slate-100 pb-4 justify-between items-center">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Configure Profile Metadata</h3>
                <p className="text-[10px] text-slate-400 font-semibold uppercase font-mono">Dynamic session variables</p>
              </div>
              <button 
                onClick={() => setProfileModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-405 uppercase mb-1">Grower Identity</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-405 uppercase mb-1">Acreage size</label>
                  <input
                    type="number"
                    step="0.1"
                    value={editFarmSize}
                    onChange={(e) => setEditFarmSize(e.target.value)}
                    className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-405 uppercase mb-1">Telephone contact</label>
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-405 uppercase mb-1">General district / Coordinates</label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-405 uppercase mb-1">Cropping Soil category</label>
                <select
                  value={editSoilType}
                  onChange={(e) => setEditSoilType(e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-white border border-slate-200 rounded-xl outline-none"
                >
                  <option value="Alluvial">Alluvial</option>
                  <option value="Black">Black</option>
                  <option value="Red">Red</option>
                  <option value="Clayey">Clayey</option>
                  <option value="Loamy">Loamy</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl transition text-xs"
              >
                Save Dynamic Parameters
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
