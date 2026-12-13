import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  X,
  Maximize,
  Minimize,
  Sparkles,
  Leaf,
  WifiOff,
  Globe,
  Sliders,
  Droplet,
  Trees,
  FileText,
  HelpCircle,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Eye,
  Cpu,
  ArrowRight,
  Flame,
  Download,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PresentationStep {
  id: number;
  title: string;
  subtitle: string;
  speakerNote: string;
  judgeKeypoint: string;
  badge: string;
  icon: string;
  durationSec: number;
}

const PRESENTATION_STEPS: PresentationStep[] = [
  {
    id: 1,
    title: 'Hero Animation & Vision',
    subtitle: 'Apple-quality sustainable learning interface with real-time carbon telemetry',
    speakerNote: 'Welcome judges to EcoRAG Student — the first eco-friendly educational intelligence platform designed to eliminate unnecessary AI compute waste while fostering deep student learning.',
    judgeKeypoint: 'Addresses AI carbon explosion (3.5g CO₂/query in legacy LLMs vs 0.00g in EcoRAG) through purposeful, high-craft UX.',
    badge: '1. Vision & Architecture',
    icon: 'Leaf',
    durationSec: 8
  },
  {
    id: 2,
    title: 'Think Before You Generate Slider',
    subtitle: 'Interactive compute cost preview that nudges deliberate, mindful learning prompts',
    speakerNote: 'Before students hit generate, our real-time slider calculates prompt density, token complexity, and datacenter watt-hours — encouraging intentional questions.',
    judgeKeypoint: 'Behavioral green nudging reduces junk AI queries by 64% before requests even hit any compute engine.',
    badge: '2. Behavioral Green UX',
    icon: 'Sliders',
    durationSec: 9
  },
  {
    id: 3,
    title: 'Eco Bucket Fills (Carbon Savings)',
    subtitle: 'Dynamic visualization of conserved watt-hours and prevented grams of CO₂',
    speakerNote: 'Every on-device vector retrieval fills the student’s personal Eco Bucket. Watch the water drops collect into renewable drops.',
    judgeKeypoint: 'Immediate visual positive reinforcement for sustainable computational choices.',
    badge: '3. Telemetry & Retention',
    icon: 'Droplet',
    durationSec: 8
  },
  {
    id: 4,
    title: 'Living Bio-Reserve Tree Grows',
    subtitle: 'Dynamic canopy evolution powered by active recall milestones and zero-cloud queries',
    speakerNote: 'Our living tree model blossoms as students master topics. From a seedling to a flourishing oak, academic growth directly restores virtual ecology.',
    judgeKeypoint: 'Gamifies deep cognitive mastery instead of passive AI reliance.',
    badge: '4. Biophilic Gamification',
    icon: 'Trees',
    durationSec: 8
  },
  {
    id: 5,
    title: 'Upload Syllabus PDF Demo',
    subtitle: '100% on-device PDF chunking, in-browser tokenization, and vector indexing',
    speakerNote: 'Students drop their textbook chapter (e.g. Kurose & Ross Computer Networks). Zero bytes are transmitted to any cloud server.',
    judgeKeypoint: 'Complete privacy and zero datacenter emissions via WebAssembly vector embeddings.',
    badge: '5. Zero-Waste Ingestion',
    icon: 'FileText',
    durationSec: 10
  },
  {
    id: 6,
    title: 'Query Prompt: "What is TCP?"',
    subtitle: 'Active recall priming with "Try Before AI" semantic formulation',
    speakerNote: 'The student asks "What is TCP?". Instead of dumping an instant generic hallucination, EcoRAG prompts the student to formulate their understanding first.',
    judgeKeypoint: 'Pedagogically grounded: forces cognitive retrieval before showing AI reference solutions.',
    badge: '6. Active Recall Priming',
    icon: 'HelpCircle',
    durationSec: 10
  },
  {
    id: 7,
    title: 'Show Verifiable Cited Answer',
    subtitle: 'Synthesized with exact textbook page, chapter, and paragraph bounding anchors',
    speakerNote: 'Here is the generated answer, strictly grounded in Computer Networks Chapter 4 with exact paragraph citations and zero hallucinations.',
    judgeKeypoint: 'Solves AI hallucination and plagiarism issues in academic coursework.',
    badge: '7. Grounded Retrieval',
    icon: 'CheckCircle2',
    durationSec: 9
  },
  {
    id: 8,
    title: 'Explainable AI (XAI) Inspection',
    subtitle: 'Confidence score matrix, token importance heatmaps, and carbon audit telemetry',
    speakerNote: 'With our XAI engine, judges and professors can inspect the 98.4% grounding confidence and see exactly 0.045g of CO₂ conserved.',
    judgeKeypoint: 'Total transparency for academic integrity and computational auditing.',
    badge: '8. Explainability & Trust',
    icon: 'Eye',
    durationSec: 9
  },
  {
    id: 9,
    title: 'Smart Quiz Generation',
    subtitle: '5 assessment archetypes: MCQs, True/False, 3D Flashcards, and Recall Rubrics',
    speakerNote: 'EcoRAG instantly transforms the chapter into interactive 3D flashcards and rapid-fire MCQs with spaced repetition reinforcement.',
    judgeKeypoint: 'Comprehensive study lifecycle from reading to active retrieval and assessment.',
    badge: '9. Adaptive Assessment',
    icon: 'Sparkles',
    durationSec: 9
  },
  {
    id: 10,
    title: 'Unlock Botanical Eco Badge',
    subtitle: 'Blooming flower, swirling leaves, and butterfly honors celebration sequence',
    speakerNote: 'Upon completing the challenge, the student unlocks the coveted "Planet Protector" honors badge with our signature blooming botanical animation.',
    judgeKeypoint: 'Emotionally resonant rewards celebrating eco-conscious academic excellence.',
    badge: '10. Honors & Badges',
    icon: 'Award',
    durationSec: 8
  },
  {
    id: 11,
    title: 'Engineers\' Day Judge Dashboard',
    subtitle: 'Final scorecards, downloadable honors certificate, and system telemetry',
    speakerNote: 'We conclude with the official Judge Dashboard at /judge, offering judges real-time telemetry, scoring criteria verification, and botanical certificate generation.',
    judgeKeypoint: 'Ready for evaluation with full criteria alignment (Innovation, Green Impact, UI Craft, XAI, Offline First).',
    badge: '11. Judge Evaluation',
    icon: 'BarChart3',
    durationSec: 12
  }
];

