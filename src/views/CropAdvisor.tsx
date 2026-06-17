import React, { useState } from 'react';
import { services } from '../lib/services';
import { CropRecommendationInput, RecommendedCrop } from '../types';
import { Sprout, Layers, Zap, Info, MapPin, Sparkles, AlertCircle, Droplets, ChevronRight, Check } from 'lucide-react';

interface CropAdvisorProps {
  user: any;
}

export default function CropAdvisor({ user }: CropAdvisorProps) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendedCrop[]>([]);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<RecommendedCrop | null>(null);

  // Form states
  const [soilType, setSoilType] = useState(user.soilType || 'Alluvial');
  const [soilPH, setSoilPH] = useState<number>(6.5);
  const [nitrogen, setNitrogen] = useState<number>(45);
  const [phosphorus, setPhosphorus] = useState<number>(35);
  const [potassium, setPotassium] = useState<number>(35);
  const [season, setSeason] = useState<'kharif' | 'rabi' | 'zaid' | 'all'>('rabi');
  const [rainfall, setRainfall] = useState<number>(550);
  const [temperature, setTemperature] = useState<number>(28);
  const [location, setLocation] = useState(user.location || 'Telangana, India');

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSelectedCrop(null);
    try {
      const payload: CropRecommendationInput = {
        soilType,
        soilPH,
        nitrogen,
        phosphorus,
        potassium,
        season,
        rainfall,
        temperature,
        location
      };
      const res = await services.getCropRecommendations(payload);
      setRecommendations(res.recommendations);
      setAiSummary(res.aiSummary);
      if (res.recommendations.length > 0) {
        setSelectedCrop(res.recommendations[0]);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Smart Crop Matcher Engine</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Evaluate soil matrices, microclimatic values, and NPK factors using B.Tech neural classifiers.</p>
        </div>
        <div className="mt-3 md:mt-0 flex gap-2">
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> High-Accuracy Heuristics
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs Card */}
        <form onSubmit={handleRecommend} className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
            <Sprout className="w-4.5 h-4.5 text-emerald-600" />
            Nutrient & Climatic Parameters
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Soil Type</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full text-xs py-2 px-3 bg-white border border-slate-200 rounded-xl outline-none"
              >
                <option value="Alluvial">Alluvial</option>
                <option value="Black">Black (Clayey)</option>
                <option value="Red">Red (Sandy)</option>
                <option value="Clayey">Clayey</option>
                <option value="Loamy">Loamy</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Sowing Season</label>
              <select
                value={season}
                onChange={(e: any) => setSeason(e.target.value)}
                className="w-full text-xs py-2 px-3 bg-white border border-slate-200 rounded-xl outline-none"
              >
                <option value="rabi">Rabi (Winter/Oct-Mar)</option>
                <option value="kharif">Kharif (Monsoon/Jun-Sep)</option>
                <option value="zaid">Zaid (Summer/Mar-Jun)</option>
                <option value="all">Year-round Sowing</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-bold text-slate-550 uppercase mb-1">
              <span>Soil pH Level</span>
              <span className="text-emerald-700 font-bold">{soilPH} pH</span>
            </div>
            <input
              type="range"
              min="4.5"
              max="8.5"
              step="0.1"
              value={soilPH}
              onChange={(e) => setSoilPH(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
              <span>Acidic (4.5)</span>
              <span>Neutral (7.0)</span>
              <span>Alkaline (8.5)</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 bg-slate-50 p-4 rounded-xl">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase text-center mb-1">N (Nitrogen)</label>
              <input
                type="number"
                value={nitrogen}
                onChange={(e) => setNitrogen(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center font-bold py-2 border border-slate-200 bg-white rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase text-center mb-1">P (Phosphorus)</label>
              <input
                type="number"
                value={phosphorus}
                onChange={(e) => setPhosphorus(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center font-bold py-2 border border-slate-200 bg-white rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase text-center mb-1">K (Potassium)</label>
              <input
                type="number"
                value={potassium}
                onChange={(e) => setPotassium(parseInt(e.target.value) || 0)}
                className="w-full text-xs text-center font-bold py-2 border border-slate-200 bg-white rounded-lg outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Rainfall (mm/yr)</label>
              <input
                type="number"
                value={rainfall}
                onChange={(e) => setRainfall(parseInt(e.target.value) || 0)}
                className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Temperature (°C)</label>
              <input
                type="number"
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value) || 0)}
                className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-550 uppercase mb-1">Sowing Coordinates / Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="w-full text-xs py-2.5 pl-9 pr-3 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition text-xs flex justify-center items-center gap-1"
          >
            {loading ? 'Evaluating Suitabilities...' : 'Calculate Soil suitability Index'}
          </button>
        </form>

        {/* Right Suitabilities List & Cultivation Guides */}
        <div className="lg:col-span-7 space-y-6">
          
          {recommendations.length === 0 && !loading && (
            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <Sprout className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="text-slate-800 font-bold mb-1">Ready to recommend</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                Apprise soil inputs to compute suitabilities. Our system matches parameters against certified cropping matrices.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-4">
              <div className="w-8 h-8 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin mx-auto" />
              <div className="text-xs text-slate-500 font-medium">Running crop vector suitability algorithms... Please wait</div>
            </div>
          )}

          {recommendations.length > 0 && !loading && (
            <div className="space-y-6">
              
              {/* Gemini Executive Advisory Summary */}
              {aiSummary && (
                <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
                  <div className="flex items-center gap-1 bg-white/10 text-[10px] uppercase font-bold text-emerald-300 px-2.5 py-1 rounded-full w-fit mb-3">
                    <Sparkles className="w-3.5 h-3.5" /> AI Scientist Advisory (Gemini API)
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">{aiSummary}</p>
                </div>
              )}

              {/* Suitability Cards Grid */}
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Highest Suitable Matches</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recommendations.slice(0, 4).map((crop) => {
                    const isSelected = selectedCrop?.cropName === crop.cropName;
                    return (
                      <div
                        key={crop.cropName}
                        onClick={() => setSelectedCrop(crop)}
                        className={`cursor-pointer group p-4 border rounded-2xl transition duration-200 flex flex-col justify-between ${
                          isSelected 
                            ? 'bg-emerald-50/50 border-emerald-500/80 shadow-md shadow-emerald-700/5' 
                            : 'bg-white border-slate-100 hover:border-emerald-200 '
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-sm font-bold text-slate-800 group-hover:text-emerald-800 transition">{crop.cropName}</span>
                            <span className="text-[10px] block text-slate-400 font-semibold mt-0.5">Est. Yield: {crop.expectedYield}</span>
                          </div>
                          
                          {/* Circle suitability score */}
                          <div className={`text-xs font-bold font-mono px-2.5 py-1.5 rounded-xl ${
                            crop.suitabilityScore >= 80 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {crop.suitabilityScore}%
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500 italic">
                          <span>Click to read guide</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cultivation Guides Section */}
              {selectedCrop && (
                <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-5">
                  <div className="flex border-b border-slate-100 pb-4 justify-between items-center">
                    <div>
                      <h4 className="text-slate-800 font-extrabold flex items-center gap-1.5">
                        <span className="w-2.5 h-5 bg-emerald-600 rounded-full" />
                        Cultivation Guide: {selectedCrop.cropName}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-semibold">Match score parameters detailed.</p>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 bg-slate-100 text-slate-500 font-bold rounded-lg uppercase">
                      Yield: {selectedCrop.expectedYield}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl text-center">
                      <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Sowing period</span>
                      <strong className="text-xs text-slate-800 block mt-1.5">{selectedCrop.cultivationGuide.sowingPeriod}</strong>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl text-center">
                      <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Water Index</span>
                      <strong className="text-xs text-slate-800 block mt-1.5 text-blue-700">{selectedCrop.cultivationGuide.waterRequirement}</strong>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl text-center">
                      <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Optimal Temp</span>
                      <strong className="text-xs text-slate-800 block mt-1.5">{selectedCrop.cultivationGuide.temperatureRange}</strong>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl text-center">
                      <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Harvest Time</span>
                      <strong className="text-xs text-slate-800 block mt-1.5 text-amber-700">{selectedCrop.cultivationGuide.harvestTime}</strong>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest leading-none">Soil Compatibility Checks</h5>
                    <div className="space-y-2">
                      {selectedCrop.suitabilityReasons.map((reason, idx) => (
                        <div key={idx} className="flex gap-2.5 text-xs text-slate-650 font-medium">
                          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <h5 className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest leading-none">Step-by-step Procedures</h5>
                    <div className="space-y-3">
                      {selectedCrop.cultivationGuide.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-3 text-xs leading-relaxed font-sans text-slate-600 font-medium">
                          <span className="bg-emerald-50 text-emerald-800 font-bold w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center font-mono">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
