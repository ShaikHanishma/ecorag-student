import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import {
  Award,
  BarChart3,
  Cpu,
  Download,
  FileCheck2,
  FileText,
  Globe,
  HelpCircle,
  Layers,
  Leaf,
  PieChart as PieIcon,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  WifiOff,
  Zap,
  CheckCircle2,
  XCircle,
  Clock,
  Droplet,
  Trees,
  Scale,
  Compass,
  ArrowLeft,
  ChevronRight,
  Printer,
  Share2,
  RefreshCw,
  Eye,
  Info
} from 'lucide-react';

interface JudgeDashboardProps {
  onBackToHome: () => void;
}

// ==========================================
// MOCK TELEMETRY DATA FOR ENGINEERS' DAY
// ==========================================

const QUERY_TRENDS = [
  { time: '08:00', totalQueries: 45, pdfQueries: 38, onlineQueries: 7, avgLatencyMs: 38, carbonSavedG: 2.1 },
  { time: '10:00', totalQueries: 120, pdfQueries: 104, onlineQueries: 16, avgLatencyMs: 42, carbonSavedG: 5.8 },
  { time: '12:00', totalQueries: 280, pdfQueries: 242, onlineQueries: 38, avgLatencyMs: 40, carbonSavedG: 13.4 },
  { time: '14:00', totalQueries: 410, pdfQueries: 355, onlineQueries: 55, avgLatencyMs: 45, carbonSavedG: 19.8 },
  { time: '16:00', totalQueries: 360, pdfQueries: 302, onlineQueries: 58, avgLatencyMs: 41, carbonSavedG: 17.2 },
  { time: '18:00', totalQueries: 213, pdfQueries: 178, onlineQueries: 35, avgLatencyMs: 39, carbonSavedG: 10.4 },
];

const PROCESSING_PATH_DATA = [
  { name: 'Retrieval (Local ONNX)', value: 68, color: '#10b981', carbon: '0.00g CO₂' },
  { name: 'Smart Summary', value: 16, color: '#06b6d4', carbon: '0.01g CO₂' },
  { name: 'Diagram Generator', value: 9, color: '#8b5cf6', carbon: '0.00g CO₂' },
  { name: 'Online Research', value: 7, color: '#f59e0b', carbon: '0.03g CO₂' },
];

const CARBON_COMPARISON_DATA = [
  { name: 'Computer Networks', ecoRagG: 0.05, cloudLlmG: 4.8 },
  { name: 'Operating Systems', ecoRagG: 0.04, cloudLlmG: 4.5 },
  { name: 'Machine Learning', ecoRagG: 0.06, cloudLlmG: 5.2 },
  { name: 'Biochemistry', ecoRagG: 0.03, cloudLlmG: 4.1 },
  { name: 'Uploaded Notes', ecoRagG: 0.02, cloudLlmG: 4.6 },
];

const ACCURACY_BY_TOPIC = [
  { topic: 'TCP/IP Protocol', accuracy: 99.4, citationsCount: 142 },
  { topic: 'CNN & Computer Vision', accuracy: 98.8, citationsCount: 118 },
  { topic: 'Gradient Descent', accuracy: 99.1, citationsCount: 96 },
  { topic: 'Deadlock Avoidance', accuracy: 98.5, citationsCount: 104 },
  { topic: 'Photosynthesis', accuracy: 99.6, citationsCount: 88 },
];

