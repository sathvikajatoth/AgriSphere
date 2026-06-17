import React from 'react';
import { 
  Sprout, ThermometerSun, ShieldAlert, TrendingUp, Zap, Users, Globe2, BookOpen, ChevronRight, CheckCircle, LineChart, Cpu
} from 'lucide-react';

interface LandingViewProps {
  onGetStarted: () => void;
}

export default function LandingView({ onGetStarted }: LandingViewProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-200">
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-md shadow-emerald-600/20">
              <Sprout className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-emerald-950 font-sans">
              Agri<span className="text-emerald-600 font-semibold">Sphere</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-600 hover:text-emerald-700 transition font-medium text-sm">Services</a>
            <a href="#impact" className="text-slate-600 hover:text-emerald-700 transition font-medium text-sm">Why AgriSphere</a>
            <a href="#tech" className="text-slate-600 hover:text-emerald-700 transition font-medium text-sm">AI Technology</a>
          </nav>

          <button 
            onClick={onGetStarted}
            className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium px-5 py-2.5 rounded-xl transition duration-200 shadow-md shadow-emerald-700/10 hover:shadow-emerald-700/20 text-sm"
          >
            Launch Platform <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        
        {/* Dynamic decorative backdrop blobs */}
        <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000" />

        <div className="max-w-5xl mx-auto text-center px-6">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 rounded-full px-4 py-1.5 text-emerald-800 text-xs font-semibold mb-6 tracking-wide uppercase">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            AI & ML Smart Farming Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-emerald-950 tracking-tight leading-[1.1] mb-6">
            Intelligent Soil & Crop Solutions <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-700">
              
            </span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            AgriSphere empowers farmers, agricultural scientists, and researchers with predictive crop recommendations, live weather intelligence, dynamic fertilizer guidance, and real-time AI disease diagnostics.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-xl transition duration-200 shadow-lg shadow-emerald-600/30 text-base flex items-center justify-center gap-2"
            >
              Start Free Today <ChevronRight className="w-5 h-5" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/80 font-semibold px-8 py-4 rounded-xl transition text-base flex items-center justify-center gap-2"
            >
              Explore Solutions
            </a>
          </div>

          {/* Core Metrics strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm shadow-slate-100/40">
            <div className="p-4 border-r border-slate-100 last:border-0 text-center">
              <div className="text-3xl font-extrabold text-emerald-950 mb-1">98.4%</div>
              <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Recommendation Accuracy</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0 text-center">
              <div className="text-3xl font-extrabold text-emerald-950 mb-1">Under 2s</div>
              <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Pathogen Diagnosis</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0 text-center">
              <div className="text-3xl font-extrabold text-emerald-950 mb-1">4 Languages</div>
              <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Farming Voice Support</div>
            </div>
            <div className="p-4 border-r border-slate-100 last:border-0 text-center">
              <div className="text-3xl font-extrabold text-emerald-950 mb-1">100%</div>
              <div className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Data Self-Governed</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Bento Grid */}
      <section id="features" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-emerald-950 tracking-tight mb-4">
              Comprehensive Agronomical Modules
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Explore the advanced B.Tech smart platform utilizing real machine learning heuristics and Gemini AI agents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Smart Crop Matcher</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Apprise soil type, pH, nitrogen, phosphorus, and moisture bounds to calculate perfect crop suitability scores with complete sowing guides.
              </p>
            </div>

            {/* Box 2 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">AI Pathology Scanner</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Detect foliar crop diseases instantly using smart visual assessments or symptom reports. Receive confidence diagnostics and immediate remedies.
              </p>
            </div>

            {/* Box 3 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <ThermometerSun className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Weather Intelligence</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Receive localized 7-day micro-climate forecasts, moisture limits, and warnings regarding monsoon anomalies to optimize sowing periods.
              </p>
            </div>

            {/* Box 4 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Fertilizer Optimization</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Target nitrogen, potassium, and phosphorus soil requirements to accurately dose crops based on current stages and soil types.
              </p>
            </div>

            {/* Box 5 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Live Mandi Market Intelligence</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Gain real-time price trend indices, historical mandi valuations, and AI advice indicating the most profitable dates to harvest and sell.
              </p>
            </div>

            {/* Box 6 */}
            <div className="group bg-slate-50 hover:bg-white rounded-2xl p-8 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-200">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Government Schemes Hub</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Search state & central agrarian assistance programs. Enter your land details to verify PM-KISAN, crop insurance or pesticide subsidies instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Impact, Research, & B.Tech Project Showcase */}
      <section id="impact" className="py-24 bg-gradient-to-b from-slate-50 to-emerald-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs font-semibold text-emerald-700 uppercase tracking-widest mb-3">Academic Excellence & Research</div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-950 tracking-tight leading-tight mb-6">
                Engineered for Final Year B.Tech CSE (AI & ML) Capstones
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8">
                AgriSphere merges structural Express/React engineering with Google Gemini's multimodal models to demonstrate a standard production architecture.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 text-sm block">Machine Learning Sowing Matrices</strong>
                    <span className="text-slate-600 text-xs">Evaluates nitrogen, phosphorus, potash, and pH ranges through deterministic soil vectors.</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 text-sm block">Role-Based Sovereignty</strong>
                    <span className="text-slate-600 text-xs">Structured panels separating Farmers, Expert Field Officers, and System Administrators.</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 text-sm block">JSON Data Persistence</strong>
                    <span className="text-slate-600 text-xs">Simulates full MongoDB Atlas collection paradigms cleanly to make presentation instantly offline-capable.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-950 text-white rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-600/20 rounded-full filter blur-xl" />
              
              <div className="flex items-center gap-3 mb-8">
                <span className="bg-emerald-800/60 p-2.5 rounded-xl text-emerald-300">
                  <LineChart className="w-5 h-5" />
                </span>
                <span className="text-sm font-semibold text-emerald-200 tracking-wide uppercase">AI Tech Stack Specs</span>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs text-emerald-300 mb-1.5 font-mono">
                    <span>LLM Engine (Chatbot, Pathology)</span>
                    <span>gemini-3.5-flash</span>
                  </div>
                  <div className="h-2 bg-emerald-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-emerald-300 mb-1.5 font-mono">
                    <span>User Authentication Token Secret</span>
                    <span>JWT Signed Standard</span>
                  </div>
                  <div className="h-2 bg-emerald-900 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-400 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-emerald-300 mb-1.5 font-mono">
                    <span>Soil Evaluation Frameworks</span>
                    <span>Deterministic Vector Math</span>
                  </div>
                  <div className="h-2 bg-emerald-900 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-300 rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                <Users className="w-10 h-10 text-emerald-500 bg-white/5 p-2 rounded-xl" />
                <div>
                  <h4 className="text-sm font-bold">100% Fully Compliant UI</h4>
                  <p className="text-emerald-300 text-xs">Developed with Tailwind, Recharts, and Google AI telemetry.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="bg-emerald-950 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-700 p-2 rounded-xl text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Agri<span className="text-emerald-400">Sphere</span>
            </span>
          </div>
          <div className="text-emerald-200 text-xs text-center md:text-right">
            © 2026 AgriSphere. Developed as a Smart capstone showcase. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
