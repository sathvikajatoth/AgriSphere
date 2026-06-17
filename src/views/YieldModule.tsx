import React, { useState } from 'react';
import { services } from '../lib/services';
import { YieldPredictionResult, YieldInput } from '../types';
import { Sprout, BarChart3, HelpCircle, Check, AlertTriangle, Sparkles, Coins, TrendingUp } from 'lucide-react';

export default function YieldModule() {
  const [loading, setLoading] = useState(false);
  const [cropName, setCropName] = useState('Rice');
  const [areaAcres, setAreaAcres] = useState<number>(3.5);
  const [nitrogen, setNitrogen] = useState<number>(45);
  const [phosphorus, setPhosphorus] = useState<number>(35);
  const [potassium, setPotassium] = useState<number>(35);
  const [averageRainfall, setAverageRainfall] = useState<number>(650);
  const [result, setResult] = useState<YieldPredictionResult | null>(null);

  const cropsList = ['Rice', 'Wheat', 'Cotton', 'Maize', 'Tomato', 'Potato', 'Chilli'];

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: YieldInput = {
        cropName,
        areaAcres,
        nitrogen,
        phosphorus,
        potassium,
        averageRainfall
      };
      const res = await services.predictYield(payload);
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Harvest Yield Prediction Module</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Forecast seasonal agricultural product tonnage, gross revenues, and agricultural risks using regression rules.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs form */}
        <form onSubmit={handlePredict} className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <BarChart3 className="w-4.5 h-4.5 text-emerald-600" />
            Field Yield Constraints
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Target Crop</label>
              <select
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                className="w-full text-xs py-2 px-3 border border-slate-200 bg-white rounded-xl outline-none"
              >
                {cropsList.map((val) => (
                  <option key={val} value={val}>{val}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Total Acreage</label>
              <input
                type="number"
                step="0.1"
                value={areaAcres}
                onChange={(e) => setAreaAcres(parseFloat(e.target.value) || 0)}
                required
                className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-4 rounded-xl">
            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase text-center mb-1">Nitrogen (N)</label>
              <input
                type="number"
                value={nitrogen}
                onChange={(e) => setNitrogen(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center py-1.5 border border-slate-200 bg-white rounded outline-none"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase text-center mb-1">Phosphorus (P)</label>
              <input
                type="number"
                value={phosphorus}
                onChange={(e) => setPhosphorus(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center py-1.5 border border-slate-200 bg-white rounded outline-none"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold text-slate-500 uppercase text-center mb-1">Potassium (K)</label>
              <input
                type="number"
                value={potassium}
                onChange={(e) => setPotassium(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center py-1.5 border border-slate-200 bg-white rounded outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Mean Rainfall projection (mm)</label>
            <input
              type="number"
              value={averageRainfall}
              onChange={(e) => setAverageRainfall(parseInt(e.target.value) || 0)}
              required
              className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition text-xs flex justify-center items-center gap-1"
          >
            {loading ? 'Analyzing historical harvests...' : 'Predict Farm Harvest Volume'}
          </button>
        </form>

        {/* Right expected yield summary */}
        <div className="lg:col-span-7 space-y-6">
          
          {loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-4">
              <div className="w-8 h-8 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin mx-auto" />
              <div className="text-xs text-slate-500 font-medium">Modeling crop productivity vectors based on NPK weightages...</div>
            </div>
          )}

          {!result && !loading && (
            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <Sprout className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="text-slate-800 font-bold mb-1">Yield reports ready</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Input land acreage parameters and nutrient baselines. Ideal to formulate macro profit margins prior to sowing schedules.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6">
              
              {/* Gross stats widgets */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center">
                  <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Expected Production</span>
                  <strong className="text-2xl font-black text-slate-800 font-mono block mt-2">{result.expectedProduction} <span className="text-xs text-slate-400">Tons</span></strong>
                </div>
                
                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center">
                  <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Yield Per Acre</span>
                  <strong className="text-2xl font-black text-slate-800 font-mono block mt-2">{result.yieldPerAcre} <span className="text-xs text-slate-400">Tons/Ac</span></strong>
                </div>

                <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-center">
                  <span className="text-[10px] text-slate-450 block font-bold leading-none uppercase">Est. Revenue</span>
                  <strong className="text-2xl font-black text-emerald-600 font-mono block mt-2">₹{result.revenueEstimation.toLocaleString()}</strong>
                </div>
              </div>

              {/* Risk evaluation panel */}
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex border-b border-slate-100 pb-3 justify-between items-center">
                  <h4 className="text-slate-800 font-bold text-xs flex items-center gap-1.5 uppercase leading-none">
                    Risk Assessment Index
                  </h4>
                  <span className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded ${
                    result.riskAssessment.riskLevel === 'Low'
                      ? 'bg-emerald-100 text-emerald-800'
                      : result.riskAssessment.riskLevel === 'Medium'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}>
                    {result.riskAssessment.riskLevel} Risk
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2.5 block">Contributing Stress factors</span>
                    <div className="space-y-2">
                      {result.riskAssessment.riskFactors.map((factor, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-slate-650 font-medium leading-relaxed">
                          <AlertTriangle className="w-4.5 h-4.5 text-slate-400 flex-shrink-0" />
                          <span>{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-[10px] font-shadow font-bold text-slate-400 uppercase tracking-widest leading-none mb-2.5 block">Mitigation Advice</span>
                    <div className="space-y-2">
                      {result.riskAssessment.mitigationStrategies.map((str, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-slate-650 font-medium leading-relaxed font-sans">
                          <Check className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                          <span>{str}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Farmer yield intelligence strip */}
              <div className="bg-slate-900 text-white rounded-2xl p-4 flex gap-4 items-center">
                <Sparkles className="w-8 h-8 text-emerald-400 p-2 bg-white/5 rounded-xl flex-shrink-0" />
                <div>
                  <h5 className="text-[11px] font-bold tracking-wider uppercase text-emerald-300">Agricultural Revenue Optimizations</h5>
                  <p className="text-slate-300 text-[11px] leading-relaxed font-medium mt-0.5">
                    Forecasts are based on current commodity indexes. Actual harvest weights fluctuates depending on water logging parameters and early insect infestations. Maintain strict disease monitoring routines via our pathological disease module.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
