import React, { useState, useEffect } from 'react';
import { services } from '../lib/services';
import { WeatherInfo } from '../types';
import { 
  CloudSun, Thermometer, Droplets, Wind, AlertTriangle, Sparkles, 
  Sprout, Calendar, RefreshCw, CheckCircle, ChevronRight, MessageSquare 
} from 'lucide-react';

interface DashboardHomeProps {
  user: any;
  onNavigateToTab: (tabId: string) => void;
}

export default function DashboardHome({ user, onNavigateToTab }: DashboardHomeProps) {
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherLocation, setWeatherLocation] = useState(user.location || 'Guntur, Andhra Pradesh');

  const fetchWeatherData = async (loc: string) => {
    setLoadingWeather(true);
    try {
      const data = await services.getWeather(loc);
      setWeather(data);
    } catch (err) {
      console.error('Failed to load weather', err);
    } finally {
      setLoadingWeather(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(weatherLocation);
  }, []);

  const weatherIcons: Record<string, string> = {
    'Sunny': '☀️',
    'Clear Sky': '🌤️',
    'Partly Cloudy': '⛅',
    'Cloudy': '☁️',
    'Light Showers': '🌦️',
    'Rainy': '🌧️',
    'Heavy Rain': '⛈️'
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* 1. Greeting row */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg shadow-emerald-950/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
          <Sprout className="w-48 h-48" />
        </div>
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 bg-emerald-700/60 text-emerald-100 rounded-full px-3.5 py-1 text-xs font-semibold mb-4 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Active Agrisecurity System
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Howdy, {user.name}! 🌾
          </h2>
          <p className="text-emerald-100/85 text-xs md:text-sm mt-2 max-w-xl leading-relaxed">
            Welcome to your intelligent agricultural master control. Your registered parcel parameters indicate an active {user.farmSize || '5.4'}-Acre holding styled over {user.soilType || 'Alluvial'} soil.
          </p>
        </div>
      </div>

      {/* 2. Weather & Alerts split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Weather Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-emerald-600" />
                Weather Intelligence
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={weatherLocation}
                  onChange={(e) => setWeatherLocation(e.target.value)}
                  placeholder="Change region"
                  className="text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg focus:border-emerald-500 outline-none w-36"
                />
                <button
                  onClick={() => fetchWeatherData(weatherLocation)}
                  disabled={loadingWeather}
                  className="bg-slate-100 hover:bg-slate-200 hover:text-emerald-700 p-2 rounded-lg text-slate-500 transition disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingWeather ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {weather && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-2">
                {/* Temp / condition */}
                <div className="flex items-center gap-4 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
                  <span className="text-4xl">{weatherIcons[weather.condition] || '☀️'}</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-500">Current Temperature</div>
                    <div className="text-2xl font-black text-slate-800 font-mono leading-none mt-1">{weather.temp}°C</div>
                    <div className="text-xs font-semibold text-emerald-800 mt-0.5">{weather.condition}</div>
                  </div>
                </div>

                {/* Humidity / wind */}
                <div className="flex items-center gap-4 bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50">
                  <Droplets className="w-10 h-10 text-blue-500 p-2 bg-white rounded-xl" />
                  <div>
                    <div className="text-sm font-semibold text-slate-500 font-sans">Soil Humidity</div>
                    <div className="text-2xl font-black text-slate-800 font-mono mt-1 leading-none">{weather.humidity}%</div>
                    <div className="text-xs text-blue-800 font-semibold mt-0.5">Rain Prob: {weather.rainPrediction}%</div>
                  </div>
                </div>

                {/* Wind metrics */}
                <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <Wind className="w-10 h-10 text-slate-500 p-2 bg-white rounded-xl" />
                  <div>
                    <div className="text-sm font-semibold text-slate-500">Wind Direction</div>
                    <div className="text-2xl font-black text-slate-800 font-mono mt-1 leading-none">{weather.windSpeed} km/h</div>
                    <div className="text-xs text-slate-500 font-semibold mt-0.5">Optimal Spraying index</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 7-Day Forecast mini slide */}
          {weather && (
            <div className="border-t border-slate-100 pt-4 mt-6">
              <div className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mb-3 text-left">Micro climate 7-Day trend</div>
              <div className="flex justify-between gap-1 overflow-x-auto pb-1">
                {weather.forecast.map((val, idx) => (
                  <div key={idx} className="flex-1 min-w-[50px] text-center p-2 rounded-xl bg-slate-100/40 text-xs">
                    <span className="block text-[11px] font-bold text-slate-400 mb-1">{val.day}</span>
                    <span className="text-lg block mb-1">{weatherIcons[val.condition] || '☀️'}</span>
                    <span className="block font-bold text-slate-800 font-mono">{val.tempDay}°</span>
                    <span className="block text-[10px] text-blue-600 font-bold">{val.rainProb}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Alerts Card */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Sowing Protection Alerts
            </h3>
            <div className="space-y-4">
              {weather && weather.alerts.map((al, idx) => (
                <div key={idx} className="flex gap-3 bg-amber-50/70 border border-amber-200/50 p-3.5 rounded-xl text-xs">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-900 block font-bold mb-0.5 font-sans">Active Field Alert</strong>
                    <span className="text-amber-800/90 leading-relaxed font-medium">{al}</span>
                  </div>
                </div>
              ))}
              <div className="flex gap-3 bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl text-xs">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-emerald-990 block font-semibold mb-0.5">Crop Safeguard Alert</strong>
                  <span className="text-emerald-800/90 font-medium">Nitrogen baseline reports verified. All systems standard.</span>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onNavigateToTab('crop')}
            className="w-full mt-6 flex items-center justify-between text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 p-3 rounded-xl transition"
          >
            Run Suitability Vector Math <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. AI Recommendations & Services quick rails */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        
        {/* Gemini Quick Tip widget */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between card-header mb-4">
              <span className="inline-flex gap-1 items-center bg-white/10 text-white rounded-full px-3 py-1 text-[11px] font-bold">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                AgriSphere AI Assistant
              </span>
              <span className="text-[10px] text-slate-400 font-mono">gemini-3.5-flash</span>
            </div>
            <h4 className="text-base font-bold mb-2">Nitrogen Fertilization Timing</h4>
            <p className="text-slate-300 text-xs leading-relaxed font-sans font-medium">
              "Farmers are advised that nitrogen fertilizer represents 30% of total paddy production yield margins. Splitting the dose into 3 slots (Basal, Tillering, and Panicle Initiation) reduces surface runoffs under current humid forecasts."
            </p>
          </div>
          <button
            onClick={() => onNavigateToTab('chat')}
            className="p-3 bg-white hover:bg-slate-50 text-slate-900 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition mt-6"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Start Farm Chatbot (English/Hindi/Telugu)
          </button>
        </div>

        {/* Quick Activities / Features Grid */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" />
            Quick Diagnostic Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onNavigateToTab('disease')}
              className="p-4 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/25 rounded-2xl text-left transition"
            >
              <span className="text-2xl">⚡</span>
              <strong className="text-xs text-slate-800 block mt-2 font-bold font-sans">Disease Lab</strong>
              <span className="text-[10px] text-slate-500">Scan leaves instantly</span>
            </button>
            <button 
              onClick={() => onNavigateToTab('fertilizer')}
              className="p-4 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/25 rounded-2xl text-left transition"
            >
              <span className="text-2xl">🧪</span>
              <strong className="text-xs text-slate-800 block mt-2 font-bold font-sans">Nutrient Dosages</strong>
              <span className="text-[10px] text-slate-500">NPK balance calculation</span>
            </button>
            <button 
              onClick={() => onNavigateToTab('market')}
              className="p-4 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/25 rounded-2xl text-left transition"
            >
              <span className="text-2xl">📈</span>
              <strong className="text-xs text-slate-800 block mt-2 font-bold">Mandi Live Price</strong>
              <span className="text-[10px] text-slate-500">Trend comparisons</span>
            </button>
            <button 
              onClick={() => onNavigateToTab('yield')}
              className="p-4 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/25 rounded-2xl text-left transition"
            >
              <span className="text-2xl">🌾</span>
              <strong className="text-xs text-slate-800 block mt-2 font-bold">Yield Estimator</strong>
              <span className="text-[10px] text-slate-500">Total acreage production</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
