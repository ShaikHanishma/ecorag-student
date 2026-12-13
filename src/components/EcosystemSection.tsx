import React, { useState } from 'react';
import { Trees, Leaf, Sparkles, Droplets, Zap, Shield, Cpu, RefreshCw, Award, ArrowRight, BookOpen, CheckCircle, WifiOff } from 'lucide-react';
import { EcosystemStage } from '../types';

interface EcosystemSectionProps {
  onStartLearning: () => void;
  onExploreOffline: () => void;
}

const STAGES: EcosystemStage[] = [
  {
    stage: 1,
    title: 'Sprouting Seedling',
    description: 'Begin your eco-learning journey. First local vector index compiled.',
    requiredScore: 25,
    unlocked: true,
    floraCount: 150,
    icon: '🌱'
  },
  {
    stage: 2,
    title: 'Flourishing Sapling',
    description: 'Master concise prompt pruning and offline flashcard caching.',
    requiredScore: 50,
    unlocked: true,
    floraCount: 480,
    icon: '🌿'
  },
  {
    stage: 3,
    title: 'Verdant Grove',
    description: 'Achieved 80%+ carbon conservation. 3 Virtual Redwoods thriving.',
    requiredScore: 75,
    unlocked: true,
    floraCount: 920,
    icon: '🌳'
  },
  {
    stage: 4,
    title: 'Ancient Biosphere Canopy',
    description: 'Zero-waste study master. 6 Ancient oaks planted, microclimate restored.',
    requiredScore: 100,
    unlocked: true,
    floraCount: 1420,
    icon: '🌲'
  }
];

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  onStartLearning,
  onExploreOffline
}) => {
  const [selectedStage, setSelectedStage] = useState<number>(4);
  const [queriesSimulated, setQueriesSimulated] = useState<number>(50);
  const [useEcoMode, setUseEcoMode] = useState<boolean>(true);

  // Carbon calculation
  const traditionalCarbon = (queriesSimulated * 0.15).toFixed(2); // grams CO2
  const ecoCarbon = useEcoMode
    ? (queriesSimulated * 0.021).toFixed(2)
    : (queriesSimulated * 0.15).toFixed(2);
  const carbonSaved = (Number(traditionalCarbon) - Number(ecoCarbon)).toFixed(2);
  const treesEquivalent = (Number(carbonSaved) / 10).toFixed(1);

  return (
    <section id="ecosystem-restoration-section" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/90 via-emerald-50/50 to-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/70 border border-emerald-300 text-emerald-800 text-xs font-bold mb-4">
            <Trees className="w-3.5 h-3.5 text-emerald-700" />
            <span>Interactive Biosphere Restoration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-['Outfit',sans-serif] tracking-tight">
            How Your Studies <span className="text-emerald-600">Grow Real Canopy</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            For every local module completed and optimized prompt submitted, EcoRAG allocates verified renewable computing credits toward student forest restoration.
          </p>
        </div>

        {/* 4 Stages Progression Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STAGES.map((s) => {
            const isSelected = selectedStage === s.stage;
            return (
              <div
                key={s.stage}
                id={`ecosystem-stage-${s.stage}`}
                onClick={() => setSelectedStage(s.stage)}
                className={`relative rounded-3xl p-6 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'glass-panel bg-white/95 ring-2 ring-emerald-500 shadow-xl shadow-emerald-950/10 scale-102'
                    : 'glass-card hover:bg-white/90 hover:scale-101'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{s.icon}</span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Stage {s.stage}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  {s.description}
                </p>

                <div className="pt-3 border-t border-emerald-100/70 flex items-center justify-between text-[11px] font-semibold text-emerald-700">
                  <span>{s.floraCount} Leaves</span>
                  <span>{s.requiredScore}% Score</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Eco Calculator & Smart RAG Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel bg-white/85 rounded-3xl p-6 sm:p-10 border border-emerald-200/80 shadow-xl shadow-emerald-950/5">
          
          {/* Left Column: Interactive Simulation */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
              <Zap className="w-4 h-4 text-emerald-600" />
              Real-Time Impact Calculator
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              Compare Traditional AI vs. EcoRAG
            </h3>

            <p className="text-sm text-slate-600">
              Adjust the study query volume to simulate the carbon offset delivered by EcoRAG&apos;s dual-stage offline vector caching.
            </p>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Monthly Queries: {queriesSimulated}</span>
                <span className="text-emerald-600 font-semibold">{queriesSimulated * 4} Minutes Studied</span>
              </div>
              <input
                id="query-volume-slider"
                type="range"
                min="10"
                max="300"
                step="10"
                value={queriesSimulated}
                onChange={(e) => setQueriesSimulated(Number(e.target.value))}
                className="w-full h-2.5 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* Toggle Eco Mode */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">EcoRAG Smart Routing</span>
                  <span className="text-[11px] text-emerald-700">Local Cache First • 88% Energy Saved</span>
                </div>
              </div>
              <button
                id="toggle-eco-mode-btn"
                onClick={() => setUseEcoMode(!useEcoMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  useEcoMode
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {useEcoMode ? 'Enabled' : 'Disabled'}
              </button>
            </div>

            {/* Result Badges */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-emerald-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Estimated CO₂ Saved</span>
                <span className="text-2xl font-extrabold text-emerald-600 font-['Outfit',sans-serif]">
                  {carbonSaved}g
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">vs pure cloud inference</span>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-emerald-200/80 shadow-2xs">
                <span className="text-[11px] font-bold text-slate-400 block uppercase">Virtual Seedlings</span>
                <span className="text-2xl font-extrabold text-teal-600 font-['Outfit',sans-serif]">
                  +{treesEquivalent} Trees
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">restored in your reserve</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Feature Highlights */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-3xl bg-emerald-900 text-white shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/30 flex items-center justify-center">
                    <WifiOff className="w-4 h-4 text-emerald-300" />
                  </div>
                  <span className="font-bold text-sm">Offline Study Core</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-800 px-2 py-0.5 rounded-full text-emerald-200">
                  0g CO₂ Emission
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 leading-relaxed">
                Download verified high-school and collegiate course packs once. Study anywhere without cellular internet or server queries.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-emerald-200/80 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-sm text-slate-900">Green Neural Prompts</span>
                </div>
                <span className="text-[10px] font-bold bg-teal-100 px-2 py-0.5 rounded-full text-teal-800">
                  Token Pruning
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Auto-condenses complex curriculum questions before querying, saving bandwidth, memory context, and battery lifespan.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-emerald-200/80 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-sm text-slate-900">Eco Badges & Mastery</span>
                </div>
                <span className="text-[10px] font-bold bg-emerald-100 px-2 py-0.5 rounded-full text-emerald-800">
                  Gamified
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Compete with classmates on carbon reduction streaks, quiz accuracy, and canopy expansion.
              </p>
            </div>

            <div className="pt-2">
              <button
                id="explore-offline-btn"
                onClick={onStartLearning}
                className="w-full py-3.5 px-6 rounded-2xl glass-button-primary text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
              >
                <span>Launch Eco Learning Suite</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
