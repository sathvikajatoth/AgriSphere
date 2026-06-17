import React, { useState, useEffect } from 'react';
import { services } from '../lib/services';
import { GovernmentScheme } from '../types';
import { BookOpen, UserCheck, ChevronRight, CheckCircle2, ShieldAlert, Coins, HelpCircle, ExternalLink } from 'lucide-react';

export default function SchemesPortal() {
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null);
  
  // Eligibility inputs
  const [state, setState] = useState('Telangana');
  const [farmSize, setFarmSize] = useState('3.5');
  const [cropsGrown, setCropsGrown] = useState('Rice');
  
  // Results
  const [evaluating, setEvaluating] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<{ eligible: boolean; reasons: string[] } | null>(null);

  const fetchSchemes = async () => {
    try {
      const data = await services.getSchemes();
      setSchemes(data);
      if (data.length > 0) {
        setSelectedScheme(data[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  const handleCheckEligibility = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedScheme) return;
    setEvaluating(true);
    setEligibilityResult(null);

    try {
      const res = await services.checkEligibility(selectedScheme.id, {
        state,
        farmSize,
        cropsGrown
      });
      setEligibilityResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Farmers Welfare Schemes & Subsidies Portal</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Explore active state & central government assistance, and verify eligibility instantly with direct application guidelines.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left list of Schemes */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-550 uppercase tracking-widest leading-none mb-2 block">Active Welfare Programs</h3>
          {schemes.map((sch) => {
            const isSelected = selectedScheme?.id === sch.id;
            return (
              <div
                key={sch.id}
                onClick={() => { setSelectedScheme(sch); setEligibilityResult(null); }}
                className={`p-4 border rounded-2xl cursor-pointer transition flex items-start gap-3.5 ${
                  isSelected 
                    ? 'bg-emerald-50/50 border-emerald-500/80 shadow-sm shadow-emerald-700/5' 
                    : 'bg-white border-slate-100 hover:border-emerald-250'
                }`}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400 font-mono">{sch.authority}</div>
                  <strong className="text-xs text-slate-800 block line-clamp-1 font-bold">{sch.name}</strong>
                  <span className="text-[10px] text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded uppercase">{sch.category}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Active Schemes description & Interactive checks */}
        <div className="lg:col-span-7 space-y-6">
          {selectedScheme && (
            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6">
              
              <div className="flex border-b border-slate-100 pb-4 justify-between items-start">
                <div>
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded border border-emerald-100 uppercase">
                    {selectedScheme.authority}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-2.5 leading-snug">{selectedScheme.name}</h3>
                </div>
                <a
                  href={selectedScheme.link}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/50 p-2.5 rounded-xl transition flex items-center justify-center flex-shrink-0"
                >
                  <ExternalLink className="w-4.5 h-4.5" />
                </a>
              </div>

              {/* Description */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none block">Objective details</span>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">{selectedScheme.description}</p>
              </div>

              {/* Benefits */}
              <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl flex gap-3.5">
                <Coins className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block mb-0.5">Approved scheme benefits</span>
                  <span className="text-xs font-bold text-emerald-950 block">{selectedScheme.benefits}</span>
                </div>
              </div>

              {/* Steps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">Standard eligibility standards</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedScheme.eligibilityCriteria.map((el, index) => (
                      <div key={index} className="flex gap-2 text-xs leading-normal font-sans text-slate-650 font-medium">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{el}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none font-mono">Application instructions</h4>
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {selectedScheme.applicationSteps.map((step, idx) => (
                      <div key={idx} className="flex gap-2.5 text-xs text-slate-600 font-medium">
                        <span className="bg-slate-100 text-slate-800 font-bold w-4.5 h-4.5 rounded-full flex-shrink-0 flex items-center justify-center font-mono text-xs">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Eligibility checker form */}
              <div className="mt-6 pt-6 border-t border-slate-150 space-y-4">
                <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  Interactive Welfare eligibility evaluator
                </div>

                <form onSubmit={handleCheckEligibility} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">State region</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      required
                      className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Acreage farm size</label>
                    <input
                      type="number"
                      step="0.1"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                      required
                      className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Crops grown</label>
                    <input
                      type="text"
                      value={cropsGrown}
                      onChange={(e) => setCropsGrown(e.target.value)}
                      required
                      className="w-full text-xs py-2 px-3 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <button
                      type="submit"
                      disabled={evaluating}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-3 rounded-xl transition text-xs flex justify-center items-center"
                    >
                      {evaluating ? 'Evaluating...' : 'Check Status'}
                    </button>
                  </div>
                </form>

                {eligibilityResult && (
                  <div className={`p-4 rounded-xl flex gap-3 text-xs leading-relaxed ${
                    eligibilityResult.eligible 
                      ? 'bg-emerald-50 border border-emerald-100 text-emerald-800' 
                      : 'bg-rose-50 border border-rose-100 text-rose-800'
                  }`}>
                    {eligibilityResult.eligible ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong className={`block font-bold mb-0.5 ${eligibilityResult.eligible ? 'text-emerald-950' : 'text-rose-950'}`}>
                        {eligibilityResult.eligible ? 'Check Passed! Eligible' : 'Eligibility Restriction Detected'}
                      </strong>
                      <span>{eligibilityResult.reasons.join(' ')}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