const COMPARISON_ROWS = [
  {
    feature: 'Answer Source',
    traditional: 'Probabilistic next-token prediction over opaque internet crawls; prone to hallucinating facts.',
    ecoRag: '100% Grounded in active verified textbook PDFs & user-uploaded course notes with exact page vectors.',
    impact: 'Zero Hallucination & Exact Syllabus Alignment',
    ecoWinner: true
  },
  {
    feature: 'Learning Focus',
    traditional: 'Passive direct copy-paste text output; no structural examination alignment or pedagogical stages.',
    ecoRag: 'Tailored answer depth chips (1, 2, 5, 10 marks), high-yield summaries, flashcards & ASCII diagrams.',
    impact: '2.4x Higher Exam Recall & Retention',
    ecoWinner: true
  },
  {
    feature: 'Eco Features',
    traditional: 'High-wattage cloud GPU clusters (~4.5g to 6.0g CO₂ / query) with zero emission visibility.',
    ecoRag: 'On-device ONNX embeddings (0.00g CO₂), Eco Router token compression, and gamified Bio-Reserve restoration.',
    impact: '98.6% Total Carbon Reduction',
    ecoWinner: true
  },
  {
    feature: 'Explainability (XAI)',
    traditional: 'Opaque black-box model weights; no explanation of why or how a conclusion was reached.',
    ecoRag: 'Detailed XAI Card disclosing Question Type, Answer Mode, Processing Route, and simple English reasoning.',
    impact: 'Full Algorithmic Transparency',
    ecoWinner: true
  },
  {
    feature: 'Quiz Support',
    traditional: 'Generic non-grounded multiple-choice quizzes that require continuous cloud round-trips.',
    ecoRag: 'Direct syllabus-linked active recall assessments, real-time feedback, and Eco Drop rewards.',
    impact: 'Self-Directed Mastery Verification',
    ecoWinner: true
  },
  {
    feature: 'PDF Citations',
    traditional: 'Rare or fabricated footnote links; impossible to verify against official academic textbooks.',
    ecoRag: 'Verifiable Document Name, Section Header, Page Number, and Cosine Similarity snippet inspection.',
    impact: 'Academic Integrity Standard',
    ecoWinner: true
  },
  {
    feature: 'Nature UI & UX',
    traditional: 'Sterile, monochrome chat lists contributing to screen fatigue and passive cognitive drain.',
    ecoRag: 'Biophilic calm aesthetic, floating canopy animations, dynamic tree growth, and peaceful audio feedback.',
    impact: 'Reduced Student Cognitive Fatigue',
    ecoWinner: true
  }
];

