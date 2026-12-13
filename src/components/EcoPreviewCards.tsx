import React, { useState } from 'react';
import { Leaf, Droplets, Trees, Sparkles, ArrowUpRight, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

export const EcoPreviewCards: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [simulationActive, setSimulationActive] = useState(false);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
      {/* Live Sync Status Pill */}
      <div className="flex items-center justify-center mb-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-emerald-200/60 shadow-2xs text-xs font-semibold text-emerald-900">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Live Student Eco-Telemetry</span>
          <span className="text-emerald-400">•</span>
          <span className="text-emerald-700 font-normal">Real-Time Green Index</span>
        </div>
      </div>

      {/* 3 Live Eco Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
        
        {/* CARD 1: 🌱 Learning Score */}
        <div
          id="card-learning-score"
          onMouseEnter={() => setHoveredCard('learning')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`group relative rounded-3xl p-6 sm:p-7 glass-card transition-all duration-300 transform hover:-translate-y-1.5 ${
            hoveredCard === 'learning'
              ? 'ring-2 ring-emerald-500/30 shadow-xl shadow-emerald-900/10'
              : 'shadow-md shadow-emerald-950/5'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 shadow-inner group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
              <Leaf className="w-6 h-6 transform group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200">
              <ArrowUpRight className="w-3 h-3 text-emerald-600" />
              +14% This Week
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800/70">
              🌱 Learning Score
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
                94
              </span>
              <span className="text-sm font-semibold text-slate-400">/ 100</span>
              <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                Mastery
              </span>
            </div>
          </div>

          {/* Mini progress bar */}
          <div className="mt-4 space-y-1.5">
            <div className="w-full bg-emerald-100/70 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: '94%' }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium text-slate-500">
              <span>18 Local Modules Retained</span>
              <span className="text-emerald-700 font-semibold">Fast Recall</span>
            </div>
          </div>

          {/* Feature Micro-List */}
          <div className="mt-5 pt-4 border-t border-emerald-100/70 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Semantic Synthesis
            </span>
            <span className="text-slate-400 text-[11px]">Offline Cached</span>
          </div>
        </div>

        {/* CARD 2: 💧 Eco Score */}
        <div
          id="card-eco-score"
          onMouseEnter={() => setHoveredCard('eco')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`group relative rounded-3xl p-6 sm:p-7 glass-card transition-all duration-300 transform hover:-translate-y-1.5 ${
            hoveredCard === 'eco'
              ? 'ring-2 ring-teal-500/30 shadow-xl shadow-emerald-900/10'
              : 'shadow-md shadow-emerald-950/5'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-700 shadow-inner group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
              <Droplets className="w-6 h-6 transform group-hover:-translate-y-0.5 transition-transform duration-300" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-teal-100/80 text-teal-800 border border-teal-200">
              <ShieldCheck className="w-3 h-3 text-teal-600" />
              Zero-Waste AI
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-900/70">
              💧 Eco Score
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
                98.4<span className="text-2xl font-bold text-teal-600">%</span>
              </span>
              <span className="ml-auto text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                Ultra-Green
              </span>
            </div>
          </div>

          {/* Mini progress bar */}
          <div className="mt-4 space-y-1.5">
            <div className="w-full bg-teal-100/70 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-teal-500 to-emerald-400 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: '98.4%' }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium text-slate-500">
              <span>0.021g CO₂ / query saved</span>
              <span className="text-teal-700 font-semibold">88% vs Cloud</span>
            </div>
          </div>

          {/* Feature Micro-List */}
          <div className="mt-5 pt-4 border-t border-emerald-100/70 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1.5 font-medium">
              <Activity className="w-3.5 h-3.5 text-teal-600" />
              Local RAG First
            </span>
            <span className="text-slate-400 text-[11px]">4.8 kWh Saved</span>
          </div>
        </div>

        {/* CARD 3: 🌳 Ecosystem Health */}
        <div
          id="card-ecosystem-health"
          onMouseEnter={() => setHoveredCard('ecosystem')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`group relative rounded-3xl p-6 sm:p-7 glass-card transition-all duration-300 transform hover:-translate-y-1.5 ${
            hoveredCard === 'ecosystem'
              ? 'ring-2 ring-emerald-600/30 shadow-xl shadow-emerald-900/10'
              : 'shadow-md shadow-emerald-950/5'
          }`}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-700/15 border border-emerald-700/30 flex items-center justify-center text-emerald-800 shadow-inner group-hover:scale-110 group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300">
              <Trees className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-900 border border-emerald-200">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Stage 4 • Canopy
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900/70">
              🌳 Ecosystem Health
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
                88<span className="text-2xl font-bold text-emerald-600">%</span>
              </span>
              <span className="ml-auto text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                Flourishing
              </span>
            </div>
          </div>

          {/* Mini progress bar */}
          <div className="mt-4 space-y-1.5">
            <div className="w-full bg-emerald-100/70 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-400 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: '88%' }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-medium text-slate-500">
              <span>6 Virtual Trees Restored</span>
              <span className="text-emerald-800 font-semibold">1,420 Leaves</span>
            </div>
          </div>

          {/* Feature Micro-List */}
          <div className="mt-5 pt-4 border-t border-emerald-100/70 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1.5 font-medium">
              <Trees className="w-3.5 h-3.5 text-emerald-700" />
              Bio-Reserve Level 4
            </span>
            <span className="text-slate-400 text-[11px]">Next: Ancient Wood</span>
          </div>
        </div>

      </div>
    </div>
  );
};
