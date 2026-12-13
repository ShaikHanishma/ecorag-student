import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Droplet, 
  Leaf, 
  Trees, 
  Sun, 
  CloudRain, 
  Wind, 
  CheckCircle2, 
  ArrowRight,
  Flame,
  AlertTriangle,
  Zap,
  RotateCcw,
  Sliders,
  Compass
} from 'lucide-react';

interface ThinkBeforeGenerateProps {
  onStartLearningResponsibly: () => void;
}

export const ThinkBeforeGenerateSection: React.FC<ThinkBeforeGenerateProps> = ({
  onStartLearningResponsibly
}) => {
  // Slider state from 0 (Unnecessary AI Usage) to 100 (Responsible AI Learning)
  const [sliderValue, setSliderValue] = useState<number>(75);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const sliderTrackRef = useRef<HTMLDivElement>(null);

  // Normalize slider progress: 0.0 to 1.0
  const progress = sliderValue / 100;

  // Stages definition
  const getStageTitle = (val: number) => {
    if (val < 15) return { stage: '0% — Arid Land', label: 'Critical Carbon Overhead', color: 'text-amber-400' };
    if (val < 35) return { stage: '20% — Cloud Formation', label: 'Cooling Breeze & Vapor', color: 'text-amber-200' };
    if (val < 55) return { stage: '40% — Rainfall Commences', label: 'Hydrating Barren Soil', color: 'text-sky-300' };
    if (val < 75) return { stage: '60% — Shoots & Grass', label: 'Sprouting Local Biomass', color: 'text-emerald-300' };
    if (val < 95) return { stage: '80% — Flowering Canopy', label: 'Blooming Native Flora', color: 'text-emerald-200' };
    return { stage: '100% — Pristine Forest', label: 'Flourishing Zero-Emission Biosphere', color: 'text-emerald-400' };
  };

  const currentStage = getStageTitle(sliderValue);

  // Drag handling for custom slider bar
  const handleSliderMove = (clientX: number) => {
    if (!sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const clamped = Math.max(0, Math.min(rect.width, offsetX));
    const percentage = Math.round((clamped / rect.width) * 100);
    setSliderValue(percentage);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleSliderMove(e.clientX);
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        handleSliderMove(e.clientX);
      }
    };
    const handlePointerUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  // Interpolated colors and atmosphere
  // Left: Scorched Amber/Brown/Red (#451a03, #78350f, #991b1b)
  // Right: Deep Forest Emerald & Cyan (#064e3b, #047857, #022c22, #0d9488)
  const skyBackground = useMemo(() => {
    const r = Math.round(55 * (1 - progress) + 4 * progress);
    const g = Math.round(25 * (1 - progress) + 65 * progress);
    const b = Math.round(15 * (1 - progress) + 50 * progress);

    const r2 = Math.round(120 * (1 - progress) + 6 * progress);
    const g2 = Math.round(50 * (1 - progress) + 78 * progress);
    const b2 = Math.round(20 * (1 - progress) + 59 * progress);

    return `linear-gradient(180deg, rgb(${r}, ${g}, ${b}) 0%, rgb(${r2}, ${g2}, ${b2}) 100%)`;
  }, [progress]);

  // Derived metrics for the 3 Live Eco Cards
  const ecoScore = Math.round(sliderValue);
  const ecoDrops = Math.round(sliderValue);
  const ecosystemHealthLabel = useMemo(() => {
    if (sliderValue < 20) return 'Critical (Arid)';
    if (sliderValue < 40) return 'Restoring';
    if (sliderValue < 60) return 'Sprouting';
    if (sliderValue < 80) return 'Flourishing';
    return 'Pristine Biosphere';
  }, [sliderValue]);

  return (
    <section 
      id="think-before-generate"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden transition-colors duration-700"
      style={{ background: skyBackground }}
    >
      {/* Background Ambience Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Heat haze waves (0% to 50%) */}
        {progress < 0.6 && (
          <div 
            className="absolute inset-x-0 bottom-0 h-96 opacity-40 mix-blend-screen pointer-events-none transition-opacity duration-500"
            style={{
              opacity: (1 - progress / 0.6) * 0.7,
              background: 'radial-gradient(ellipse at center bottom, rgba(245, 158, 11, 0.4) 0%, rgba(220, 38, 38, 0.2) 50%, transparent 80%)'
            }}
          >
            {/* Heat wave distortion lines */}
            <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
              <path
                d="M 0 150 Q 250 120, 500 150 T 1000 150 L 1000 300 L 0 300 Z"
                fill="rgba(245, 158, 11, 0.15)"
                className="animate-pulse"
              />
              <path
                d="M 0 180 Q 250 200, 500 180 T 1000 180 L 1000 300 L 0 300 Z"
                fill="rgba(239, 68, 68, 0.12)"
              />
            </svg>
          </div>
        )}

        {/* Rain particles (25% to 100%) */}
        {progress > 0.25 && (
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-700"
            style={{ opacity: Math.min(1, (progress - 0.25) / 0.4) }}
          >
            {[...Array(24)].map((_, i) => (
              <div
                key={`rain-${i}`}
                className="absolute w-0.5 bg-gradient-to-b from-transparent via-cyan-200/60 to-white/80 rounded-full"
                style={{
                  height: `${20 + (i % 5) * 10}px`,
                  left: `${(i * 4.3 + (i * 7) % 20)}%`,
                  top: `${-10 + ((i * 13) % 100)}%`,
                  animation: `rainfall ${1.2 + (i % 3) * 0.4}s linear infinite`,
                  animationDelay: `${(i * 0.15) % 2}s`,
                  opacity: 0.6 + (i % 4) * 0.1
                }}
              />
            ))}
          </div>
        )}

        {/* Sunlight god-rays & soft glow (50% to 100%) */}
        {progress > 0.4 && (
          <div 
            className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-emerald-300/20 via-teal-200/10 to-transparent rounded-full blur-3xl pointer-events-none transition-opacity duration-700"
            style={{ opacity: Math.min(1, (progress - 0.4) / 0.6) }}
          />
        )}
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white/90 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
            <span>Interactive Biome Simulation</span>
            <span className="text-white/30">•</span>
            <span className="text-emerald-300">Step 2: AI Responsibility</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-['Outfit',sans-serif] drop-shadow-md">
            🌍 Think Before You Generate
          </h2>

          <p className="text-base sm:text-xl text-white/85 font-medium italic">
            &ldquo;The goal isn&apos;t to stop using AI. The goal is to use AI wisely.&rdquo;
          </p>

          <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto leading-relaxed">
            Drag the interactive slider below to witness how choosing focused, localized computation protects energy reserves and transforms barren digital waste into a blooming, sustainable biosphere.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE SLIDER CONTROL */}
        {/* ========================================================================= */}
        <div className="max-w-4xl mx-auto bg-black/25 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-6">
          {/* Header of slider: Labels */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left Label */}
            <div 
              className={`flex items-center gap-2.5 px-4 py-2 rounded-2xl transition-all duration-300 cursor-pointer ${
                progress < 0.4 ? 'bg-amber-950/60 border border-amber-500/50 scale-105 shadow-lg' : 'opacity-60 hover:opacity-100'
              }`}
              onClick={() => setSliderValue(0)}
            >
              <div className="w-3.5 h-3.5 rounded-full bg-rose-500 animate-ping" />
              <div className="text-left">
                <span className="text-xs uppercase font-bold tracking-wider text-rose-300 block">0% Overload</span>
                <span className="text-sm font-bold text-white">🔴 Unnecessary AI Usage</span>
              </div>
            </div>

            {/* Middle Badge / Current Stage */}
            <div className="text-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold backdrop-blur-md">
              <span className="text-white/70">Stage: </span>
              <span className={`font-bold ${currentStage.color}`}>{currentStage.stage}</span>
            </div>

            {/* Right Label */}
            <div 
              className={`flex items-center gap-2.5 px-4 py-2 rounded-2xl transition-all duration-300 cursor-pointer ${
                progress > 0.6 ? 'bg-emerald-950/60 border border-emerald-400/60 scale-105 shadow-lg shadow-emerald-900/30' : 'opacity-60 hover:opacity-100'
              }`}
              onClick={() => setSliderValue(100)}
            >
              <div className="text-right">
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-300 block">100% Eco Optimized</span>
                <span className="text-sm font-bold text-white">🟢 Responsible AI Learning</span>
              </div>
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Draggable Slider Track */}
          <div className="space-y-3 pt-2">
            <div
              ref={sliderTrackRef}
              onPointerDown={handlePointerDown}
              className="relative h-12 w-full rounded-2xl bg-black/40 border border-white/25 p-1.5 cursor-ew-resize select-none overflow-hidden group shadow-inner"
            >
              {/* Colored Track Fill */}
              <div 
                className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl transition-all duration-75"
                style={{
                  width: `calc(${sliderValue}% - 12px)`,
                  background: `linear-gradient(90deg, #dc2626 0%, #f59e0b 35%, #10b981 70%, #059669 100%)`,
                  boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)'
                }}
              />

              {/* Step Notch Markers */}
              <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none opacity-40">
                {[0, 20, 40, 60, 80, 100].map((step) => (
                  <div key={step} className="flex flex-col items-center">
                    <div className="w-1 h-3 bg-white rounded-full" />
                    <span className="text-[9px] font-bold mt-0.5">{step}%</span>
                  </div>
                ))}
              </div>

              {/* Draggable Knob */}
              <div
                className="absolute top-1 bottom-1 w-10 bg-white rounded-xl shadow-2xl flex items-center justify-center transform -translate-x-1/2 cursor-grab active:cursor-grabbing transition-transform group-hover:scale-105"
                style={{ 
                  left: `${sliderValue}%`,
                  boxShadow: '0 0 25px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0,0,0,0.5)'
                }}
              >
                <div className="flex flex-col items-center justify-center gap-0.5">
                  <div className="w-1 h-3.5 bg-emerald-800 rounded-full" />
                  <div className="w-1 h-3.5 bg-emerald-800 rounded-full" />
                </div>
              </div>
            </div>

            {/* Quick Step Preset Buttons */}
            <div className="flex items-center justify-between text-[11px] text-white/70 font-medium px-1">
              <button 
                onClick={() => setSliderValue(0)}
                className={`hover:text-white transition-colors cursor-pointer ${sliderValue === 0 ? 'text-rose-300 font-bold' : ''}`}
              >
                0% (Dry Land)
              </button>
              <button 
                onClick={() => setSliderValue(20)}
                className={`hover:text-white transition-colors cursor-pointer hidden sm:block ${sliderValue === 20 ? 'text-amber-300 font-bold' : ''}`}
              >
                20% (Clouds)
              </button>
              <button 
                onClick={() => setSliderValue(40)}
                className={`hover:text-white transition-colors cursor-pointer ${sliderValue === 40 ? 'text-sky-300 font-bold' : ''}`}
              >
                40% (Rain)
              </button>
              <button 
                onClick={() => setSliderValue(60)}
                className={`hover:text-white transition-colors cursor-pointer hidden sm:block ${sliderValue === 60 ? 'text-emerald-300 font-bold' : ''}`}
              >
                60% (Grass)
              </button>
              <button 
                onClick={() => setSliderValue(80)}
                className={`hover:text-white transition-colors cursor-pointer hidden sm:block ${sliderValue === 80 ? 'text-emerald-300 font-bold' : ''}`}
              >
                80% (Trees Bloom)
              </button>
              <button 
                onClick={() => setSliderValue(100)}
                className={`hover:text-white transition-colors cursor-pointer ${sliderValue === 100 ? 'text-emerald-400 font-bold' : ''}`}
              >
                100% (Forest Biosphere)
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LIVING ECOSYSTEM CANVAS / STAGE (Apple + Ghibli + Forest Style) */}
        {/* ========================================================================= */}
        <div className="relative w-full rounded-3xl overflow-hidden border border-white/25 shadow-2xl bg-black/20 backdrop-blur-md min-h-[460px] sm:min-h-[520px] flex flex-col justify-between p-6 sm:p-10">
          {/* Dynamic Sky and Celestial Light */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Sun / Scorched Orb */}
            <div 
              className="absolute top-8 left-12 w-24 h-24 rounded-full transition-all duration-700 pointer-events-none"
              style={{
                background: progress < 0.4 
                  ? 'radial-gradient(circle, #f87171 0%, #ef4444 60%, transparent 100%)' 
                  : 'radial-gradient(circle, #fde047 0%, #ca8a04 50%, transparent 100%)',
                boxShadow: progress < 0.4 
                  ? '0 0 60px #ef4444, 0 0 100px #dc2626' 
                  : '0 0 70px #facc15, 0 0 120px #eab308',
                opacity: 0.85
              }}
            />

            {/* Clouds Floating in (appears > 15%) */}
            {progress >= 0.15 && (
              <div 
                className="absolute inset-x-0 top-6 h-28 pointer-events-none transition-opacity duration-700"
                style={{ opacity: Math.min(1, (progress - 0.15) / 0.3) }}
              >
                {/* Cloud 1 */}
                <div 
                  className="absolute left-1/4 top-2 flex items-center opacity-80"
                  style={{ animation: 'cloud-float-1 35s linear infinite' }}
                >
                  <div className="w-20 h-10 bg-white/40 backdrop-blur-sm rounded-full" />
                  <div className="w-14 h-14 bg-white/45 backdrop-blur-sm rounded-full -ml-8 -mt-4" />
                  <div className="w-16 h-10 bg-white/40 backdrop-blur-sm rounded-full -ml-6" />
                </div>

                {/* Cloud 2 */}
                <div 
                  className="absolute left-2/3 top-8 flex items-center opacity-70"
                  style={{ animation: 'cloud-float-2 45s linear infinite' }}
                >
                  <div className="w-24 h-11 bg-white/35 backdrop-blur-sm rounded-full" />
                  <div className="w-16 h-16 bg-white/40 backdrop-blur-sm rounded-full -ml-10 -mt-6" />
                  <div className="w-20 h-11 bg-white/35 backdrop-blur-sm rounded-full -ml-8" />
                </div>
              </div>
            )}

            {/* Flying Birds in Sky (at > 70%) */}
            {progress > 0.65 && (
              <div 
                className="absolute top-12 left-0 right-0 h-24 pointer-events-none transition-opacity duration-700"
                style={{ opacity: Math.min(1, (progress - 0.65) / 0.35) }}
              >
                <div className="animate-bird-slow absolute">
                  <svg className="w-8 h-8 text-emerald-200" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M 0 12 Q 6 4, 12 12 Q 18 4, 24 12 Q 18 16, 12 14 Q 6 16, 0 12 Z" />
                  </svg>
                </div>
                <div className="animate-bird-fast absolute" style={{ animationDelay: '6s' }}>
                  <svg className="w-6 h-6 text-teal-100" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M 0 12 Q 6 4, 12 12 Q 18 4, 24 12 Q 18 16, 12 14 Q 6 16, 0 12 Z" />
                  </svg>
                </div>
              </div>
            )}

            {/* Butterflies (at > 80%) */}
            {progress > 0.75 && (
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-700"
                style={{ opacity: Math.min(1, (progress - 0.75) / 0.25) }}
              >
                {/* Butterfly 1 */}
                <div 
                  className="absolute left-1/3 bottom-32 animate-butterfly-1"
                >
                  <div className="w-5 h-5 flex items-center justify-center text-amber-300 drop-shadow-md">
                    🦋
                  </div>
                </div>
                {/* Butterfly 2 */}
                <div 
                  className="absolute left-1/2 bottom-40 animate-butterfly-2"
                  style={{ animationDelay: '1.5s' }}
                >
                  <div className="w-5 h-5 flex items-center justify-center text-cyan-200 drop-shadow-md">
                    🦋
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Landscape Ground & Trees (SVG Living Biome) */}
          <div className="absolute inset-x-0 bottom-0 h-64 pointer-events-none">
            <svg 
              className="w-full h-full" 
              viewBox="0 0 1200 320" 
              preserveAspectRatio="none"
            >
              <defs>
                {/* Dry earth gradient */}
                <linearGradient id="dryEarthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#78350f" />
                  <stop offset="60%" stopColor="#451a03" />
                  <stop offset="100%" stopColor="#1c0a00" />
                </linearGradient>

                {/* Lush green grass gradient */}
                <linearGradient id="lushGrassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="40%" stopColor="#047857" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>

                {/* River water gradient */}
                <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Base terrain hill */}
              <path
                d="M 0 180 Q 300 130, 600 160 T 1200 140 L 1200 320 L 0 320 Z"
                fill={progress < 0.5 ? 'url(#dryEarthGrad)' : 'url(#lushGrassGrad)'}
                className="transition-all duration-700"
              />

              {/* Dry Earth Cracks (Visible at 0-40%) */}
              {progress < 0.45 && (
                <g 
                  stroke="#291102" 
                  strokeWidth="2.5" 
                  fill="none" 
                  opacity={(1 - progress / 0.45) * 0.9}
                  className="transition-opacity duration-500"
                >
                  <path d="M 120 200 L 145 225 L 170 215 L 195 240 M 145 225 L 130 250" />
                  <path d="M 320 180 L 350 210 L 390 195 L 420 230 M 350 210 L 360 245" />
                  <path d="M 750 190 L 780 220 L 810 205 L 840 240 M 780 220 L 770 255" />
                  <path d="M 980 170 L 1010 200 L 1050 185 L 1080 220" />
                </g>
              )}

              {/* Flowing Sparkling River (Visible at > 45%) */}
              {progress > 0.45 && (
                <g 
                  opacity={Math.min(1, (progress - 0.45) / 0.4)}
                  className="transition-opacity duration-700"
                >
                  <path
                    d="M 400 320 Q 550 200, 700 240 T 950 320 Z"
                    fill="url(#riverGrad)"
                  />
                  {/* River water ripples */}
                  <path
                    d="M 480 280 Q 540 270, 620 280 M 680 260 Q 740 250, 800 260"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.6"
                    className="animate-pulse"
                  />
                </g>
              )}

              {/* Grass blades and Flowers (Visible at > 55%) */}
              {progress > 0.55 && (
                <g 
                  opacity={Math.min(1, (progress - 0.55) / 0.35)}
                  className="transition-opacity duration-700"
                >
                  {/* Grass clumps */}
                  <path d="M 80 180 L 85 160 M 85 180 L 92 155 M 90 180 L 98 162" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 220 160 L 225 140 M 225 160 L 232 135 M 230 160 L 238 142" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 880 150 L 885 130 M 885 150 L 892 125 M 890 150 L 898 132" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Blooming Flowers */}
                  {/* Flower 1 - Daisy/Lotus */}
                  <circle cx="110" cy="170" r="5" fill="#f43f5e" />
                  <circle cx="110" cy="170" r="2.5" fill="#fef08a" />
                  
                  {/* Flower 2 - Yellow Poppy */}
                  <circle cx="260" cy="150" r="6" fill="#fbbf24" />
                  <circle cx="260" cy="150" r="2.5" fill="#78350f" />

                  {/* Flower 3 - Orchid/Violet */}
                  <circle cx="920" cy="140" r="5.5" fill="#c084fc" />
                  <circle cx="920" cy="140" r="2" fill="#ffffff" />
                </g>
              )}

              {/* The Central Tree: Transforms from Withered Dead Tree (0%) to Lush Forest Tree (100%) */}
              <g transform="translate(480, 20)">
                {/* Tree Trunk */}
                <path
                  d="M 120 180 C 115 120, 110 80, 95 30 C 130 60, 140 100, 150 180 Z"
                  fill={progress < 0.4 ? '#451a03' : '#3f2512'}
                  className="transition-colors duration-700"
                />
                
                {/* Withered Branches (Visible at 0-50%) */}
                {progress < 0.6 && (
                  <g 
                    stroke="#451a03" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                    opacity={Math.max(0, 1 - progress / 0.6)}
                    className="transition-opacity duration-500"
                  >
                    <path d="M 95 30 L 70 -10 M 80 10 L 50 0 M 130 60 L 160 30 M 145 45 L 180 50" />
                  </g>
                )}

                {/* Lush Foliage Canopies (Scales with slider > 30%) */}
                {progress > 0.3 && (
                  <g 
                    opacity={Math.min(1, (progress - 0.3) / 0.4)}
                    transform={`scale(${0.5 + progress * 0.5}) translate(${-(1 - progress) * 40}, ${-(1 - progress) * 20})`}
                    className="transition-all duration-700 origin-bottom"
                  >
                    {/* Foliage Cloud 1 */}
                    <circle cx="100" cy="10" r="45" fill="#047857" opacity="0.95" />
                    <circle cx="65" cy="25" r="35" fill="#059669" opacity="0.9" />
                    <circle cx="140" cy="20" r="38" fill="#10b981" opacity="0.9" />
                    <circle cx="105" cy="-20" r="38" fill="#34d399" opacity="0.85" />
                    
                    {/* Glowing highlight leaves */}
                    <circle cx="85" cy="-5" r="8" fill="#a7f3d0" opacity="0.6" />
                    <circle cx="125" cy="5" r="6" fill="#a7f3d0" opacity="0.6" />
                  </g>
                )}
              </g>

              {/* Secondary Supporting Trees (appear > 60%) */}
              {progress > 0.6 && (
                <g opacity={Math.min(1, (progress - 0.6) / 0.35)} className="transition-opacity duration-700">
                  {/* Left Pine/Evergreen */}
                  <g transform="translate(180, 50)">
                    <path d="M 40 140 L 40 90" stroke="#3f2512" strokeWidth="4" />
                    <polygon points="40,30 15,80 65,80" fill="#065f46" />
                    <polygon points="40,55 10,105 70,105" fill="#047857" />
                  </g>

                  {/* Right Birch/Elm */}
                  <g transform="translate(820, 40)">
                    <path d="M 40 150 L 40 85" stroke="#3f2512" strokeWidth="4" />
                    <circle cx="40" cy="65" r="35" fill="#10b981" />
                    <circle cx="25" cy="75" r="25" fill="#059669" />
                    <circle cx="55" cy="70" r="28" fill="#34d399" />
                  </g>
                </g>
              )}
            </svg>
          </div>

          {/* ===================================================================== */}
          {/* COMPARISON STORYTELLING BANNER (Dynamic Content based on Slider) */}
          {/* ===================================================================== */}
          <div className="relative z-20 flex flex-col md:flex-row items-start justify-between gap-6">
            {/* Context Narrative Card */}
            <div className="max-w-md bg-black/40 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-2.5 transition-all duration-300">
              <div className="flex items-center gap-2">
                {progress < 0.5 ? (
                  <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center border border-rose-500/30">
                    <Flame className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/30">
                    <Leaf className="w-4 h-4" />
                  </div>
                )}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                    {progress < 0.5 ? 'Environmental Impact Alert' : 'Positive Eco Regeneration'}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white font-['Outfit',sans-serif]">
                    {progress < 0.5 ? 'Unnecessary AI Usage' : 'Responsible AI Learning'}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                {progress < 0.5
                  ? 'Long or repeated AI requests can create unnecessary computation when a simpler request would be enough.'
                  : 'Choose focused answers, learn from your own notes, complete quizzes, and help the ecosystem grow.'}
              </p>

              {/* Interactive hint */}
              <div className="pt-1 flex items-center gap-2 text-[11px] text-emerald-300/90 font-medium">
                <Compass className="w-3.5 h-3.5" />
                <span>Drag slider to {progress < 0.5 ? 'hydrate & grow the forest' : 'inspect arid conditions'}</span>
              </div>
            </div>

            {/* Top Right: Real-time Eco Status Indicators */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>CO₂ Prevented: <strong className="text-emerald-300">{(progress * 4.8).toFixed(2)}g</strong></span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold flex items-center gap-2 shadow-xs">
                <Droplet className="w-3.5 h-3.5 text-cyan-300" />
                <span>Water Level: <strong className="text-cyan-200">{Math.round(progress * 100)}%</strong></span>
              </div>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* BOTTOM ROW: LIVE ECO STATUS CARDS & TRANSPARENT ECO BUCKET */}
          {/* ===================================================================== */}
          <div className="relative z-20 pt-16 flex flex-col lg:flex-row items-end justify-between gap-6">
            {/* 3 Live Eco Status Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:max-w-2xl">
              {/* Card 1: 🌱 Eco Score */}
              <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-white/70 font-semibold">
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <Leaf className="w-3.5 h-3.5" /> 🌱 Eco Score
                  </span>
                  <span className="text-[10px] uppercase font-bold text-white/50">Target 100</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-white font-['Outfit',sans-serif]">
                    {ecoScore}
                  </span>
                  <span className="text-xs text-white/60">/ 100</span>
                </div>
                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-2">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${ecoScore}%`,
                      backgroundColor: progress < 0.4 ? '#f87171' : progress < 0.7 ? '#facc15' : '#34d399'
                    }}
                  />
                </div>
              </div>

              {/* Card 2: 💧 Eco Drops */}
              <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-white/70 font-semibold">
                  <span className="flex items-center gap-1.5 text-cyan-300">
                    <Droplet className="w-3.5 h-3.5" /> 💧 Eco Drops
                  </span>
                  <span className="text-[10px] uppercase font-bold text-white/50">Accumulated</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-white font-['Outfit',sans-serif]">
                    {ecoDrops}
                  </span>
                  <span className="text-xs text-white/60">drops</span>
                </div>
                {/* Drops fill bar */}
                <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-2">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 transition-all duration-300"
                    style={{ width: `${ecoDrops}%` }}
                  />
                </div>
              </div>

              {/* Card 3: 🌳 Ecosystem Health */}
              <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-lg space-y-1">
                <div className="flex items-center justify-between text-xs text-white/70 font-semibold">
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <Trees className="w-3.5 h-3.5" /> 🌳 Health
                  </span>
                  <span className="text-[10px] uppercase font-bold text-emerald-300">Biomass</span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base sm:text-lg font-bold text-white font-['Outfit',sans-serif] truncate">
                    {ecosystemHealthLabel}
                  </span>
                </div>
                {/* Status dot indicator */}
                <div className="flex items-center gap-1.5 text-[11px] text-white/70 mt-2">
                  <span 
                    className="w-2 h-2 rounded-full transition-colors duration-300" 
                    style={{ backgroundColor: progress < 0.4 ? '#ef4444' : progress < 0.7 ? '#eab308' : '#10b981' }}
                  />
                  <span>{progress < 0.4 ? 'Requires Hydration' : progress < 0.8 ? 'Actively Healing' : 'Fully Thriving'}</span>
                </div>
              </div>
            </div>

            {/* Transparent Glass Eco Bucket (Bottom-Right Corner) */}
            <div className="relative shrink-0 flex flex-col items-center">
              {/* Falling Droplets Stream when slider > 10% */}
              {progress > 0.1 && (
                <div className="absolute -top-12 inset-x-0 flex justify-center pointer-events-none">
                  <div 
                    className="w-1.5 h-3 rounded-full bg-cyan-300 shadow-sm"
                    style={{ animation: 'water-drop-fall 1s cubic-bezier(0.4, 0, 1, 1) infinite' }}
                  />
                </div>
              )}

              {/* Glass Bucket Container */}
              <div 
                id="glass-eco-bucket"
                className={`relative w-28 h-36 sm:w-32 sm:h-40 rounded-b-3xl rounded-t-lg border-2 backdrop-blur-xl overflow-hidden transition-all duration-500 shadow-2xl ${
                  progress >= 0.95 
                    ? 'border-emerald-300/80 shadow-emerald-400/40 shadow-2xl bg-white/20' 
                    : 'border-white/40 bg-white/10'
                }`}
                style={{
                  boxShadow: progress >= 0.9 
                    ? '0 0 35px rgba(52, 211, 153, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.4)' 
                    : '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.2)'
                }}
              >
                {/* Bucket Handle */}
                <div className="absolute -top-3 left-3 right-3 h-5 border-t-2 border-white/60 rounded-t-full pointer-events-none" />

                {/* Glass Reflection Highlight */}
                <div className="absolute top-2 left-2 bottom-2 w-1.5 bg-gradient-to-b from-white/60 via-white/20 to-transparent rounded-full pointer-events-none z-30" />

                {/* Water Liquid Filling from Bottom */}
                <div
                  className="absolute bottom-0 inset-x-0 transition-all duration-300 z-10 overflow-hidden"
                  style={{
                    height: `${Math.max(4, sliderValue)}%`,
                    background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.85) 0%, rgba(14, 165, 233, 0.95) 100%)',
                    boxShadow: '0 0 15px rgba(56, 189, 248, 0.6) inset'
                  }}
                >
                  {/* Wave ripple surface on top of water */}
                  <div className="absolute top-0 inset-x-0 h-3 overflow-hidden">
                    <svg className="w-[200%] h-full animate-water-wave" viewBox="0 0 200 20" preserveAspectRatio="none">
                      <path d="M 0 10 Q 25 0, 50 10 T 100 10 T 150 10 T 200 10 L 200 20 L 0 20 Z" fill="#7dd3fc" opacity="0.8" />
                    </svg>
                  </div>

                  {/* Gentle rising bubbles in water */}
                  {progress > 0.3 && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70 absolute bottom-2 left-4 animate-bubble-1" />
                      <div className="w-2 h-2 rounded-full bg-white/70 absolute bottom-3 right-5 animate-bubble-2" />
                    </div>
                  )}
                </div>

                {/* Water Level Percentage Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                  <span className="text-xs font-extrabold text-white drop-shadow-md">
                    {Math.round(sliderValue)}%
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-white/80 font-bold">
                    {progress >= 0.95 ? 'Full' : 'Eco Water'}
                  </span>
                </div>
              </div>

              {/* Bucket Label */}
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-white/90 block">Eco Bucket</span>
                <span className="text-[9px] text-emerald-300 font-medium">
                  {progress >= 0.95 ? '✨ Maximum Hydration' : `${100 - sliderValue} drops to full`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FINAL CTA: DISPLAYED PROMINENTLY (Specially glowing when 100%) */}
        {/* ========================================================================= */}
        <div className="text-center pt-4 space-y-4">
          <AnimatePresence>
            {sliderValue >= 85 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.4 }}
                className="inline-flex flex-col items-center"
              >
                <button
                  id="start-learning-responsibly-btn"
                  onClick={onStartLearningResponsibly}
                  className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-emerald-900 font-extrabold text-base sm:text-lg shadow-2xl hover:bg-emerald-50 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  style={{
                    boxShadow: '0 12px 40px -5px rgba(16, 185, 129, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)'
                  }}
                >
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span>🌱 Start Learning Responsibly</span>
                  <ArrowRight className="w-5 h-5 text-emerald-700 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-emerald-200 mt-2 font-medium">
                  Instant Offline Study Chatbot with Zero Server CO₂ emissions
                </p>
              </motion.div>
            ) : (
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm text-white/80">
                <Leaf className="w-4 h-4 text-emerald-300" />
                <span>Move slider to <strong>100%</strong> to unlock the Responsible AI Chatbot Hub</span>
                <button
                  onClick={() => setSliderValue(100)}
                  className="ml-2 underline font-bold text-emerald-300 hover:text-white cursor-pointer"
                >
                  (Fast-forward to 100%)
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
