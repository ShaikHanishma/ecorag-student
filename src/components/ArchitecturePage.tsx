import React, { useState } from 'react';
import {
  Cpu,
  Server,
  Zap,
  Globe,
  WifiOff,
  HelpCircle,
  Eye,
  CheckCircle2,
  Sparkles,
  ArrowDown,
  Layers,
  Activity,
  ShieldCheck,
  Leaf,
  ChevronRight,
  Maximize2,
  Info,
  Radio,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type PipelineNodeId = 'student' | 'eco-router' | 'offline-rag' | 'online-study' | 'quiz-engine' | 'xai-engine' | 'ecorag-response';

export interface ArchitectureNode {
  id: PipelineNodeId;
  name: string;
  category: 'Input' | 'Orchestrator' | 'Processing Engines' | 'Output';
  subtitle: string;
  badge: string;
  icon: string;
  colorScheme: 'emerald' | 'cyan' | 'teal' | 'amber' | 'indigo' | 'emerald-dark';
  carbonImpact: string;
  latency: string;
  description: string;
  specs: { label: string; value: string }[];
  codeSnippet?: string;
  diagramRole: string;
}

const PIPELINE_NODES: Record<PipelineNodeId, ArchitectureNode> = {
  'student': {
    id: 'student',
    name: 'Student Learner',
    category: 'Input',
    subtitle: 'Human cognitive query & active recall prompt',
    badge: 'Intent Trigger',
    icon: 'User',
    colorScheme: 'emerald',
    carbonImpact: '0.00g CO₂',
    latency: '0 ms',
    description: 'The student initiates a concept query, homework question, or syllabus challenge. Before generating answers, the student is prompted with "Try Before AI" to prime active cognitive recall and minimize unnecessary cloud queries.',
    specs: [
      { label: 'Query Format', value: 'Natural Language & PDF Attachment' },
      { label: 'Client Environment', value: 'Edge Browser / Local Sandbox' },
      { label: 'Carbon Guard', value: 'Pre-flight Carbon Impact Preview' }
    ],
    codeSnippet: `// 1. Student Intent Event
const studentQuery = {
  prompt: "Explain sliding window protocol in TCP",
  syllabusContext: "Computer Networks Chapter 4",
  uploadedPdf: "kurose_ross_ch4.pdf",
  mode: "TryBeforeAI"
};`,
    diagramRole: 'Query Ingestion & Active Recall Priming'
  },
  'eco-router': {
    id: 'eco-router',
    name: 'Eco Router',
    category: 'Orchestrator',
    subtitle: 'Semantic complexity & carbon-aware triage engine',
    badge: 'Smart Traffic Controller',
    icon: 'Cpu',
    colorScheme: 'amber',
    carbonImpact: '< 0.001g CO₂ (Local Classifier)',
    latency: '4.2 ms',
    description: 'Evaluates query complexity, local vector index coverage, and connectivity state in 4.2ms. Decides whether to route locally to the zero-waste Offline PDF RAG engine or dispatch a compressed token payload to the Online Eco-RAG cloud hub.',
    specs: [
      { label: 'Routing Heuristic', value: 'Semantic Cosine Match > 0.82' },
      { label: 'Triage Latency', value: '< 5ms Edge TF-IDF & Embeddings' },
      { label: 'Routing Decisions', value: 'Offline (82%) / Online Hub (18%)' }
    ],
    codeSnippet: `// 2. Eco-Routing Decision Matrix
function routeQuery(query, vectorStore) {
  const localSim = vectorStore.search(query.embedding);
  if (localSim.score >= 0.82 || !navigator.onLine) {
    return { target: 'OFFLINE_RAG', co2: 0.0, tier: 'Zero-Emission' };
  }
  return { target: 'ONLINE_ECO_RAG', co2: 0.04, tier: 'Green Cloud' };
}`,
    diagramRole: 'Carbon Decision & Path Classification'
  },
  'offline-rag': {
    id: 'offline-rag',
    name: 'Offline PDF RAG',
    category: 'Processing Engines',
    subtitle: 'Client-side vector search with zero cloud emissions',
    badge: '0.00g CO₂ • Zero Cloud',
    icon: 'WifiOff',
    colorScheme: 'emerald',
    carbonImpact: '0.000g CO₂ (100% On-Device)',
    latency: '18 ms',
    description: 'Processes uploaded syllabus textbooks locally using in-browser tokenization, MiniLM vector indexing, and cosine similarity. Synthesizes answers strictly with verified textbook citations without sending a single byte to external data centers.',
    specs: [
      { label: 'Vector Storage', value: 'IndexedDB / In-Memory HNSW' },
      { label: 'Chunking Strategy', value: '500-token semantic sliding chunks' },
      { label: 'Privacy & Carbon', value: '100% Offline, Zero Cloud Telemetry' }
    ],
    codeSnippet: `// 3. Local In-Memory Retrieval
const chunks = localVectorDB.query({
  vector: embedLocally(query.text),
  topK: 3,
  minScore: 0.80
});
const response = synthesizeOffline(chunks, query.text);`,
    diagramRole: 'Client-Side Vector Search'
  },
  'online-study': {
    id: 'online-study',
    name: 'Online Study Hub',
    category: 'Processing Engines',
    subtitle: 'High-efficiency compressed cloud Eco-RAG',
    badge: 'Eco-Optimized Cloud',
    icon: 'Globe',
    colorScheme: 'cyan',
    carbonImpact: '0.041g CO₂ (72% below standard)',
    latency: '340 ms',
    description: 'When local textbooks lack coverage, the Eco Router dispatches an ultra-compressed query to the Online Eco-RAG engine. Employs prompt pruning, cached embeddings, and green datacenter routing to reduce carbon footprint by 72%.',
    specs: [
      { label: 'Model Pipeline', value: 'Gemini 2.5 Flash with Eco Compression' },
      { label: 'Compression Ratio', value: '3.8x Token Pruning & Distillation' },
      { label: 'Green Routing', value: 'Dispatched to 100% Renewable Regions' }
    ],
    codeSnippet: `// 4. Compressed Cloud Eco-RAG
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({
    message: compressPrompt(query.text),
    ecoMode: true,
    citationsRequired: true
  })
});`,
    diagramRole: 'Compressed Cloud Retrieval'
  },
  'quiz-engine': {
    id: 'quiz-engine',
    name: 'Quiz & Recall Engine',
    category: 'Processing Engines',
    subtitle: 'Active learning, MCQs, and 3D flashcards',
    badge: 'Cognitive Reinforcement',
    icon: 'HelpCircle',
    colorScheme: 'indigo',
    carbonImpact: '0.002g CO₂',
    latency: '24 ms',
    description: 'Transforms syllabus chapters into 5 interactive quiz archetypes (MCQ, True/False, Fill in Blanks, 3D Flashcards, One Word). Tracks active recall accuracy, study streaks, and calculates learning growth progression.',
    specs: [
      { label: 'Assessment Modes', value: 'MCQ, T/F, Blanks, Flashcards, One Word' },
      { label: 'Recall Algorithm', value: 'Spaced Repetition SM-2 Modified' },
      { label: 'Gamification', value: 'Tree Growth & Eco Drops Minting' }
    ],
    codeSnippet: `// 5. Active Recall Evaluator
const evaluation = evaluateRecall({
  studentAnswer: input,
  modelAnswer: chapter.rubric,
  semanticWeights: { keywords: 0.4, logic: 0.6 }
});`,
    diagramRole: 'Assessment & Cognitive Scoring'
  },
  'xai-engine': {
    id: 'xai-engine',
    name: 'XAI Engine',
    category: 'Processing Engines',
    subtitle: 'Explainable AI, confidence scoring, & trust telemetry',
    badge: 'Transparent & Verifiable',
    icon: 'Eye',
    colorScheme: 'teal',
    carbonImpact: '0.005g CO₂',
    latency: '32 ms',
    description: 'Inspects retrieval artifacts and computes token-level confidence scores, exact textbook citations with bounding page anchors, and carbon expenditure telemetry for total educational transparency.',
    specs: [
      { label: 'Confidence Metric', value: 'Grounding Verification Score (0-100%)' },
      { label: 'Citation Anchoring', value: 'Chapter, Page, & Exact Paragraph' },
      { label: 'Carbon Telemetry', value: 'Precise Grams CO₂ Saved per query' }
    ],
    codeSnippet: `// 6. Explainable AI Telemetry
const telemetry = {
  confidence: 0.942,
  verifiedCitations: ["Ch. 4, Pg. 182, ¶3"],
  carbonSavedGrams: 0.045,
  hallucinationRisk: "Very Low (<1.2%)"
};`,
    diagramRole: 'Trust & Telemetry Verification'
  },
  'ecorag-response': {
    id: 'ecorag-response',
    name: 'EcoRAG Response',
    category: 'Output',
    subtitle: 'Verified answer with textbook citations & carbon stats',
    badge: 'Final Delivered Synthesis',
    icon: 'CheckCircle2',
    colorScheme: 'emerald-dark',
    carbonImpact: 'Net Negative via Carbon Drops',
    latency: 'Real-Time Streaming',
    description: 'The final, fully grounded educational synthesis delivered to the student. Features collapsible source citations, concept highlight cards, carbon savings tally (+15 Eco Drops), and seamless one-click export to study notes.',
    specs: [
      { label: 'UI Layout', value: 'Apple-quality Glassmorphism with Markdown' },
      { label: 'Actionable Artifacts', value: 'Flashcard Save, Eco Drop Minting' },
      { label: 'Verification', value: '100% Peer-Groundable Reference Links' }
    ],
    codeSnippet: `// 7. Rendered Response Artifact
return (
  <EcoAnswerCard
    synthesis={cleanMarkdown}
    citations={verifiedSources}
    carbonDropsEarned={+15}
    confidenceScore="98.4%"
  />
);`,
    diagramRole: 'End-User Delivery & Minting'
  }
};

export const ArchitecturePage: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<PipelineNodeId>('eco-router');
  const [activePipelineBranch, setActivePipelineBranch] = useState<'all' | 'offline' | 'online' | 'quiz' | 'xai'>('all');
  const [simulationSpeed, setSimulationSpeed] = useState<'normal' | 'fast'>('normal');

  const selectedNode = PIPELINE_NODES[selectedNodeId];

  return (
    <div id="architecture-pipeline-page" className="space-y-12 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ======================================================= */}
      {/* 1. HEADER & CONTROL BAR */}
      {/* ======================================================= */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-emerald-100 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300/80 text-emerald-900 text-xs font-black shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Step 11: Interactive System Architecture & Eco-Routing Flow</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700 font-semibold">Real-Time Data Pipeline</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
            EcoRAG <span className="text-emerald-600">Pipeline Architecture</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Explore the multi-tiered architecture that orchestrates zero-waste learning. Animated glowing leaves illustrate real-time query traversal from <strong>Student Intent</strong> through the <strong>Eco Router</strong>, processing engines, and final <strong>EcoRAG Response</strong>.
          </p>
        </div>

        {/* Pipeline Filtering Controls */}
        <div className="flex flex-wrap items-center gap-2 bg-white/90 p-2 rounded-2xl border border-emerald-200 shadow-sm shrink-0">
          <span className="text-[11px] font-bold text-slate-500 uppercase px-2">Path Highlight:</span>
          {(['all', 'offline', 'online', 'quiz', 'xai'] as const).map((branch) => (
            <button
              key={branch}
              onClick={() => setActivePipelineBranch(branch)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize transition-all cursor-pointer ${
                activePipelineBranch === branch
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50/60 hover:bg-emerald-100/80 text-slate-700'
              }`}
            >
              {branch === 'all' ? 'Full Pipeline' : branch}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================= */}
      {/* 2. INTERACTIVE SVG FLOW DIAGRAM WITH GLOWING LEAVES */}
      {/* ======================================================= */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-slate-950 via-[#071d16] to-slate-950 border-2 border-emerald-500/30 text-white shadow-2xl relative overflow-hidden">
        
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b9810f_1px,transparent_1px),linear-gradient(to_bottom,#10b9810f_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

        {/* Animated Background Glowing Aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Indicator */}
        <div className="flex items-center justify-between relative z-10 mb-8 pb-4 border-b border-emerald-500/20">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider text-emerald-300">
              Live Pipeline Stream • 2.4k Queries / Day Processed with 0.00g Waste
            </span>
          </div>
          <div className="text-[11px] text-emerald-200/60 font-mono">
            Click any block to inspect deep engineering telemetry
          </div>
        </div>

        {/* DIAGRAM FLOW CONTAINER */}
        <div className="relative z-10 max-w-5xl mx-auto space-y-10">

          {/* LEVEL 1: STUDENT INPUT */}
          <div className="flex justify-center">
            <div
              id="node-student"
              onClick={() => setSelectedNodeId('student')}
              className={`w-full max-w-md p-5 rounded-2xl border transition-all cursor-pointer text-center relative group backdrop-blur-md ${
                selectedNodeId === 'student'
                  ? 'bg-emerald-900/60 border-emerald-400 shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-400'
                  : 'bg-slate-900/80 hover:bg-emerald-950/60 border-emerald-500/40 hover:border-emerald-400'
              }`}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase mb-2">
                <span>👤 Human Learner Input</span>
              </div>
              <h3 className="text-lg font-black text-white font-['Outfit',sans-serif] flex items-center justify-center gap-2">
                <span>Student Learner</span>
                <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">Input</span>
              </h3>
              <p className="text-xs text-emerald-200/80 mt-1">
                Active recall prompt & syllabus context formulation ("Try Before AI")
              </p>
            </div>
          </div>

          {/* CONNECTOR 1: STUDENT -> ECO ROUTER (Animated Glowing Leaves) */}
          <div className="relative h-12 flex justify-center items-center">
            <div className="w-0.5 h-full bg-emerald-500/30 relative">
              {/* Swirling glowing leaves traveling down */}
              <motion.div
                animate={{ y: [0, 48], opacity: [0, 1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 text-emerald-300 drop-shadow-[0_0_8px_#34d399]"
              >
                🍃
              </motion.div>
            </div>
            <span className="absolute text-[10px] font-mono text-emerald-400 bg-slate-950 px-2 py-0.5 rounded border border-emerald-500/30">
              Query Token Stream
            </span>
          </div>

          {/* LEVEL 2: ECO ROUTER (CENTRAL DISPATCHER) */}
          <div className="flex justify-center">
            <div
              id="node-eco-router"
              onClick={() => setSelectedNodeId('eco-router')}
              className={`w-full max-w-lg p-6 rounded-3xl border transition-all cursor-pointer text-center relative group backdrop-blur-md ${
                selectedNodeId === 'eco-router'
                  ? 'bg-amber-950/70 border-amber-400 shadow-xl shadow-amber-500/30 ring-2 ring-amber-400'
                  : 'bg-slate-900/90 hover:bg-amber-950/40 border-amber-500/40 hover:border-amber-400'
              }`}
            >
              {/* Pulsing Core Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[11px] font-black uppercase mb-2">
                <Cpu className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                <span>Central Orchestrator • 4.2ms Latency</span>
              </div>
              <h3 className="text-2xl font-black text-white font-['Outfit',sans-serif] flex items-center justify-center gap-2">
                <span>Eco Router</span>
                <span className="text-xs px-2 py-0.5 rounded bg-amber-500/30 text-amber-200 font-mono">Triage Engine</span>
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/80 mt-1 max-w-md mx-auto">
                Evaluates query semantic complexity, vector index cache coverage, and connectivity state to route to the lowest-emission engine.
              </p>

              {/* Status Chips */}
              <div className="flex items-center justify-center gap-3 mt-4 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                  82% Offline Route
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                  18% Online Cloud
                </span>
              </div>
            </div>
          </div>

          {/* CONNECTOR 2: MULTI-PATH SPLIT SVG WITH FLOWING LEAVES */}
          <div className="relative h-16 sm:h-20 w-full max-w-4xl mx-auto flex items-center justify-center">
            {/* SVG Connecting Branch Lines */}
            <svg className="w-full h-full" viewBox="0 0 800 80" fill="none">
              <path d="M400 0 L400 30 L100 30 L100 80" stroke="rgba(52, 211, 153, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M400 0 L400 30 L300 30 L300 80" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M400 0 L400 30 L500 30 L500 80" stroke="rgba(129, 140, 248, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M400 0 L400 30 L700 30 L700 80" stroke="rgba(45, 212, 191, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
            </svg>

            {/* Glowing Leaves Traveling along branches */}
            <motion.div
              animate={{
                x: [-150, -280],
                y: [-20, 25],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute text-emerald-400 drop-shadow-[0_0_8px_#34d399]"
            >
              🍃
            </motion.div>

            <motion.div
              animate={{
                x: [-20, -90],
                y: [-20, 25],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute text-cyan-400 drop-shadow-[0_0_8px_#38bdf8]"
            >
              🌿
            </motion.div>

            <motion.div
              animate={{
                x: [20, 90],
                y: [-20, 25],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="absolute text-indigo-400 drop-shadow-[0_0_8px_#818cf8]"
            >
              🍃
            </motion.div>

            <motion.div
              animate={{
                x: [150, 280],
                y: [-20, 25],
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute text-teal-400 drop-shadow-[0_0_8px_#2dd4bf]"
            >
              🌿
            </motion.div>
          </div>

          {/* LEVEL 3: 4 PARALLEL PROCESSING ENGINES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Offline PDF RAG */}
            <div
              id="node-offline-rag"
              onClick={() => setSelectedNodeId('offline-rag')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md flex flex-col justify-between ${
                selectedNodeId === 'offline-rag'
                  ? 'bg-emerald-950/80 border-emerald-400 shadow-xl shadow-emerald-500/20 ring-2 ring-emerald-400'
                  : 'bg-slate-900/80 hover:bg-emerald-950/40 border-emerald-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                    <WifiOff className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                    0.00g CO₂
                  </span>
                </div>
                <h4 className="text-base font-black text-white font-['Outfit',sans-serif]">Offline PDF RAG</h4>
                <p className="text-xs text-emerald-200/80 mt-1 line-clamp-2">
                  100% on-device vector search and in-browser textbook citation synthesis.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-500/20 text-[11px] font-mono text-emerald-300 flex justify-between">
                <span>Latency</span>
                <span className="font-bold">18 ms</span>
              </div>
            </div>

            {/* 2. Online Study Hub */}
            <div
              id="node-online-study"
              onClick={() => setSelectedNodeId('online-study')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md flex flex-col justify-between ${
                selectedNodeId === 'online-study'
                  ? 'bg-cyan-950/80 border-cyan-400 shadow-xl shadow-cyan-500/20 ring-2 ring-cyan-400'
                  : 'bg-slate-900/80 hover:bg-cyan-950/40 border-cyan-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                    Eco-Cloud
                  </span>
                </div>
                <h4 className="text-base font-black text-white font-['Outfit',sans-serif]">Online Study Hub</h4>
                <p className="text-xs text-cyan-200/80 mt-1 line-clamp-2">
                  Compressed prompt dispatch to 100% renewable green datacenters.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-cyan-500/20 text-[11px] font-mono text-cyan-300 flex justify-between">
                <span>Token Savings</span>
                <span className="font-bold">72% Pruned</span>
              </div>
            </div>

            {/* 3. Quiz Engine */}
            <div
              id="node-quiz-engine"
              onClick={() => setSelectedNodeId('quiz-engine')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md flex flex-col justify-between ${
                selectedNodeId === 'quiz-engine'
                  ? 'bg-indigo-950/80 border-indigo-400 shadow-xl shadow-indigo-500/20 ring-2 ring-indigo-400'
                  : 'bg-slate-900/80 hover:bg-indigo-950/40 border-indigo-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                    <HelpCircle className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                    Active Recall
                  </span>
                </div>
                <h4 className="text-base font-black text-white font-['Outfit',sans-serif]">Quiz & Recall</h4>
                <p className="text-xs text-indigo-200/80 mt-1 line-clamp-2">
                  MCQ, 3D flashcards, and semantic scoring for high-yield retention.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-indigo-500/20 text-[11px] font-mono text-indigo-300 flex justify-between">
                <span>Modes</span>
                <span className="font-bold">5 Archetypes</span>
              </div>
            </div>

            {/* 4. XAI Engine */}
            <div
              id="node-xai-engine"
              onClick={() => setSelectedNodeId('xai-engine')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer backdrop-blur-md flex flex-col justify-between ${
                selectedNodeId === 'xai-engine'
                  ? 'bg-teal-950/80 border-teal-400 shadow-xl shadow-teal-500/20 ring-2 ring-teal-400'
                  : 'bg-slate-900/80 hover:bg-teal-950/40 border-teal-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
                    <Eye className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-300">
                    Transparent
                  </span>
                </div>
                <h4 className="text-base font-black text-white font-['Outfit',sans-serif]">XAI Engine</h4>
                <p className="text-xs text-teal-200/80 mt-1 line-clamp-2">
                  Confidence scoring, source paragraph bounding, and carbon audit telemetry.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-teal-500/20 text-[11px] font-mono text-teal-300 flex justify-between">
                <span>Trust Score</span>
                <span className="font-bold">98.4% Grounded</span>
              </div>
            </div>

          </div>

          {/* CONNECTOR 3: CONVERGENCE TO OUTPUT (Animated Glowing Leaves) */}
          <div className="relative h-16 sm:h-20 w-full max-w-4xl mx-auto flex items-center justify-center">
            {/* SVG Converging Branch Lines */}
            <svg className="w-full h-full" viewBox="0 0 800 80" fill="none">
              <path d="M100 0 L100 50 L400 50 L400 80" stroke="rgba(52, 211, 153, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M300 0 L300 50 L400 50 L400 80" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M500 0 L500 50 L400 50 L400 80" stroke="rgba(129, 140, 248, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M700 0 L700 50 L400 50 L400 80" stroke="rgba(45, 212, 191, 0.4)" strokeWidth="2" strokeDasharray="4 4" />
            </svg>

            {/* Glowing Leaves converging */}
            <motion.div
              animate={{
                y: [0, 45],
                opacity: [0, 1, 0],
                scale: [0.8, 1.2, 0.9]
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute text-emerald-400 drop-shadow-[0_0_12px_#34d399]"
            >
              🍃
            </motion.div>
          </div>

          {/* LEVEL 4: FINAL ECORAG RESPONSE OUTPUT */}
          <div className="flex justify-center">
            <div
              id="node-ecorag-response"
              onClick={() => setSelectedNodeId('ecorag-response')}
              className={`w-full max-w-md p-6 rounded-3xl border transition-all cursor-pointer text-center relative group backdrop-blur-md ${
                selectedNodeId === 'ecorag-response'
                  ? 'bg-gradient-to-r from-emerald-950 via-teal-950 to-emerald-950 border-emerald-400 shadow-xl shadow-emerald-500/30 ring-2 ring-emerald-400'
                  : 'bg-slate-900/90 hover:bg-emerald-950/50 border-emerald-500/40'
              }`}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black uppercase mb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Synthesis & Carbon Reward</span>
              </div>
              <h3 className="text-xl font-black text-white font-['Outfit',sans-serif]">
                EcoRAG Response
              </h3>
              <p className="text-xs text-emerald-200/80 mt-1">
                Delivered with textbook citations, confidence telemetry, and +15 Eco Drops minted.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ======================================================= */}
      {/* 3. SELECTED BLOCK DEEP EXPLANATION CARD (GLASSMORPHISM) */}
      {/* ======================================================= */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-xl border border-emerald-200 shadow-xl space-y-6"
          >
            {/* Top Details Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-emerald-100 pb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-2xl shadow-inner">
                  {selectedNode.id === 'student' && '👤'}
                  {selectedNode.id === 'eco-router' && <Cpu className="w-7 h-7 text-amber-700" />}
                  {selectedNode.id === 'offline-rag' && <WifiOff className="w-7 h-7 text-emerald-700" />}
                  {selectedNode.id === 'online-study' && <Globe className="w-7 h-7 text-cyan-700" />}
                  {selectedNode.id === 'quiz-engine' && <HelpCircle className="w-7 h-7 text-indigo-700" />}
                  {selectedNode.id === 'xai-engine' && <Eye className="w-7 h-7 text-teal-700" />}
                  {selectedNode.id === 'ecorag-response' && <CheckCircle2 className="w-7 h-7 text-emerald-800" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-black uppercase tracking-wider">
                      {selectedNode.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Role: {selectedNode.diagramRole}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                    {selectedNode.name}
                  </h3>
                </div>
              </div>

              {/* Carbon & Latency Metric Pills */}
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Carbon Footprint</span>
                  <span className="text-xs font-black text-emerald-800 font-mono">{selectedNode.carbonImpact}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Execution Latency</span>
                  <span className="text-xs font-black text-slate-800 font-mono">{selectedNode.latency}</span>
                </div>
              </div>
            </div>

            {/* Description & Technical Specs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-emerald-600" />
                  <span>Module Overview & Architectural Role</span>
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedNode.description}
                </p>

                {/* Specs List */}
                <div className="space-y-2 pt-2">
                  {selectedNode.specs.map((spec, i) => (
                    <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs">
                      <span className="font-bold text-slate-600">{spec.label}</span>
                      <span className="font-mono font-black text-emerald-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet Box */}
              {selectedNode.codeSnippet && (
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>Reference Implementation Pseudo-Code</span>
                  </h4>
                  <div className="p-4 rounded-2xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto border border-emerald-500/30 leading-relaxed shadow-inner">
                    <pre>{selectedNode.codeSnippet}</pre>
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