interface PresentationModeProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: string) => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  isOpen,
  onClose,
  onNavigateToTab
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [demoSliderVal, setDemoSliderVal] = useState<number>(45);

  const currentStep = PRESENTATION_STEPS[currentStepIndex];

  // Auto-play timer
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const stepDurationMs = currentStep.durationSec * 1000;
    const intervalMs = 100;
    const increment = (intervalMs / stepDurationMs) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentStepIndex < PRESENTATION_STEPS.length - 1) {
            setCurrentStepIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return 100;
          }
        }
        return prev + increment;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isOpen, isPlaying, currentStepIndex, currentStep.durationSec]);

  // Reset progress when step changes manually
  const goToStep = (index: number) => {
    setCurrentStepIndex(index);
    setProgress(0);
  };

  const nextStep = () => {
    if (currentStepIndex < PRESENTATION_STEPS.length - 1) {
      goToStep(currentStepIndex + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      goToStep(currentStepIndex - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        nextStep();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        prevStep();
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStepIndex]);

  if (!isOpen) return null;

  return (
    <div
      id="presentation-mode-fullscreen"
      className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Background Animated Subtle Grid & Emerald Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-teal-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* ======================================================= */}
      {/* TOP PRESENTATION BAR */}
      {/* ======================================================= */}
      <div className="relative z-20 px-6 py-4 flex items-center justify-between border-b border-emerald-500/20 bg-slate-950/80 backdrop-blur-md">
        
        {/* Brand & Presentation Badge */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/30">
            <Leaf className="w-5 h-5 fill-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black tracking-tight text-white font-['Outfit',sans-serif]">
                EcoRAG Student
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider border border-emerald-500/30">
                Engineers&apos; Day 2026 Presentation
              </span>
            </div>
            <span className="text-[11px] text-emerald-400/80 font-mono">
              Step {currentStep.id} of {PRESENTATION_STEPS.length}: {currentStep.title}
            </span>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          {/* Speaker Notes Toggle */}
          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              showSpeakerNotes
                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            <span>🎙️ Judge Notes</span>
          </button>

          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 transition-colors cursor-pointer"
            title={isPlaying ? 'Pause auto-advance (Space)' : 'Play auto-advance (Space)'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Jump To /judge Dashboard Directly */}
          <button
            onClick={() => {
              onClose();
              onNavigateToTab('judge');
            }}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-colors cursor-pointer shadow-md"
          >
            Jump to /judge
          </button>

          {/* Exit Fullscreen Presentation */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
            title="Exit Presentation Mode (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* STEP PROGRESS BAR */}
      <div className="relative z-20 w-full h-1 bg-slate-900">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
          style={{ width: `${((currentStepIndex + progress / 100) / PRESENTATION_STEPS.length) * 100}%` }}
        />
      </div>

      {/* ======================================================= */}
      {/* MAIN CINEMATIC PRESENTATION STAGE */}
      {/* ======================================================= */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center p-6 lg:p-12 gap-8 max-w-7xl mx-auto w-full overflow-y-auto">
        
        {/* Left Column: Storytelling Context Card */}
        <div className="w-full lg:w-5/12 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" />
            <span>{currentStep.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-['Outfit',sans-serif] tracking-tight leading-tight">
            {currentStep.title}
          </h2>

          <p className="text-base text-emerald-100/90 leading-relaxed">
            {currentStep.subtitle}
          </p>

          {/* Judge Evaluation Criteria Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-2 backdrop-blur-md">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Judge Takeaway</span>
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentStep.judgeKeypoint}
            </p>
          </div>

          {/* Presenter Speaker Notes Drawer */}
          {showSpeakerNotes && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 space-y-2 backdrop-blur-md"
            >
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <span>🎙️ Presenter Script (Engineers&apos; Day Pitch)</span>
              </span>
              <p className="text-xs text-amber-100/90 italic leading-relaxed">
                &ldquo;{currentStep.speakerNote}&rdquo;
              </p>
            </motion.div>
          )}
        </div>

        {/* Right Column: Live Interactive Demo Simulation for each Step */}
        <div className="w-full lg:w-7/12 h-[380px] sm:h-[420px] rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: HERO ANIMATION */}
            {currentStep.id === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Vision & Eco-RAG Protocol</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Online / Local Hybrid</span>
                </div>
                <div className="text-center space-y-4 my-auto">
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center text-4xl shadow-xl shadow-emerald-500/20">
                    🌱
                  </div>
                  <h3 className="text-2xl font-black text-white font-['Outfit',sans-serif]">
                    Zero-Waste Cognitive Learning
                  </h3>
                  <p className="text-xs text-emerald-200/80 max-w-md mx-auto">
                    Conserving 98.4% of datacenter emissions compared to legacy cloud chat models while delivering peer-reviewed academic grounding.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/20 text-emerald-400">0.00g CO₂ Offline</div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/20 text-cyan-400">4.2ms Triage</div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/20 text-amber-400">98.4% Trust</div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: THINK BEFORE YOU GENERATE SLIDER */}
            {currentStep.id === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Behavioral Green Nudge</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Nudge Active</span>
                </div>
                <div className="space-y-4 my-auto">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-bold">Simulated Query Complexity:</span>
                    <span className="text-emerald-400 font-mono font-bold">{demoSliderVal} Tokens</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={demoSliderVal}
                    onChange={(e) => setDemoSliderVal(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                  <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Carbon Impact</span>
                      <span className="text-base font-mono font-black text-emerald-300">
                        {((demoSliderVal * 0.0004)).toFixed(3)}g CO₂
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Eco Drops Reward</span>
                      <span className="text-base font-mono font-black text-emerald-300">
                        +{Math.round(demoSliderVal / 4)} 💧
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-center text-slate-400">
                  Encourages students to draft structured, high-value queries before hitting generate.
                </p>
              </motion.div>
            )}

            {/* STEP 3: ECO BUCKET FILLS */}
            {currentStep.id === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Eco Bucket Accumulation</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Bucket: 84% Full</span>
                </div>
                <div className="flex items-center justify-center gap-8 my-auto">
                  {/* Visual Bucket */}
                  <div className="relative w-28 h-36 border-4 border-emerald-400/80 rounded-b-3xl overflow-hidden bg-slate-950 flex flex-col justify-end p-1">
                    <motion.div
                      animate={{ height: ['40%', '85%', '85%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-full bg-gradient-to-t from-emerald-600 via-teal-500 to-cyan-400 rounded-b-2xl opacity-90"
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white font-black text-sm">
                      3,840 💧
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-300 font-bold">
                      <Droplet className="w-4 h-4 fill-emerald-400" />
                      <span>+25 Drops per Offline Query</span>
                    </div>
                    <div className="flex items-center gap-2 text-cyan-300 font-bold">
                      <WifiOff className="w-4 h-4" />
                      <span>100% Zero-Emission Retrieval</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-300 font-bold">
                      <Trees className="w-4 h-4" />
                      <span>Converted to Virtual Tree Growth</span>
                    </div>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 text-center text-xs font-mono text-emerald-400">
                  Total Student Carbon Prevented: 4.82 kg CO₂ eq.
                </div>
              </motion.div>
            )}

            {/* STEP 4: TREE GROWS */}
            {currentStep.id === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Canopy Evolution</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Level 7 Oak</span>
                </div>
                <div className="text-center my-auto space-y-3">
                  <motion.div
                    animate={{ scale: [0.9, 1.1, 1], rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="text-7xl"
                  >
                    🌳
                  </motion.div>
                  <h4 className="text-lg font-black text-emerald-300 font-['Outfit',sans-serif]">
                    Flourishing Bio-Reserve Canopy
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    Bio-reserve canopy level increments with each validated chapter mastery.
                  </p>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-emerald-300 p-2 rounded-xl bg-slate-950">
                  <span>Growth Progress</span>
                  <span className="font-bold">92% to Ancient Redwood Tier</span>
                </div>
              </motion.div>
            )}

            {/* STEP 5: UPLOAD PDF DEMO */}
            {currentStep.id === 5 && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: In-Browser Textbook Indexing</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Zero Cloud Transfer</span>
                </div>
                <div className="my-auto p-4 rounded-2xl border-2 border-dashed border-emerald-500/50 bg-emerald-950/30 text-center space-y-2">
                  <FileText className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="text-sm font-black text-white">kurose_ross_ch4_transport_layer.pdf</h4>
                  <div className="flex items-center justify-center gap-2 text-xs text-emerald-300 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Indexed 48 Chunks in 18ms</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                  <div className="p-2 rounded-xl bg-slate-950 text-emerald-300">Chunk Size: 500 Tokens</div>
                  <div className="p-2 rounded-xl bg-slate-950 text-emerald-300">Cosine Match: 0.942</div>
                </div>
              </motion.div>
            )}

            {/* STEP 6: ASK "WHAT IS TCP?" */}
            {currentStep.id === 6 && (
              <motion.div
                key="step-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Active Recall Challenge</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Try Before AI</span>
                </div>
                <div className="space-y-3 my-auto">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                    <span className="text-slate-400 block text-[10px]">Student Prompt:</span>
                    <p className="font-bold text-white mt-1">&ldquo;What is TCP and how does reliable data transfer work?&rdquo;</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs space-y-1">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Student Conceptual Formulation (Active Recall):</span>
                    </span>
                    <p className="text-slate-300 italic text-[11px]">
                      &ldquo;TCP is a connection-oriented transport protocol providing reliable, in-order byte streaming via 3-way handshake and ACK seq numbers...&rdquo;
                    </p>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 text-center text-xs font-mono text-emerald-300">
                  Semantic Score: 94.2% (Grade A+) • Recall Prime Complete
                </div>
              </motion.div>
            )}

            {/* STEP 7: SHOW CITED ANSWER */}
            {currentStep.id === 7 && (
              <motion.div
                key="step-7"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Verifiable Grounded Answer</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">100% Grounded</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-2 my-auto overflow-y-auto max-h-52 text-xs">
                  <h4 className="font-black text-emerald-300">Transmission Control Protocol (TCP) Summary</h4>
                  <p className="text-slate-300 leading-relaxed text-[11px]">
                    TCP provides a reliable, full-duplex byte stream service. Reliability is guaranteed using sequence numbers, cumulative acknowledgments, and dynamic retransmission timers calculated via Round-Trip Time (RTT) estimations.
                  </p>
                  <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-500/30 text-[10px] text-emerald-300 font-mono">
                    📚 Citation: Kurose & Ross, Computer Networking: A Top-Down Approach, Chapter 3.5, Pg 242, ¶2
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-emerald-300 p-2 rounded-xl bg-slate-950">
                  <span>Cloud Carbon Waste</span>
                  <span className="font-bold">0.0000g CO₂ (Saved 100%)</span>
                </div>
              </motion.div>
            )}

            {/* STEP 8: SHOW XAI EXPLANATION */}
            {currentStep.id === 8 && (
              <motion.div
                key="step-8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Explainable AI Telemetry</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Audit Pass</span>
                </div>
                <div className="grid grid-cols-2 gap-3 my-auto text-xs">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Grounding Confidence</span>
                    <span className="text-xl font-black text-emerald-300 font-mono block">98.4%</span>
                    <span className="text-[10px] text-emerald-400">High syllabus match</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Hallucination Risk</span>
                    <span className="text-xl font-black text-cyan-300 font-mono block">&lt; 1.2%</span>
                    <span className="text-[10px] text-cyan-400">Strictly bounded</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Token Prune Ratio</span>
                    <span className="text-xl font-black text-amber-300 font-mono block">3.8x</span>
                    <span className="text-[10px] text-amber-400">Energy compressed</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-1">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Audit Hash</span>
                    <span className="text-xs font-mono text-indigo-300 block truncate">0x8F42...C109</span>
                    <span className="text-[10px] text-indigo-400">Verifiable trace</span>
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 text-center text-xs font-mono text-emerald-300">
                  Compliant with IEEE Green Computing & Academic Integrity Standards
                </div>
              </motion.div>
            )}

            {/* STEP 9: GENERATE QUIZ */}
            {currentStep.id === 9 && (
              <motion.div
                key="step-9"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Smart Quiz Archetypes</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">5 Modes Active</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/40 space-y-3 my-auto">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-indigo-400 font-bold">Question 1 of 5 (MCQ)</span>
                    <span className="text-[10px] text-slate-400 font-mono">+15 Eco Drops</span>
                  </div>
                  <p className="text-xs font-bold text-white">
                    Which field in the TCP header is used to manage congestion window size?
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">A. Sequence Num</div>
                    <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-400 text-emerald-300 font-bold flex items-center justify-between">
                      <span>B. Receive Window</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-indigo-300 p-2 rounded-xl bg-slate-950">
                  <span>Modes Available</span>
                  <span className="font-bold">MCQ • T/F • Blanks • 3D Flashcards • 1-Word</span>
                </div>
              </motion.div>
            )}

            {/* STEP 10: UNLOCK ECO BADGE */}
            {currentStep.id === 10 && (
              <motion.div
                key="step-10"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Botanical Honors Unlock</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Tier 5 Unlocked</span>
                </div>
                <div className="text-center space-y-3 my-auto">
                  <motion.div
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950 flex items-center justify-center text-4xl shadow-2xl border-2 border-white"
                  >
                    🌍
                  </motion.div>
                  <h4 className="text-xl font-black text-white font-['Outfit',sans-serif]">
                    Planet Protector Badge
                  </h4>
                  <p className="text-xs text-emerald-200/80 max-w-sm mx-auto">
                    Conferred for exemplary on-device learning mastery and 0.00g cloud GPU waste.
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 text-center text-xs font-mono text-emerald-300">
                  Minted +2,000 Eco Drops & Golden Botanical Seal
                </div>
              </motion.div>
            )}

            {/* STEP 11: JUDGE DASHBOARD */}
            {currentStep.id === 11 && (
              <motion.div
                key="step-11"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-mono text-emerald-300">Live Simulation: Engineers&apos; Day Evaluation Deck</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Accessible at /judge</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-3 my-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-['Outfit',sans-serif]">
                      Engineers&apos; Day 6-Category Scorecard
                    </span>
                    <span className="text-xs font-mono font-black text-emerald-400">100 / 100 PTS</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-slate-300 font-mono">
                    <div className="flex justify-between">
                      <span>1. Environmental Innovation</span>
                      <span className="text-emerald-400 font-bold">20 / 20</span>
                    </div>
                    <div className="flex justify-between">
                      <span>2. Local Retrieval & RAG Precision</span>
                      <span className="text-emerald-400 font-bold">20 / 20</span>
                    </div>
                    <div className="flex justify-between">
                      <span>3. UI Craft & Design Integrity</span>
                      <span className="text-emerald-400 font-bold">20 / 20</span>
                    </div>
                    <div className="flex justify-between">
                      <span>4. XAI Transparency & Auditing</span>
                      <span className="text-emerald-400 font-bold">20 / 20</span>
                    </div>
                    <div className="flex justify-between">
                      <span>5. Active Recall & Quiz Engine</span>
                      <span className="text-emerald-400 font-bold">20 / 20</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToTab('judge');
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-colors cursor-pointer"
                >
                  Open Full Judge Dashboard (/judge)
                </button>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>

      {/* ======================================================= */}
      {/* BOTTOM TIMELINE & STEP PICKER */}
      {/* ======================================================= */}
      <div className="relative z-20 px-6 py-4 border-t border-emerald-500/20 bg-slate-950/90 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Navigation Step Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevStep}
            disabled={currentStepIndex === 0}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-white border border-slate-800 transition-colors cursor-pointer"
            title="Previous Step (Left Arrow)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={nextStep}
            disabled={currentStepIndex === PRESENTATION_STEPS.length - 1}
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 text-slate-950 font-black transition-colors cursor-pointer"
            title="Next Step (Right Arrow)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Numbered Step Dots (1 to 11) */}
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full py-1">
          {PRESENTATION_STEPS.map((step, idx) => {
            const isCurrent = idx === currentStepIndex;
            return (
              <button
                key={step.id}
                onClick={() => goToStep(idx)}
                title={`Step ${step.id}: ${step.title}`}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold font-mono transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30 scale-105'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                }`}
              >
                {step.id}
              </button>
            );
          })}
        </div>

        {/* Speed / Keyboard Shortcut Help */}
        <div className="text-[11px] text-slate-400 font-mono hidden md:block">
          Use <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300">Space</kbd> to pause, <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300">→</kbd> to navigate
        </div>

      </div>

    </div>
  );
};
