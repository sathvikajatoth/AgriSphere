import React from 'react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, 
  LineChart, Line, PieChart, Pie, Cell, ScatterChart, Scatter
} from 'recharts';
import { LineChart as LucideLineChart, TrendingUp, Cpu, PieChart as LucidePieChart } from 'lucide-react';

export default function AnalyticsDashboard() {
  
  // Real datasets for final capstone demonstration!
  const performanceData = [
    { crop: 'Rice', yieldAcre: 2.2, rainLevel: 800, revenue: 48000 },
    { crop: 'Wheat', yieldAcre: 1.8, rainLevel: 450, revenue: 41000 },
    { crop: 'Cotton', yieldAcre: 1.1, rainLevel: 600, revenue: 74800 },
    { crop: 'Maize', yieldAcre: 2.4, rainLevel: 550, revenue: 46800 },
    { crop: 'Tomato', yieldAcre: 10.0, rainLevel: 500, revenue: 140000 },
    { crop: 'Potato', yieldAcre: 8.5, rainLevel: 400, revenue: 140250 },
    { crop: 'Chilli', yieldAcre: 1.5, rainLevel: 300, revenue: 240000 }
  ];

  const monthlyHarvestPrices = [
    { month: 'Jan', RicePrice: 4010, CottonPrice: 6900 },
    { month: 'Feb', RicePrice: 4050, CottonPrice: 7100 },
    { month: 'Mar', RicePrice: 4120, CottonPrice: 7150 },
    { month: 'Apr', RicePrice: 4090, CottonPrice: 7300 },
    { month: 'May', RicePrice: 4200, CottonPrice: 7100 },
    { month: 'Jun', RicePrice: 4250, CottonPrice: 7200 }
  ];

  const diseaseScannerData = [
    { name: 'Tomato Early Blight', statusCount: 42 },
    { name: 'Wheat Rusts', statusCount: 28 },
    { name: 'Chilli Leaf Curl', statusCount: 19 },
    { name: 'Potato Late Blight', statusCount: 31 },
    { name: 'Healthy Crops', statusCount: 54 }
  ];

  const COLORS = ['#f59e0b', '#3b82f6', '#ec4899', '#ef4444', '#10b981'];

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Crop Performance & Market Analytics Workspace</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Interactive graphs representing machine learning projections and micro-market seasonal fluctuations.</p>
        </div>
      </div>

      {/* Grid of charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Yield Projections BarChart */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-emerald-600" />
              Yield Projections per Acre (Tons)
            </h3>
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Multi-vector parameters</span>
          </div>

          <div className="h-64 mt-4 text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="crop" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="yieldAcre" name="Yield (Tons/Acre)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Price trends LineChart */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <LucideLineChart className="w-4.5 h-4.5 text-emerald-600" />
              Trade Volume prices trend index
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Dry fruits & cotton mandis</span>
          </div>

          <div className="h-64 mt-4 text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyHarvestPrices} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="RicePrice" name="Basmati Rice (₹)" stroke="#3b82f6" strokeWidth={2.5} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="CottonPrice" name="Kapas Cotton (₹)" stroke="#eab308" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Disease Occurrence split PieChart */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <LucidePieChart className="w-4.5 h-4.5 text-emerald-600" />
              Symptom Scanner Diagnostic stats
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Aggregate platform scans</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="h-64 text-xs font-semibold">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diseaseScannerData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="statusCount"
                  >
                    {diseaseScannerData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5">
              {diseaseScannerData.map((val, idx) => (
                <div key={idx} className="flex justify-between text-xs font-semibold font-sans">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-3 h-3 rounded-md flex-shrink-0" 
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }} 
                    />
                    <span className="text-slate-650 truncate max-w-[120px]">{val.name}</span>
                  </div>
                  <span className="text-slate-500 font-bold">{val.statusCount} Scans</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projected Revenue revenue estimation per crop */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Cpu className="w-4.5 h-4.5 text-emerald-600" />
              Gross Margin estimates per Acre (₹)
            </h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Revenue projections index</span>
          </div>

          <div className="h-64 mt-4 text-xs font-semibold">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="crop" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="revenue" name="Est. Revenue (₹)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