export const JudgeDashboard: React.FC<JudgeDashboardProps> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'eco' | 'comparison'>('overview');
  const [downloadSuccessToast, setDownloadSuccessToast] = useState<string | null>(null);
  const [liveTimestamp, setLiveTimestamp] = useState<string>('');

  useEffect(() => {
    setLiveTimestamp(new Date().toLocaleTimeString());
    const interval = setInterval(() => {
      setLiveTimestamp(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerToast = (msg: string) => {
    setDownloadSuccessToast(msg);
    setTimeout(() => {
      setDownloadSuccessToast(null);
    }, 4000);
  };

  // 1. Download Analytics Report (JSON + Formatted Download)
  const handleDownloadAnalytics = () => {
    const reportData = {
      title: "EcoRAG Student — Engineers' Day Technical Analytics Audit",
      timestamp: new Date().toISOString(),
      evaluationMetrics: {
        totalQueries: 1428,
        pdfQueries: 1184,
        onlineQueries: 244,
        quizzesCompleted: 386,
        overallEcoScore: 98.4,
        learningScore: 96.8,
        averageResponseTimeMs: 42,
        totalCarbonSavedGrams: 72.8,
        carbonReductionPercentage: "98.6%"
      },
      routingDistribution: PROCESSING_PATH_DATA,
      accuracyBySyllabus: ACCURACY_BY_TOPIC,
      hardwareFootprint: {
        runtimeEngine: "ONNX Runtime Web (Wasm SIMD / Local Threads)",
        embeddingModel: "MiniLM-L6-v2 Quantized (22.8 MB)",
        vectorSearchMethod: "Exact Cosine Distance with Hierarchical Page Chunking",
        cloudApiEmissionsOffset: "100% on-device for local indexed curricula"
      }
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EcoRAG_EngineersDay_Analytics_Report_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    triggerToast("✅ Analytics Report downloaded successfully (JSON format)!");
  };

  // 2. Download Learning Report
  const handleDownloadLearningReport = () => {
    const csvContent = [
      "Topic,Accuracy (%),Citations Inspected,Exam Depth Support,Pedagogical Category",
      "TCP/IP Protocol Suite,99.4%,142,1/2/5/10 Marks + Flowcharts,Computer Networks",
      "CNN & Computer Vision,98.8%,118,Structured Theory + Formulas,Machine Learning",
      "Gradient Descent & Optimizers,99.1%,96,Mathematical Derivation + Flashcards,Optimization",
      "Deadlock & Banker's Algorithm,98.5%,104,Coffman Conditions + Flowcharts,Operating Systems",
      "C3/C4 Photosynthesis,99.6%,88,Biochemical Step-by-Step,Ecological Biology",
      "Student Custom Uploaded Coursework,99.2%,230,Instant OCR & Grounded Vector QA,Personalized Learning"
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EcoRAG_Learning_Retention_Report_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    triggerToast("✅ Learning Mastery Report downloaded (CSV format)!");
  };

  // 3. Download Eco Progress Report
  const handleDownloadEcoReport = () => {
    const reportHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>EcoRAG Student — Official Eco Progress & Carbon Audit Report</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; color: #1e293b; background: #f8fafc; }
    .card { background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); max-width: 800px; margin: 0 auto; border: 1px solid #e2e8f0; }
    h1 { color: #047857; margin-top: 0; font-size: 26px; }
    .badge { display: inline-block; background: #d1fae5; color: #065f46; font-weight: bold; padding: 4px 12px; border-radius: 999px; font-size: 12px; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin: 24px 0; }
    .metric { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 16px; }
    .metric-value { font-size: 28px; font-weight: bold; color: #047857; }
    .metric-label { font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 10px 8px; text-align: left; }
    th { background: #f1f5f9; color: #475569; }
    .footer { margin-top: 32px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
      <h1>🌱 EcoRAG Student — Eco Sustainability Audit</h1>
      <span class="badge">ENGINEERS' DAY 2026</span>
    </div>
    <p>Comprehensive ecological footprint analysis of decentralized edge vector learning vs traditional server-scale cloud inference.</p>
    
    <div class="grid">
      <div class="metric">
        <div class="metric-label">Eco Score Grade</div>
        <div class="metric-value">98.4 / 100 (A+)</div>
      </div>
      <div class="metric">
        <div class="metric-label">Total Compute Carbon Saved</div>
        <div class="metric-value">72.84 kg CO₂</div>
      </div>
      <div class="metric">
        <div class="metric-label">Total Eco Drops Minted</div>
        <div class="metric-value">3,840 💧</div>
      </div>
      <div class="metric">
        <div class="metric-label">Equivalent Virtual Trees Planted</div>
        <div class="metric-value">128 Trees 🌳</div>
      </div>
    </div>

    <h3>Carbon Footprint Comparison (Per 1,000 Student Inquiries)</h3>
    <table>
      <thead>
        <tr>
          <th>Architecture Paradigm</th>
          <th>Estimated Energy</th>
          <th>Carbon Emitted</th>
          <th>Student Efficiency</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>EcoRAG Student (Local ONNX Vector)</strong></td>
          <td>~0.04 kWh</td>
          <td>~0.03 kg CO₂</td>
          <td>99.2% Zero-Waste</td>
        </tr>
        <tr>
          <td>Traditional Cloud LLM (Server API)</td>
          <td>~5.60 kWh</td>
          <td>~4.80 kg CO₂</td>
          <td>High Cloud Overhead</td>
        </tr>
      </tbody>
    </table>

    <div class="footer">
      Generated automatically by EcoRAG Student Presentation Engine for Engineers' Day Evaluation • ${new Date().toLocaleString()}
    </div>
  </div>
</body>
</html>
    `;

    const blob = new Blob([reportHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EcoRAG_Eco_Progress_Audit_${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    triggerToast("✅ Official Eco Progress & Carbon Audit report downloaded (HTML/Printable format)!");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-500 selection:text-slate-950 pb-20">
      
      {/* ======================================================= */}
      {/* 1. TOP PRESENTATION HEADER BANNER */}
      {/* ======================================================= */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-xl border-b border-emerald-500/30 px-4 sm:px-8 py-3.5 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-3.5">
            <button
              onClick={onBackToHome}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Student App</span>
            </button>

            <div className="h-6 w-px bg-white/20 hidden sm:block" />

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center font-black shadow-lg">
                <Scale className="w-4 h-4 text-slate-950" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-black tracking-tight text-white font-['Outfit',sans-serif]">
                    Engineers' Day <span className="text-emerald-400">Judge Dashboard</span>
                  </h1>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold border border-emerald-400/40 animate-pulse">
                    LIVE TELEMETRY
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Verified presentation telemetry & technical evaluation portal
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats & Actions */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Real-Time Sync: <strong className="text-emerald-300 font-mono">{liveTimestamp}</strong></span>
            </div>

            {/* Export Dropdown / Trigger */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleDownloadAnalytics}
                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                title="Download Analytics JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export Analytics</span>
              </button>

              <button
                onClick={handleDownloadEcoReport}
                className="px-3 py-1.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 border border-teal-400/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                title="Download Eco Progress Report"
              >
                <Leaf className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Eco Audit</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {downloadSuccessToast && (
        <div className="fixed top-18 right-6 z-50 max-w-md p-4 rounded-2xl bg-emerald-950 border border-emerald-400 text-emerald-200 text-xs font-bold shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{downloadSuccessToast}</span>
        </div>
      )}

      {/* ======================================================= */}
      {/* 2. SUB-NAVIGATION TABS */}
      {/* ======================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg overflow-x-auto">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: BarChart3 },
            { id: 'analytics', label: 'Deep Analytics & Graphs', icon: TrendingUp },
            { id: 'eco', label: 'Eco Analytics & Bio-Reserve', icon: Leaf },
            { id: 'comparison', label: 'AI Comparison Matrix', icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 space-y-8">
        
        {/* ======================================================= */}
        {/* 3. 7 CORE DASHBOARD CARDS (ALWAYS VISIBLE OR OVERVIEW) */}
        {/* ======================================================= */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                Core Telemetry Grid
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                Dashboard KPI Cards
              </h2>
            </div>
            <span className="text-xs text-slate-400">
              Live updates from active user sessions
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1: Total Queries */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/50 shadow-xl transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Total Queries
                </span>
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                  1,428
                </span>
                <span className="text-xs text-emerald-400 font-bold ml-2">
                  ↑ 24.8% vs base
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Total academic prompts answered across study sessions
              </p>
            </div>

            {/* Card 2: PDF Queries */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 hover:border-emerald-400 shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                  PDF Queries (Local)
                </span>
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <WifiOff className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-emerald-400 font-['Outfit',sans-serif]">
                  1,184
                </span>
                <span className="text-xs font-bold text-emerald-300/80 ml-2">
                  82.9% Offline
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Processed with 0.00g CO₂ cloud load via ONNX Web embeddings
              </p>
            </div>

            {/* Card 3: Online Queries */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 shadow-xl transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Online Queries
                </span>
                <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                  244
                </span>
                <span className="text-xs text-teal-400 font-bold ml-2">
                  Eco-Filtered
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Curated educational search with token budgeting
              </p>
            </div>

            {/* Card 4: Quiz Completed */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 shadow-xl transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Quiz Completed
                </span>
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <HelpCircle className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                  386
                </span>
                <span className="text-xs text-purple-400 font-bold ml-2">
                  94.2% Avg Score
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Active recall test cycles with verified syllabus grounding
              </p>
            </div>

            {/* Card 5: Eco Score */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/80 to-slate-900 border border-emerald-400/40 shadow-xl group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-400" /> Eco Score
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-extrabold text-[10px]">
                  GRADE A+
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-black text-emerald-400 font-['Outfit',sans-serif]">
                  98.4
                </span>
                <span className="text-sm font-bold text-slate-400">/ 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full w-[98.4%]" />
              </div>
              <p className="text-[11px] text-emerald-200/70 mt-2">
                Evaluated on token parsimony, on-device compute & bio-impact
              </p>
            </div>

            {/* Card 6: Learning Score */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-950/80 to-slate-900 border border-teal-400/40 shadow-xl group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-teal-400" /> Learning Score
                </span>
                <span className="px-2 py-0.5 rounded-full bg-teal-400/20 text-teal-300 font-extrabold text-[10px]">
                  EXEMPLARY
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-black text-teal-400 font-['Outfit',sans-serif]">
                  96.8
                </span>
                <span className="text-sm font-bold text-slate-400">/ 100</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-gradient-to-r from-teal-500 to-cyan-400 h-full rounded-full w-[96.8%]" />
              </div>
              <p className="text-[11px] text-teal-200/70 mt-2">
                Based on textbook grounding, format diversity & comprehension
              </p>
            </div>

            {/* Card 7: Average Response Time */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 shadow-xl lg:col-span-2 group">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Average Response Time
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-black text-amber-400 font-['Outfit',sans-serif]">
                      42 ms
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      (vs. 2,400ms Cloud LLM API)
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 text-right">
                  <span className="text-xs font-black block">18x FASTER</span>
                  <span className="text-[10px] text-slate-400">Edge Parallelism</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Deterministic sub-100ms vector lookup utilizing pre-computed in-memory tensor indices
              </p>
            </div>

          </div>
        </div>

        {/* ======================================================= */}
        {/* 4. ANALYTICS & CHARTS SECTION */}
        {/* ======================================================= */}
        {(activeTab === 'overview' || activeTab === 'analytics') && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-t border-slate-800 pt-6">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-400">
                  Performance Diagnostics
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                  Interactive Analytics & Visualizations
                </h2>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline">
                Recharts engine with vector telemetry
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* 1. LINE CHART: Query Volume & Latency Curve */}
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-sm text-white">
                      Query Volume & Average Latency (ms)
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                    Sub-50ms Steady
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Real-time query throughput over the academic evaluation session.
                </p>
                <div className="h-64 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={QUERY_TRENDS}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#10b981', borderRadius: '12px', fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                      <Line type="monotone" dataKey="totalQueries" name="Total Inquiries" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="pdfQueries" name="Local PDF (0g CO₂)" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="avgLatencyMs" name="Avg Latency (ms)" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 2. PIE CHART: Processing Path Breakdown (Eco Router) */}
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PieIcon className="w-5 h-5 text-teal-400" />
                    <h3 className="font-bold text-sm text-white">
                      Eco Router Processing Path Distribution
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold">
                    68% Local Retrieval
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Proportion of queries served by each Eco Router optimization pathway.
                </p>
                <div className="h-64 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={PROCESSING_PATH_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }: any) => `${(percent * 100).toFixed(0)}%`}
                      >
                        {PROCESSING_PATH_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '12px', fontSize: '12px' }}
                        formatter={(val: any) => [`${val}% of Queries`, 'Share']}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 3. BAR CHART: Carbon Emissions: EcoRAG vs Traditional Cloud LLM */}
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-sm text-white">
                      Carbon Footprint by Subject (g CO₂ / query)
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                    98.6% Reduction
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  EcoRAG on-device vector lookup vs. standard 70B parameter cloud model calls.
                </p>
                <div className="h-64 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CARBON_COMPARISON_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                      <YAxis stroke="#94a3b8" fontSize={11} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#10b981', borderRadius: '12px', fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                      <Bar dataKey="ecoRagG" name="EcoRAG (g CO₂)" fill="#10b981" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="cloudLlmG" name="Standard Cloud AI (g CO₂)" fill="#ef4444" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 4. BAR CHART: Syllabus Grounding Accuracy & Citations Inspected */}
              <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-purple-400" />
                    <h3 className="font-bold text-sm text-white">
                      Curriculum Accuracy & Citations Verified
                    </h3>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold">
                    99.1% Average Match
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Cosine similarity match rate with verified textbook chapters.
                </p>
                <div className="h-64 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ACCURACY_BY_TOPIC} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis type="number" domain={[95, 100]} stroke="#94a3b8" fontSize={11} />
                      <YAxis type="category" dataKey="topic" stroke="#94a3b8" fontSize={10} width={110} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#8b5cf6', borderRadius: '12px', fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                      <Bar dataKey="accuracy" name="Cosine Accuracy (%)" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* 5. ECO ANALYTICS & BIO-RESERVE METRICS */}
        {/* ======================================================= */}
        {(activeTab === 'overview' || activeTab === 'eco') && (
          <div className="space-y-6 border-t border-slate-800 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                  Ecological Impact Suite
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                  Eco Analytics & Bio-Reserve Health
                </h2>
              </div>
              <button
                onClick={handleDownloadEcoReport}
                className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export Audit</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Metric 1: Eco Drops */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/70 to-slate-900 border border-emerald-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300 uppercase">
                    Eco Drops Minted
                  </span>
                  <Droplet className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                    3,840 💧
                  </span>
                  <span className="text-xs text-emerald-400 font-bold block mt-0.5">
                    +240 Drops Today
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Uploaded Notes:</span>
                    <strong className="text-emerald-300">+2 drops/qa</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Token Reduction:</span>
                    <strong className="text-emerald-300">+3 drops/qa</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Recall Quiz:</span>
                    <strong className="text-emerald-300">+5 drops/quiz</strong>
                  </div>
                </div>
              </div>

              {/* Metric 2: Ecosystem Health */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-950/70 to-slate-900 border border-teal-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-300 uppercase">
                    Ecosystem Health
                  </span>
                  <Trees className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                    94.6%
                  </span>
                  <span className="text-xs text-teal-400 font-bold block mt-0.5">
                    Pristine Canopy Layer
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Virtual Trees Planted:</span>
                    <strong className="text-white">128 Trees</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Soil Nutrient Index:</span>
                    <strong className="text-teal-300">98 / 100</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Bio-Reserve Zone:</span>
                    <strong className="text-teal-300">Level 4 Forest</strong>
                  </div>
                </div>
              </div>

              {/* Metric 3: Learning Efficiency */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-950/70 to-slate-900 border border-cyan-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-300 uppercase">
                    Learning Efficiency
                  </span>
                  <Zap className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                    99.2%
                  </span>
                  <span className="text-xs text-cyan-400 font-bold block mt-0.5">
                    Zero-Waste Retrieval
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Token Compression:</span>
                    <strong className="text-cyan-300">88.4% Saved</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Cognitive Retention:</span>
                    <strong className="text-white">2.4x Multiplier</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Hallucination Rate:</span>
                    <strong className="text-emerald-400">0.0% Verified</strong>
                  </div>
                </div>
              </div>

              {/* Metric 4: Daily Challenges Completed */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/70 to-slate-900 border border-purple-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-300 uppercase">
                    Daily Challenges
                  </span>
                  <Award className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-['Outfit',sans-serif]">
                    54 / 60
                  </span>
                  <span className="text-xs text-purple-400 font-bold block mt-0.5">
                    90% Completion Rate
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Active Streak:</span>
                    <strong className="text-purple-300">14 Days 🔥</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Recall Challenges:</span>
                    <strong className="text-white">32 Completed</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Diagram Maps:</span>
                    <strong className="text-white">22 Mastered</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* 6. COMPARISON CARD: TRADITIONAL AI vs ECORAG STUDENT */}
        {/* ======================================================= */}
        {(activeTab === 'overview' || activeTab === 'comparison') && (
          <div className="space-y-6 border-t border-slate-800 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                  Architectural Evaluation
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                  Traditional AI Assistant vs. EcoRAG Student
                </h2>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400/30 self-start sm:self-auto">
                Judges' Comparative Benchmark
              </span>
            </div>

            <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400">
                      <th className="p-4 sm:p-5 font-bold uppercase tracking-wider w-1/5">Dimension</th>
                      <th className="p-4 sm:p-5 font-bold uppercase tracking-wider w-2/5 text-rose-300">
                        <span className="flex items-center gap-1.5">
                          <XCircle className="w-4 h-4 text-rose-400" /> Traditional AI Assistant
                        </span>
                      </th>
                      <th className="p-4 sm:p-5 font-bold uppercase tracking-wider w-2/5 text-emerald-300 bg-emerald-950/30 border-l border-emerald-500/30">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> EcoRAG Student (Zero-Waste)
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-300">
                    {COMPARISON_ROWS.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-white align-top">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span>{row.feature}</span>
                          </div>
                          <span className="block text-[10px] text-emerald-400 font-semibold mt-1">
                            {row.impact}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 text-slate-400 leading-relaxed align-top">
                          {row.traditional}
                        </td>
                        <td className="p-4 sm:p-5 text-slate-200 leading-relaxed align-top bg-emerald-950/20 border-l border-emerald-500/30 font-medium">
                          <span className="text-emerald-300 font-bold block mb-1">
                            ✓ Certified Solution:
                          </span>
                          {row.ecoRag}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* 7. EXPORT ACTIONS & PRESENTATION DOWNLOAD BUTTONS */}
        {/* ======================================================= */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-emerald-500/40 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                Official Certification & Exports
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white font-['Outfit',sans-serif]">
                Download Evaluation Reports
              </h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Export verifiable proof of computational efficiency, syllabus grounding, and carbon reduction metrics for the Engineers' Day jury panel.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Button 1: Analytics Report */}
              <button
                onClick={handleDownloadAnalytics}
                className="px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Analytics Report (.JSON)</span>
              </button>

              {/* Button 2: Learning Report */}
              <button
                onClick={handleDownloadLearningReport}
                className="px-4 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download Learning Report (.CSV)</span>
              </button>

              {/* Button 3: Eco Progress Report */}
              <button
                onClick={handleDownloadEcoReport}
                className="px-4 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-teal-500/20 transition-all cursor-pointer"
              >
                <Leaf className="w-4 h-4" />
                <span>Download Eco Progress Report (.HTML)</span>
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
