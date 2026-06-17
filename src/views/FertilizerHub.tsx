import React, { useState } from 'react';
import { services } from '../lib/services';
import { FertilizerRecommendationResult } from '../types';
import { Sprout, Beaker, Check, Sparkles, SlidersHorizontal, AlertTriangle, Coins } from 'lucide-react';

export default function FertilizerHub() {
  const [loading, setLoading] = useState(false);
  const [cropName, setCropName] = useState('Rice');
  const [soilType, setSoilType] = useState('Alluvial');
  const [nitrogen, setNitrogen] = useState<number>(35);
  const [phosphorus, setPhosphorus] = useState<number>(30);
  const [potassium, setPotassium] = useState<number>(30);
  const [growthStage, setGrowthStage] = useState<'sowing' | 'vegetative' | 'flowering' | 'harvesting'>('vegetative');
  const [result, setResult] = useState<FertilizerRecommendationResult | null>(null);

  const cropsList = ['Rice', 'Wheat', 'Cotton', 'Maize', 'Tomato', 'Potato', 'Chilli'];

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { cropName, soilType, nitrogen, phosphorus, potassium, growthStage };
      const res = await services.getFertilizerRecommendation(payload);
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
          <h2 className="text-xl font-bold text-slate-800">Balanced Nutrient & Fertilizer Dose Advisor</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Calculate fertilizer quantities, schedules, and costs based on crop lifecycle stages and soil metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Input form */}
        <form onSubmit={handleRecommend} className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Beaker className="w-4.5 h-4.5 text-emerald-600" />
            Macro-Nutrient Soil Inputs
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
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Soil Type</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full text-xs py-2 px-3 border border-slate-200 bg-white rounded-xl outline-none"
              >
                <option value="Alluvial">Alluvial</option>
                <option value="Black">Black</option>
                <option value="Red">Red</option>
                <option value="Clayey">Clayey</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-555 uppercase mb-1">Active Growth Stage</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'sowing', label: 'Basal / Sowing' },
                { id: 'vegetative', label: 'Vegetative Growth' },
                { id: 'flowering', label: 'Flowering Initiation' },
                { id: 'harvesting', label: 'Post-Harvest curing' }
              ].map((st) => (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setGrowthStage(st.id as any)}
                  className={`text-[10px] font-bold p-2.5 rounded-xl border text-center transition ${
                    growthStage === st.id 
                      ? 'bg-emerald-600 font-bold text-white border-emerald-600 shadow-sm' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-200'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-1">
            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-550 uppercase mb-1">
                <span>Nitrogen Deficiency (N)</span>
                <span className="text-slate-700 font-bold font-mono">{nitrogen} kg/Acre</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={nitrogen}
                onChange={(e) => setNitrogen(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-550 uppercase mb-1">
                <span>Phosphorus levels (P)</span>
                <span className="text-slate-700 font-bold font-mono">{phosphorus} kg/Acre</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={phosphorus}
                onChange={(e) => setPhosphorus(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-550 uppercase mb-1">
                <span>Potassium levels (K)</span>
                <span className="text-slate-700 font-bold font-mono">{potassium} kg/Acre</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={potassium}
                onChange={(e) => setPotassium(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition text-xs flex justify-center items-center gap-1"
          >
            {loading ? 'Analyzing Soil deficiencies...' : 'Calculate Fertilizer Dosage'}
          </button>
        </form>

        {/* Right Dosage summary report */}
        <div className="lg:col-span-7 space-y-6">
          
          {loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-4">
              <div className="w-8 h-8 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin mx-auto" />
              <div className="text-xs text-slate-500 font-medium">Computing chemistry ratios and schedules... Please wait</div>
            </div>
          )}

          {!result && !loading && (
            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <Beaker className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="text-slate-800 font-bold mb-1">Dosage reports ready</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Provide crop classifications and current macro slide points to structure NPK quantities. Ideal to prevent excessive fertilization.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
              
              <div className="flex border-b border-slate-100 pb-4 justify-between items-start">
                <div>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Chemical Matrix Approved
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-2">{result.recommendedFertilizer}</h3>
                  <span className="text-[11px] block text-slate-400 font-semibold mt-0.5">Quantity recommendation: {result.quantityRequired}</span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Estimated cost</span>
                  <strong className="text-2xl font-black text-slate-800 font-mono flex items-center justify-end gap-1 mt-1 leading-none">
                    <Coins className="w-5 h-5 text-emerald-600" /> ₹{result.costEstimate} <span className="text-[10px] text-slate-400 font-bold">/Acre</span>
                  </strong>
                </div>
              </div>

              {/* Timing Application schedule */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">Split Application Timetable</h4>
                <div className="space-y-3">
                  {result.applicationSchedule.map((sch, idx) => (
                    <div key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-650 font-medium font-sans p-3 bg-slate-50 border border-slate-100/30 rounded-xl">
                      <span className="bg-emerald-100 text-emerald-800 font-bold w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center font-mono text-xs">
                        {idx + 1}
                      </span>
                      <span>{sch}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organic alternatives */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">Bio-Organic Soil amendment alternatives</h4>
                <div className="space-y-2">
                  {result.organicAlternatives.map((org, idx) => (
                    <div key={idx} className="flex gap-2.5 text-xs text-slate-600 font-semibold font-sans">
                      <span className="text-emerald-600 font-bold mt-0.5">🌿</span>
                      <span>{org}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warnings and safety indexes */}
              <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-4 flex gap-3 text-xs leading-relaxed text-amber-800">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-amber-900 block mb-0.5">Chemistry Dosage safety limits</strong>
                  Ensure soil contains adequate moisture indices before applying chemical nitrogen. Never apply urea on totally dry surface beds to avoid leaf scorch.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
