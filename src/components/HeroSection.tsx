import React from 'react';
import { Leaf, Globe, Sparkles, ArrowDown, ShieldCheck, Compass, BookOpen, Check } from 'lucide-react';
import forestBg from '../assets/images/forest_landscape_1787559536297.jpg';
import { AtmosphereLayer } from './AtmosphereLayer';
import { FloatingLeaves } from './FloatingLeaves';
import { EcoPreviewCards } from './EcoPreviewCards';

interface HeroSectionProps {
  onStartLearning: () => void;
  onThinkBeforeGenerate: () => void;
  onScrollToEcosystem: () => void;
  onStartPresentation?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartLearning,
  onThinkBeforeGenerate,
  onScrollToEcosystem,
  onStartPresentation,
}) => {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 sm:pt-32 pb-10 overflow-hidden"
    >
      {/* 1. Cinematic Forest Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          id="hero-forest-bg-img"
          src={forestBg}
          alt="Lush green morning forest with sunlight rays"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 transform animate-in fade-in duration-1000"
        />
        {/* Soft emerald light vignette overlay for Apple-grade contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-emerald-50/40 to-white/90" />
        <div className="absolute inset-0 bg-radial from-transparent via-white/20 to-emerald-950/15" />
      </div>

      {/* 2. Atmospheric Layer: Sunbeams, Moving Clouds, Flying Birds */}
      <AtmosphereLayer />

      {/* 3. Interactive Floating Leaves Particles */}
      <FloatingLeaves />

      {/* 4. Main Hero Central Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto flex flex-col items-center">
        
        {/* Apple-style Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel bg-white/80 border-emerald-300/60 shadow-md shadow-emerald-950/5 mb-6 transform hover:scale-105 transition-transform duration-300">
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-xs">
            <Leaf className="w-3 h-3 transform -rotate-12 animate-pulse" />
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-950">
            Next-Gen Green Educational AI
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold text-emerald-700">Zero-Waste Intelligence</span>
        </div>

        {/* Title: 🌱 EcoRAG Student */}
        <h1
          id="hero-main-title"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 font-['Outfit',sans-serif] drop-shadow-xs"
        >
          <span className="inline-block transform hover:rotate-6 transition-transform duration-300 mr-2">
            🌱
          </span>
          EcoRAG <span className="text-emerald-600 font-black">Student</span>
        </h1>

        {/* Subtitle: Learn Smart. Use AI Responsibly. Grow the Ecosystem. */}
        <p
          id="hero-subtitle"
          className="mt-4 sm:mt-5 text-lg sm:text-2xl md:text-3xl font-medium text-emerald-950 max-w-3xl leading-snug drop-shadow-xs font-['Outfit',sans-serif]"
        >
          <span className="text-slate-800">Learn Smart.</span>{' '}
          <span className="text-emerald-700">Use AI Responsibly.</span>{' '}
          <span className="text-emerald-600 font-semibold">Grow the Ecosystem.</span>
        </p>

        {/* Supporting description */}
        <p className="mt-3 text-xs sm:text-base text-slate-600 max-w-2xl font-normal leading-relaxed">
          High-performance offline study retrieval paired with eco-conscious online RAG.
          Every query optimizes tokens, reduces data center energy, and restores your digital rainforest.
        </p>

        {/* Hero Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          
          {/* Primary Button: 🌱 Start Learning */}
          <button
            id="hero-primary-btn"
            onClick={onStartLearning}
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full glass-button-primary text-white font-bold text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span className="text-xl transform group-hover:rotate-12 group-hover:scale-125 transition-transform duration-300">
              🌱
            </span>
            <span>Start Learning</span>
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
              →
            </span>
            {/* Subtle leaf hover shimmer */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-300 transition-transform duration-1000" />
            </div>
          </button>

          {/* Secondary Button: 🌍 Think Before You Generate */}
          <button
            id="hero-secondary-btn"
            onClick={onThinkBeforeGenerate}
            className="group relative w-full sm:w-auto px-7 py-4 rounded-full glass-button-secondary text-emerald-950 font-bold text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span className="text-xl transform group-hover:rotate-45 transition-transform duration-500">
              🌍
            </span>
            <span>Think Before You Generate</span>
            <Leaf className="w-4 h-4 text-emerald-600 transform group-hover:rotate-45 group-hover:text-emerald-700 transition-all duration-300" />
          </button>

          {/* Presentation Mode Button */}
          {onStartPresentation && (
            <button
              id="hero-presentation-btn"
              onClick={onStartPresentation}
              className="group relative w-full sm:w-auto px-6 py-4 rounded-full bg-slate-900/90 hover:bg-slate-950 text-amber-300 border border-amber-400/40 font-bold text-base flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-slate-950/20"
            >
              <span className="text-lg">🎬</span>
              <span>Demo Presentation</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black uppercase">
                11 Steps
              </span>
            </button>
          )}

        </div>

      </div>

      {/* 5. Live Eco Preview Cards */}
      <div className="relative z-20 my-6 sm:my-8">
        <EcoPreviewCards />
      </div>

      {/* 6. Scroll Indicator: Animated Leaf pointing downward */}
      <div className="relative z-20 flex flex-col items-center justify-center pt-2 pb-2">
        <button
          id="scroll-to-ecosystem-btn"
          onClick={onScrollToEcosystem}
          className="group flex flex-col items-center gap-2 text-emerald-900/80 hover:text-emerald-950 transition-all cursor-pointer"
          aria-label="Scroll to Restore the Ecosystem"
        >
          {/* Animated leaf pointing downward */}
          <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-emerald-300/80 shadow-md shadow-emerald-950/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 animate-leaf-scroll">
            <Leaf className="w-5 h-5 text-emerald-600 group-hover:text-white transform rotate-180 group-hover:scale-110 transition-transform" />
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-emerald-900 group-hover:text-emerald-700 flex items-center gap-1.5">
            Scroll to Restore the Ecosystem
            <ArrowDown className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-y-0.5 transition-transform" />
          </span>
        </button>
      </div>

    </section>
  );
};
