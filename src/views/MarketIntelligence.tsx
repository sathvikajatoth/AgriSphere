import React, { useState, useEffect } from 'react';
import { services } from '../lib/services';
import { MarketPriceItem } from '../types';
import { TrendingUp, TrendingDown, MapPin, Sparkles, RefreshCw, AlertCircle, ShoppingBag } from 'lucide-react';

export default function MarketIntelligence() {
  const [prices, setPrices] = useState<MarketPriceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterCommodity, setFilterCommodity] = useState('All');

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const data = await services.getMarketPrices();
      setPrices(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const commodities = ['All', ...Array.from(new Set(prices.map(p => p.commodity.split(' ')[0])))];

  const filteredPrices = filterCommodity === 'All' 
    ? prices 
    : prices.filter(p => p.commodity.toLowerCase().includes(filterCommodity.toLowerCase()));

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600 animate-pulse" />
            Live Mandi Market Intelligence
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Track dry crop market price fluctuations, nearby retail mandis, district variations, and selling timings.</p>
        </div>

        <div className="mt-3 md:mt-0 flex gap-2">
          <button
            onClick={fetchPrices}
            disabled={loading}
            className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-emerald-700 text-xs font-semibold px-3 py-2 rounded-xl transition flex items-center gap-1.5 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Mandis
          </button>
        </div>
      </div>

      {/* Commodity Pill selectors */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {commodities.map((comm) => (
          <button
            key={comm}
            onClick={() => setFilterCommodity(comm)}
            className={`text-xs font-bold py-1.5 px-4 rounded-full border transition flex-shrink-0 ${
              filterCommodity === comm 
                ? 'bg-emerald-600 text-white border-emerald-650' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-200'
            }`}
          >
            {comm}
          </button>
        ))}
      </div>

      {loading && (
        <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-3">
          <div className="w-8 h-8 rounded-full border-4 border-emerald-100/60 border-t-emerald-600 animate-spin mx-auto" />
          <span className="text-xs text-slate-500 font-medium block">Fetching current trade books from national mandis ...</span>
        </div>
      )}

      {!loading && filteredPrices.length === 0 && (
        <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
          <h4 className="text-slate-800 font-bold mb-1">Mandi database mismatch</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            We currently don't have records matching "{filterCommodity}". Switch filtering options to view baseline indices.
          </p>
        </div>
      )}

      {/* Mandis grid cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loading && filteredPrices.map((item, idx) => {
          const isUp = item.currentPrice >= item.previousPrice;
          const percentageChange = Math.abs(((item.currentPrice - item.previousPrice) / item.previousPrice) * 100).toFixed(1);
          
          return (
            <div key={idx} className="bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 p-5 rounded-2xl shadow-sm transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 block transition">{item.commodity}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1 flex items-center gap-1 leading-none">
                      <MapPin className="w-3 h-3 text-slate-400" /> {item.marketName}, {item.district} ({item.state})
                    </span>
                  </div>

                  {/* Trend Indicator badge */}
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 ${
                    isUp ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {isUp ? <TrendingUp className="w-30 h-3" /> : <TrendingDown className="w-30 h-3" />}
                    {percentageChange}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 py-3 bg-slate-50 rounded-xl px-4">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase leading-none block">Current Price</span>
                    <strong className="text-base font-black text-slate-800 font-mono block mt-1">₹{item.currentPrice} <span className="text-[10px] text-slate-400 font-bold">/ Qtl</span></strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase leading-none block">Target Range</span>
                    <span className="text-xs font-semibold text-slate-650 font-mono block mt-1">₹{item.minPrice} - ₹{item.maxPrice}</span>
                  </div>
                </div>
              </div>

              {/* Sell recommendations */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex gap-3 text-xs">
                <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block mb-0.5">Sell optimizer guide</span>
                  <p className="text-slate-600 font-medium">
                    Best returns obtained during <strong className="text-slate-900 font-bold">{item.bestSellingTime}</strong>. Store harvests under standard silos if early mandi valuations represent local minimums.
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
