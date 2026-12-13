import React from 'react';
import { X, Sparkles, Zap, Leaf, CheckCircle, Database, ShieldAlert, Cpu, HeartHandshake } from 'lucide-react';

interface ThinkBeforeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartLearning: () => void;
}

export const ThinkBeforeModal: React.FC<ThinkBeforeModalProps> = ({
  isOpen,
  onClose,
  onStartLearning,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-emerald-950/40 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div 
        id="think-before-modal"
        className="relative w-full max-w-2xl rounded-3xl glass-panel bg-white/95 border border-white/90 p-6 sm:p-8 shadow-2xl shadow-emerald-950/20 z-10 animate-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          id="close-think-modal-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
            <Leaf className="w-6 h-6 transform -rotate-12" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Responsible AI Charter
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
              Think Before You Generate
            </h2>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Every generative AI query consumes compute cycles and water cooling. EcoRAG Student is designed to empower students to learn deeply while minimizing carbon footprints through smart RAG and local retrieval.
        </p>

        {/* 3 Core Principles */}
        <div className="space-y-3 mb-6">
          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-500 text-white shrink-0 mt-0.5">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
                1. Local Indexed Retrieval First
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Always review verified local notes and cached knowledge bases before spinning up cloud generative tokens.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-teal-600 text-white shrink-0 mt-0.5">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-teal-950">
                2. Concise & Precise Prompting
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Targeted questions use 70% fewer inference tokens and produce higher-accuracy study synthesis.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-700 text-white shrink-0 mt-0.5">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
                3. Active Human Recall
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Use AI as a study sparring partner rather than a passive answer generator to build lasting biological memory.
              </p>
            </div>
          </div>
        </div>

        {/* Environmental Impact Comparison */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white mb-6">
          <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-2">
            <span>Energy Impact Comparison</span>
            <span className="text-emerald-400">85% Compute Reduction</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Traditional LLM Query</span>
              <span className="text-base font-bold text-rose-400 font-mono">~0.15g CO₂</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-600/40">
              <span className="text-[11px] text-emerald-300 block">EcoRAG Smart Route</span>
              <span className="text-base font-bold text-emerald-400 font-mono">~0.02g CO₂</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            id="modal-start-learning-btn"
            onClick={() => {
              onClose();
              onStartLearning();
            }}
            className="w-full sm:flex-1 py-3 px-5 rounded-2xl glass-button-primary text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-emerald-600/30 hover:scale-[1.02] transition-all"
          >
            <Leaf className="w-4 h-4" />
            <span>I Pledge to Learn Responsibly</span>
          </button>
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="w-full sm:w-auto py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
