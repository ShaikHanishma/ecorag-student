import React from 'react';
import { Leaf, Heart, Globe, Shield, Sparkles, Trees } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
  onOpenThinkModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onTabChange, onOpenThinkModal }) => {
  return (
    <footer id="main-footer" className="relative border-t border-emerald-100 bg-white/95 pt-12 pb-8 px-4 sm:px-6 lg:px-8 text-slate-600">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-sm">
                <Leaf className="w-5 h-5 transform -rotate-12" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                EcoRAG <span className="text-emerald-600">Student</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
              Designed with precision for students who value high academic rigor and environmental sustainability. Learn deeper with optimized, zero-waste AI architectures.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
              <Trees className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Green Energy Powered Framework</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Study Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onTabChange('offline-study')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  Offline Study Packs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('online-study')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  Online Eco-RAG Engine
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('architecture')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer text-emerald-700 font-semibold flex items-center gap-1"
                >
                  <span>Flow Architecture</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">Pipeline</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('quiz')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  Sustainable Knowledge Quizzes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('achievements')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  Canopy Achievements
                </button>
              </li>
            </ul>
          </div>

          {/* Eco Principles */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Responsible AI
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenThinkModal}
                  className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1.5 font-medium text-emerald-700"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Think Before You Generate
                </button>
              </li>
              <li>
                <span className="text-slate-400">Local Vector Cache Standard</span>
              </li>
              <li>
                <span className="text-slate-400">Carbon Telemetry Protocol</span>
              </li>
              <li>
                <span className="text-slate-400">Student Bio-Reserve Initiative</span>
              </li>
              <li className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => onTabChange('judge')}
                  className="hover:text-emerald-700 transition-colors cursor-pointer flex items-center gap-1.5 font-bold text-slate-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/80 text-[11px]"
                >
                  <span>⚖️ Engineers&apos; Day /judge Dashboard</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-100/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} EcoRAG Student. Built for Sustainable Intelligence.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              White + Emerald Nature Design System
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
