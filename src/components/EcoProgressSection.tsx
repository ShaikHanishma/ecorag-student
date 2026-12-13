import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Droplet, 
  Trees, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  Circle, 
  FileText, 
  BookOpen, 
  HelpCircle, 
  FileCheck, 
  Image as ImageIcon,
  Flame,
  ArrowRight,
  RefreshCw,
  Zap,
  ShieldCheck,
  ChevronRight,
  Volume2,
  Trophy,
  Sun,
  Wind
} from 'lucide-react';

interface EcoChallenge {
  id: string;
  title: string;
  category: string;
  rewardDrops: number;
  rewardPoints: number;
  completed: boolean;
}

interface FloatingDropItem {
  id: number;
  startX: number;
  startY: number;
  amount: number;
}

interface UpwardLeaf {
  id: number;
  left: number;
  delay: number;
  size: number;
  rotation: number;
}

const INITIAL_CHALLENGES: EcoChallenge[] = [
  {
    id: 'ch-1',
    title: 'Upload one study PDF to local vector index',
    category: 'Edge RAG',
    rewardDrops: 5,
    rewardPoints: 50,
    completed: false
  },
  {
    id: 'ch-2',
    title: 'Complete one offline ecology quiz',
    category: 'Assessment',
    rewardDrops: 10,
    rewardPoints: 100,
    completed: false
  },
  {
    id: 'ch-3',
    title: 'Read one verified source reference citation',
    category: 'Knowledge Verification',
    rewardDrops: 4,
    rewardPoints: 40,
    completed: true
  },
  {
    id: 'ch-4',
    title: 'Use concise Summary instead of Detailed answer once',
    category: 'Token Efficiency',
    rewardDrops: 3,
    rewardPoints: 30,
    completed: false
  }
];

const ECO_LEVELS = [
  {
    level: 1,
    title: 'Seed Explorer',
    icon: '🌱',
    threshold: 0,
    perk: 'Unlocks local vector caching & seed planting'
  },
  {
    level: 2,
    title: 'Green Learner',
    icon: '🌿',
    threshold: 20,
    perk: 'Unlocks morning mist & sprouting leaf animations'
  },
  {
    level: 3,
    title: 'Forest Builder',
    icon: '🌳',
    threshold: 40,
    perk: 'Unlocks secondary birch & evergreen canopies'
  },
  {
    level: 4,
    title: 'Bloom Creator',
    icon: '🌸',
    threshold: 60,
    perk: 'Unlocks wild lotus and daisy flower blossoms'
  },
  {
    level: 5,
    title: 'Nature Guardian',
    icon: '🦋',
    threshold: 80,
    perk: 'Unlocks fluttering iridescent butterflies'
  },
  {
    level: 6,
    title: 'Planet Protector',
    icon: '🌍',
    threshold: 95,
    perk: 'Unlocks glowing auroras, birds & zero-carbon badge'
  }
];

interface EcoProgressSectionProps {
  onExploreQuizzes?: () => void;
}

export const EcoProgressSection: React.FC<EcoProgressSectionProps> = ({ onExploreQuizzes }) => {
  // Game State
  const [ecoScore, setEcoScore] = useState<number>(68);
  const [ecoDrops, setEcoDrops] = useState<number>(72);
  const [treesGrown, setTreesGrown] = useState<number>(3);
  const [learningPoints, setLearningPoints] = useState<number>(1840);
  const [challenges, setChallenges] = useState<EcoChallenge[]>(INITIAL_CHALLENGES);

  // Animation States
  const [floatingDrops, setFloatingDrops] = useState<FloatingDropItem[]>([]);
  const [celebrationLeaves, setCelebrationLeaves] = useState<UpwardLeaf[]>([]);
  const [celebrationToast, setCelebrationToast] = useState<{
    visible: boolean;
    title: string;
    message: string;
    drops: number;
    points: number;
  } | null>(null);

  const [activeTabStage, setActiveTabStage] = useState<number>(4);
  const [isSparkling, setIsSparkling] = useState<boolean>(false);
  const bucketRef = useRef<HTMLDivElement>(null);

  // Determine current tree stage (1 to 6) based on ecoScore
  const treeStage = useMemo(() => {
    if (ecoScore < 15) return 1;
    if (ecoScore < 35) return 2;
    if (ecoScore < 55) return 3;
    if (ecoScore < 75) return 4;
    if (ecoScore < 92) return 5;
    return 6;
  }, [ecoScore]);

  // Determine current user Eco Level (1 to 6)
  const currentLevelIndex = useMemo(() => {
    for (let i = ECO_LEVELS.length - 1; i >= 0; i--) {
      if (ecoScore >= ECO_LEVELS[i].threshold) {
        return i;
      }
    }
    return 0;
  }, [ecoScore]);

  const currentLevel = ECO_LEVELS[currentLevelIndex];

  // Bucket percentage is calculated based on current 100-drop milestone
  const bucketPercentage = Math.min(100, Math.max(8, ecoDrops % 100 === 0 && ecoDrops > 0 ? 100 : ecoDrops % 100));

  // Daily challenge completion ratio
  const completedCount = challenges.filter(c => c.completed).length;
  const challengeProgress = Math.round((completedCount / challenges.length) * 100);

  // Trigger Action / Earn Drops
  const handleEarnEcoDrops = (actionName: string, dropAmount: number, pointsAmount: number, e?: React.MouseEvent) => {
    // Increment stats
    setEcoDrops(prev => prev + dropAmount);
    setLearningPoints(prev => prev + pointsAmount);
    setEcoScore(prev => {
      const next = Math.min(100, prev + Math.ceil(dropAmount / 2));
      if (next >= 100 && prev < 100) {
        setTreesGrown(t => t + 1);
      }
      return next;
    });

    // Spawn floating drop animation
    const newDropId = Date.now();
    const startX = e ? e.clientX : window.innerWidth / 2;
    const startY = e ? e.clientY : window.innerHeight / 2;
    setFloatingDrops(prev => [...prev, { id: newDropId, startX, startY, amount: dropAmount }]);

    // Trigger celebration leaves
    const newLeaves: UpwardLeaf[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 80 + 10,
      delay: i * 0.1,
      size: Math.random() * 12 + 14,
      rotation: Math.random() * 360
    }));
    setCelebrationLeaves(newLeaves);

    // Trigger water sparkle
    setIsSparkling(true);
    setTimeout(() => setIsSparkling(false), 1400);

    // Show popup
    setCelebrationToast({
      visible: true,
      title: '✨ Great Choice! Your ecosystem is growing.',
      message: `${actionName} rewarded you with ${dropAmount} Eco Drops & ${pointsAmount} Learning Points.`,
      drops: dropAmount,
      points: pointsAmount
    });

    // Auto dismiss
    setTimeout(() => {
      setCelebrationToast(null);
    }, 3800);

    // Clean up drop animations
    setTimeout(() => {
      setFloatingDrops(prev => prev.filter(d => d.id !== newDropId));
    }, 1200);

    setTimeout(() => {
      setCelebrationLeaves([]);
    }, 2400);
  };

  // Toggle Challenge completion
  const handleToggleChallenge = (challengeId: string) => {
    setChallenges(prev => prev.map(ch => {
      if (ch.id === challengeId) {
        const nextState = !ch.completed;
        if (nextState) {
          handleEarnEcoDrops(`Challenge: ${ch.title}`, ch.rewardDrops, ch.rewardPoints);
        }
        return { ...ch, completed: nextState };
      }
      return ch;
    }));
  };

  return (
    <section 
      id="eco-progress-section"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#064e3b] via-[#043d2f] to-[#022c22] text-white overflow-hidden"
    >
      {/* Background Ambience & Soft Sunbeam Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-48 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl" />

        {/* Upward Floating Celebration Leaves */}
        {celebrationLeaves.map((leaf) => (
          <motion.div
            key={leaf.id}
            initial={{ opacity: 0, y: 100, scale: 0.6, rotate: leaf.rotation }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              y: -400, 
              x: (Math.sin(leaf.id) * 60),
              scale: 1, 
              rotate: leaf.rotation + 180 
            }}
            transition={{ duration: 2.2, delay: leaf.delay, ease: 'easeOut' }}
            className="absolute bottom-20 pointer-events-none text-emerald-300 drop-shadow-md z-40"
            style={{ left: `${leaf.left}%` }}
          >
            <Leaf style={{ width: leaf.size, height: leaf.size }} />
          </motion.div>
        ))}

        {/* Floating Drops towards the Bucket */}
        {floatingDrops.map((drop) => (
          <motion.div
            key={drop.id}
            initial={{ opacity: 1, scale: 1.2, x: 0, y: 0 }}
            animate={{ 
              opacity: [1, 1, 0], 
              scale: [1.2, 1.4, 0.4],
              y: 200,
              x: 50
            }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            className="fixed z-50 pointer-events-none flex items-center gap-1 text-cyan-300 font-bold text-sm bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-400/50 backdrop-blur-md shadow-2xl"
            style={{ left: drop.startX, top: drop.startY }}
          >
            <Droplet className="w-4 h-4 fill-cyan-400 text-cyan-200 animate-bounce" />
            <span>+{drop.amount} Drops</span>
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER */}
        {/* ========================================================================= */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white/90 shadow-sm">
            <Trees className="w-3.5 h-3.5 text-emerald-300" />
            <span>Step 3: Nature Restoration Engine</span>
            <span className="text-white/30">•</span>
            <span className="text-emerald-300 font-bold">Eco Bucket & Tree Growth Game</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-['Outfit',sans-serif] drop-shadow-md">
            🌱 Eco Progress & Living Ecosystem
          </h2>

          <p className="text-base sm:text-lg text-emerald-100/90 font-medium">
            Transform responsible AI learning into a living forest. Earn <span className="text-cyan-300 font-bold">Eco Drops</span> for mindful queries to nurture the magical <span className="text-emerald-300 font-bold">Tree of Knowledge</span>.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 4 LIVE ECO STATS BANNER */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Card 1: 🌱 Eco Score */}
          <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/20 shadow-lg relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs text-white/75 font-semibold">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Leaf className="w-4 h-4 text-emerald-400" /> 🌱 Eco Score
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-300/80 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-400/20">
                Level {currentLevelIndex + 1}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                {ecoScore}
              </span>
              <span className="text-xs text-emerald-200/70 font-medium">/ 100 pts</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-3">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-500"
                style={{ width: `${ecoScore}%` }}
              />
            </div>
          </div>

          {/* Card 2: 💧 Eco Drops Collected */}
          <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/20 shadow-lg relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs text-white/75 font-semibold">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Droplet className="w-4 h-4 text-cyan-300" /> 💧 Eco Drops
              </span>
              <span className="text-[10px] uppercase font-bold text-cyan-200/80 bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-400/20">
                +14 Today
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                {ecoDrops}
              </span>
              <span className="text-xs text-cyan-200/70 font-medium">drops stored</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-3">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full transition-all duration-500"
                style={{ width: `${bucketPercentage}%` }}
              />
            </div>
          </div>

          {/* Card 3: 🌳 Trees Grown */}
          <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/20 shadow-lg relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs text-white/75 font-semibold">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Trees className="w-4 h-4 text-emerald-400" /> 🌳 Trees Grown
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-300/80 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-400/20">
                Stage {treeStage}/6
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                {treesGrown}
              </span>
              <span className="text-xs text-emerald-200/70 font-medium">mature canopies</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-3">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-green-300 rounded-full transition-all duration-500"
                style={{ width: `${(treeStage / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Card 4: 🧠 Learning Points */}
          <div className="bg-white/10 hover:bg-white/15 transition-all backdrop-blur-xl p-4 sm:p-5 rounded-2xl border border-white/20 shadow-lg relative overflow-hidden group">
            <div className="flex items-center justify-between text-xs text-white/75 font-semibold">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Trophy className="w-4 h-4 text-amber-400" /> 🧠 Learning Points
              </span>
              <span className="text-[10px] uppercase font-bold text-amber-200/80 bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-400/20">
                Active Streak
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                {learningPoints.toLocaleString()}
              </span>
              <span className="text-xs text-amber-200/70 font-medium">XP earned</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden mt-3">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-300 rounded-full transition-all duration-500"
                style={{ width: `${(learningPoints % 1000) / 10}%` }}
              />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MAIN GAMEPLAY SPLIT LAYOUT (Two Columns) */}
        {/* Left Side: Tree of Knowledge | Right Side: Transparent Eco Bucket */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* ======================================================================= */}
          {/* LEFT SIDE: MAGICAL TREE OF KNOWLEDGE (Stages 1 - 6) */}
          {/* ======================================================================= */}
          <div className="lg:col-span-7 bg-black/25 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Tree Stage Navigator Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
                    <Trees className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-['Outfit',sans-serif] flex items-center gap-2">
                      Tree of Knowledge
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                        Stage {treeStage}: {
                          treeStage === 1 ? 'Seed in Soil' :
                          treeStage === 2 ? 'Tiny Sprout' :
                          treeStage === 3 ? 'Small Plant' :
                          treeStage === 4 ? 'Young Tree' :
                          treeStage === 5 ? 'Flowering Tree' :
                          'Glowing Ancient Forest'
                        }
                      </span>
                    </h3>
                    <p className="text-xs text-white/70">
                      Grows in real-time as you complete responsible AI tasks and earn Eco Drops.
                    </p>
                  </div>
                </div>

                {/* Level Tag */}
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/15 text-xs text-emerald-200">
                  <span>{currentLevel.icon}</span>
                  <span className="font-semibold">{currentLevel.title}</span>
                </div>
              </div>

              {/* Interactive Stage Step Indicators */}
              <div className="grid grid-cols-6 gap-1.5 pt-2">
                {[1, 2, 3, 4, 5, 6].map((stageNum) => {
                  const isCurrent = treeStage === stageNum;
                  const isPassed = treeStage >= stageNum;
                  return (
                    <button
                      key={stageNum}
                      onClick={() => setEcoScore((stageNum - 1) * 18 + 10)}
                      className={`p-2 rounded-xl text-center transition-all cursor-pointer border ${
                        isCurrent 
                          ? 'bg-emerald-500/30 border-emerald-400 shadow-md shadow-emerald-950/40 text-white font-bold'
                          : isPassed
                            ? 'bg-white/10 border-white/15 text-emerald-200 hover:bg-white/15'
                            : 'bg-black/20 border-white/5 text-white/40 opacity-60'
                      }`}
                    >
                      <span className="text-[10px] block text-white/60">Stg {stageNum}</span>
                      <span className="text-xs font-semibold">
                        {stageNum === 1 ? '🌱 Seed' :
                         stageNum === 2 ? '🌿 Sprout' :
                         stageNum === 3 ? '🪴 Plant' :
                         stageNum === 4 ? '🌳 Young' :
                         stageNum === 5 ? '🌸 Bloom' :
                         '✨ Forest'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tree Canvas Illustration with Living Animated SVG */}
            <div className="relative w-full h-[320px] sm:h-[360px] my-4 flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-black/20 to-emerald-950/40 border border-white/10">
              {/* Sun & Light aura behind tree */}
              <div 
                className="absolute top-8 w-44 h-44 rounded-full pointer-events-none transition-all duration-700"
                style={{
                  background: treeStage >= 5 
                    ? 'radial-gradient(circle, rgba(253, 224, 71, 0.3) 0%, rgba(16, 185, 129, 0.15) 50%, transparent 80%)'
                    : 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
                  boxShadow: treeStage === 6 ? '0 0 80px rgba(52, 211, 153, 0.4)' : 'none'
                }}
              />

              {/* Butterflies fluttering around tree in Stage 5 and 6 */}
              {treeStage >= 5 && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute left-1/4 top-16 animate-butterfly-1">
                    <span className="text-base drop-shadow-md">🦋</span>
                  </div>
                  <div className="absolute right-1/4 top-24 animate-butterfly-2">
                    <span className="text-sm drop-shadow-md">🦋</span>
                  </div>
                </div>
              )}

              {/* Flying Birds across canopy in Stage 6 */}
              {treeStage === 6 && (
                <div className="absolute top-6 inset-x-0 h-16 pointer-events-none">
                  <div className="animate-bird-slow absolute">
                    <svg className="w-6 h-6 text-emerald-200 opacity-90" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M 0 12 Q 6 4, 12 12 Q 18 4, 24 12 Q 18 16, 12 14 Q 6 16, 0 12 Z" />
                    </svg>
                  </div>
                </div>
              )}

              {/* SVG Tree Stages */}
              <svg 
                className="w-full h-full max-h-[340px]" 
                viewBox="0 0 600 400" 
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Ground Mound / Soil Base */}
                <path 
                  d="M 50 360 Q 300 310, 550 360 L 550 400 L 50 400 Z" 
                  fill={treeStage === 1 ? '#451a03' : '#064e3b'} 
                  className="transition-colors duration-700"
                />

                {/* ================= STAGE 1: Small seed in dry soil ================= */}
                {treeStage === 1 && (
                  <g transform="translate(300, 335)" className="animate-pulse">
                    {/* Dry soil cracks */}
                    <path d="M -40 10 L -20 20 L -10 15 M 20 12 L 35 22" stroke="#291102" strokeWidth="2" fill="none" />
                    {/* Small planted seed */}
                    <ellipse cx="0" cy="5" rx="9" ry="6" fill="#78350f" stroke="#fef08a" strokeWidth="1" />
                    <circle cx="2" cy="3" r="2" fill="#fbbf24" opacity="0.8" />
                    <text x="0" y="32" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="bold">
                      Planted Seed Waiting for Rain
                    </text>
                  </g>
                )}

                {/* ================= STAGE 2: Tiny Sprout ================= */}
                {treeStage === 2 && (
                  <g transform="translate(300, 340)">
                    {/* Soil bump */}
                    <ellipse cx="0" cy="10" rx="20" ry="6" fill="#047857" />
                    {/* Sprout stem */}
                    <path d="M 0 10 Q 3 -15, 0 -35" stroke="#34d399" strokeWidth="4" strokeLinecap="round" fill="none" />
                    {/* Left & Right Sprout Leaves with gentle sway */}
                    <path d="M 0 -35 Q -18 -45, -20 -30 Q -10 -20, 0 -30 Z" fill="#10b981" />
                    <path d="M 0 -30 Q 18 -40, 20 -25 Q 10 -15, 0 -25 Z" fill="#34d399" />
                    <circle cx="0" cy="-35" r="3" fill="#a7f3d0" className="animate-ping" />
                  </g>
                )}

                {/* ================= STAGE 3: Small Plant ================= */}
                {treeStage === 3 && (
                  <g transform="translate(300, 340)">
                    {/* Plant stem & branches */}
                    <path d="M 0 10 Q -5 -30, 0 -70" stroke="#065f46" strokeWidth="6" strokeLinecap="round" fill="none" />
                    <path d="M -2 -30 Q -25 -45, -35 -40" stroke="#065f46" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <path d="M 2 -45 Q 25 -60, 35 -55" stroke="#065f46" strokeWidth="4" strokeLinecap="round" fill="none" />
                    
                    {/* Foliage Clusters */}
                    <circle cx="-35" cy="-40" r="16" fill="#10b981" />
                    <circle cx="35" cy="-55" r="16" fill="#34d399" />
                    <circle cx="0" cy="-75" r="22" fill="#059669" />
                    <circle cx="0" cy="-75" r="14" fill="#6ee7b7" opacity="0.6" />
                  </g>
                )}

                {/* ================= STAGE 4: Young Tree ================= */}
                {treeStage === 4 && (
                  <g transform="translate(300, 340)">
                    {/* Trunk */}
                    <path d="M -12 10 Q -8 -60, 0 -130 Q 8 -60, 12 10 Z" fill="#3f2512" />
                    {/* Left and right branches */}
                    <path d="M -4 -70 Q -45 -95, -60 -90" stroke="#3f2512" strokeWidth="6" strokeLinecap="round" fill="none" />
                    <path d="M 4 -85 Q 45 -110, 60 -105" stroke="#3f2512" strokeWidth="5" strokeLinecap="round" fill="none" />
                    
                    {/* Canopy Foliage */}
                    <g className="animate-leaf-scroll">
                      <circle cx="0" cy="-145" r="45" fill="#047857" />
                      <circle cx="-50" cy="-100" r="32" fill="#059669" />
                      <circle cx="50" cy="-115" r="34" fill="#10b981" />
                      <circle cx="0" cy="-155" r="35" fill="#34d399" opacity="0.9" />
                      <circle cx="-20" cy="-135" r="12" fill="#a7f3d0" opacity="0.6" />
                    </g>
                  </g>
                )}

                {/* ================= STAGE 5: Large Tree with Flowers ================= */}
                {treeStage === 5 && (
                  <g transform="translate(300, 340)">
                    {/* Sturdy Wood Trunk */}
                    <path d="M -22 10 C -18 -80, -10 -140, 0 -190 C 10 -140, 18 -80, 22 10 Z" fill="#3f2512" />
                    <path d="M -8 -110 Q -70 -140, -90 -130" stroke="#3f2512" strokeWidth="8" strokeLinecap="round" fill="none" />
                    <path d="M 8 -130 Q 70 -160, 95 -145" stroke="#3f2512" strokeWidth="7" strokeLinecap="round" fill="none" />
                    
                    {/* Dense Canopy */}
                    <circle cx="0" cy="-210" r="65" fill="#047857" />
                    <circle cx="-80" cy="-150" r="50" fill="#059669" />
                    <circle cx="85" cy="-165" r="52" fill="#10b981" />
                    <circle cx="0" cy="-225" r="55" fill="#34d399" opacity="0.95" />
                    <circle cx="-35" cy="-195" r="40" fill="#6ee7b7" opacity="0.8" />
                    <circle cx="40" cy="-200" r="42" fill="#10b981" opacity="0.8" />

                    {/* Blooming Flowers on the Canopy */}
                    <circle cx="-65" cy="-160" r="7" fill="#f43f5e" />
                    <circle cx="-65" cy="-160" r="3" fill="#fef08a" />
                    <circle cx="70" cy="-175" r="7" fill="#fbbf24" />
                    <circle cx="70" cy="-175" r="3" fill="#ffffff" />
                    <circle cx="10" cy="-240" r="8" fill="#ec4899" />
                    <circle cx="10" cy="-240" r="3.5" fill="#fef08a" />
                    <circle cx="-25" cy="-220" r="6.5" fill="#c084fc" />
                    <circle cx="-25" cy="-220" r="3" fill="#ffffff" />
                  </g>
                )}

                {/* ================= STAGE 6: Beautiful Glowing Ancient Tree (Birds & Butterflies) ================= */}
                {treeStage === 6 && (
                  <g transform="translate(300, 340)">
                    {/* Glowing Aura Ring */}
                    <circle cx="0" cy="-200" r="140" fill="rgba(52, 211, 153, 0.15)" className="animate-pulse" />
                    <circle cx="0" cy="-200" r="115" fill="rgba(253, 224, 71, 0.12)" />

                    {/* Grand Trunk */}
                    <path d="M -30 10 C -25 -90, -15 -160, 0 -220 C 15 -160, 25 -90, 30 10 Z" fill="#29180b" />
                    <path d="M -12 -120 Q -90 -160, -115 -145" stroke="#29180b" strokeWidth="11" strokeLinecap="round" fill="none" />
                    <path d="M 12 -145 Q 95 -185, 120 -165" stroke="#29180b" strokeWidth="10" strokeLinecap="round" fill="none" />
                    
                    {/* Massive Vibrant Canopy with Highlights */}
                    <circle cx="0" cy="-240" r="80" fill="#047857" />
                    <circle cx="-95" cy="-170" r="60" fill="#059669" />
                    <circle cx="100" cy="-185" r="62" fill="#10b981" />
                    <circle cx="0" cy="-255" r="70" fill="#34d399" opacity="0.95" />
                    <circle cx="-45" cy="-220" r="50" fill="#6ee7b7" opacity="0.85" />
                    <circle cx="50" cy="-225" r="52" fill="#10b981" opacity="0.85" />

                    {/* Sparkle Nodes */}
                    <circle cx="-45" cy="-260" r="5" fill="#fef08a" className="animate-ping" />
                    <circle cx="65" cy="-250" r="4" fill="#a7f3d0" className="animate-ping" />
                    <circle cx="0" cy="-290" r="6" fill="#ffffff" className="animate-pulse" />

                    {/* Rich Blossom Bouquets */}
                    <circle cx="-75" cy="-180" r="8" fill="#f43f5e" />
                    <circle cx="-75" cy="-180" r="3.5" fill="#fef08a" />
                    <circle cx="85" cy="-195" r="8.5" fill="#fbbf24" />
                    <circle cx="85" cy="-195" r="3.5" fill="#ffffff" />
                    <circle cx="15" cy="-270" r="9" fill="#ec4899" />
                    <circle cx="15" cy="-270" r="4" fill="#fef08a" />
                    <circle cx="-35" cy="-240" r="7.5" fill="#c084fc" />
                    <circle cx="-35" cy="-240" r="3" fill="#ffffff" />
                    <circle cx="45" cy="-260" r="8" fill="#38bdf8" />
                    <circle cx="45" cy="-260" r="3" fill="#ffffff" />
                  </g>
                )}
              </svg>
            </div>

            {/* Tree Info Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-emerald-100/80 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
                <span>Next evolution stage at <strong>{Math.min(100, treeStage * 18)} pts</strong></span>
              </div>
              <button
                onClick={() => handleEarnEcoDrops('Tree Hydration', 8, 80)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Droplet className="w-3.5 h-3.5 text-cyan-300" />
                <span>Hydrate Canopy (+8 Drops)</span>
              </button>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* RIGHT SIDE: TRANSPARENT ECO BUCKET & ACTION ENGINE */}
          {/* ======================================================================= */}
          <div className="lg:col-span-5 bg-black/25 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl flex flex-col justify-between space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-cyan-400/20 text-cyan-300 flex items-center justify-center border border-cyan-400/30">
                  <Droplet className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Outfit',sans-serif]">
                    Eco Bucket Reservoir
                  </h3>
                  <p className="text-xs text-white/70">
                    Fills as you make mindful AI choices
                  </p>
                </div>
              </div>

              <div className="px-3 py-1 rounded-xl bg-cyan-950/60 border border-cyan-400/30 text-xs font-bold text-cyan-200">
                Capacity: {bucketPercentage}%
              </div>
            </div>

            {/* The Animated Glass Bucket Container */}
            <div className="flex items-center justify-center py-2">
              <div 
                ref={bucketRef}
                id="main-interactive-eco-bucket"
                className={`relative w-48 h-56 sm:w-56 sm:h-64 rounded-b-3xl rounded-t-xl border-2 backdrop-blur-xl overflow-hidden transition-all duration-500 shadow-2xl ${
                  bucketPercentage >= 90
                    ? 'border-emerald-300 shadow-emerald-400/50 shadow-2xl bg-white/15'
                    : 'border-white/40 bg-white/10'
                }`}
                style={{
                  boxShadow: bucketPercentage >= 80 
                    ? '0 0 40px rgba(52, 211, 153, 0.4), inset 0 0 25px rgba(255, 255, 255, 0.4)' 
                    : '0 12px 35px rgba(0, 0, 0, 0.35), inset 0 0 15px rgba(255, 255, 255, 0.2)'
                }}
              >
                {/* Bucket Handle */}
                <div className="absolute -top-4 left-4 right-4 h-7 border-t-2 border-white/60 rounded-t-full pointer-events-none" />

                {/* Glass Reflection Highlight */}
                <div className="absolute top-3 left-3 bottom-3 w-2 bg-gradient-to-b from-white/70 via-white/20 to-transparent rounded-full pointer-events-none z-30" />

                {/* Water Liquid Filling from Bottom */}
                <div
                  className="absolute bottom-0 inset-x-0 transition-all duration-500 z-10 overflow-hidden"
                  style={{
                    height: `${bucketPercentage}%`,
                    background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.9) 0%, rgba(2, 132, 199, 0.95) 100%)',
                    boxShadow: '0 0 20px rgba(56, 189, 248, 0.7) inset'
                  }}
                >
                  {/* Wave ripple surface on top of water */}
                  <div className="absolute top-0 inset-x-0 h-4 overflow-hidden">
                    <svg className="w-[200%] h-full animate-water-wave" viewBox="0 0 200 20" preserveAspectRatio="none">
                      <path d="M 0 10 Q 25 0, 50 10 T 100 10 T 150 10 T 200 10 L 200 20 L 0 20 Z" fill="#bae6fd" opacity="0.9" />
                    </svg>
                  </div>

                  {/* Rising Bubbles */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-white/75 absolute bottom-4 left-6 animate-bubble-1" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/75 absolute bottom-6 right-8 animate-bubble-2" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/80 absolute bottom-10 left-12 animate-bubble-1" style={{ animationDelay: '1.2s' }} />
                  </div>
                </div>

                {/* Center Percentage Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                  <span className="text-3xl font-black text-white drop-shadow-lg font-['Outfit',sans-serif]">
                    {bucketPercentage}%
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-white/90 font-extrabold drop-shadow-sm">
                    {bucketPercentage >= 95 ? '✨ Full & Overflowing' : 'Eco Bucket Level'}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Responsible Learning Actions (Earn Eco Drops) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-200">
                <span>Earn Drops for Responsible Actions</span>
                <span className="text-[10px] text-white/60">Click to perform</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* Action 1: Upload PDF */}
                <button
                  id="action-upload-pdf-btn"
                  onClick={(e) => handleEarnEcoDrops('Uploaded Study PDF to Local Index', 5, 50, e)}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left flex items-center justify-between transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-400/20 text-emerald-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Upload PDF</span>
                      <span className="text-[10px] text-white/60">Local Indexing</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-300">+5 Drops</span>
                </button>

                {/* Action 2: Choose Summary */}
                <button
                  id="action-choose-summary-btn"
                  onClick={(e) => handleEarnEcoDrops('Selected Concise Summary Answer', 3, 30, e)}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left flex items-center justify-between transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FileCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Choose Summary</span>
                      <span className="text-[10px] text-white/60">Token Saver</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-amber-300">+3 Drops</span>
                </button>

                {/* Action 3: Choose Diagram */}
                <button
                  id="action-choose-diagram-btn"
                  onClick={(e) => handleEarnEcoDrops('Generated Visual Concept Diagram', 2, 20, e)}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left flex items-center justify-between transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-teal-400/20 text-teal-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <ImageIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Choose Diagram</span>
                      <span className="text-[10px] text-white/60">Visual RAG</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-teal-300">+2 Drops</span>
                </button>

                {/* Action 4: Complete Quiz */}
                <button
                  id="action-complete-quiz-btn"
                  onClick={(e) => handleEarnEcoDrops('Completed Ecological Assessment Quiz', 10, 100, e)}
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left flex items-center justify-between transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-purple-400/20 text-purple-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <HelpCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">Complete Quiz</span>
                      <span className="text-[10px] text-white/60">Knowledge Mastery</span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-purple-300">+10 Drops</span>
                </button>
              </div>

              {/* Action 5: Read Source Reference */}
              <button
                id="action-read-source-btn"
                onClick={(e) => handleEarnEcoDrops('Read Verified Academic Citation', 4, 40, e)}
                className="w-full p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left flex items-center justify-between transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-cyan-400/20 text-cyan-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Read Source Reference Citation</span>
                    <span className="text-[10px] text-white/60">Verifiable Learning</span>
                  </div>
                </div>
                <span className="text-xs font-black text-cyan-300">+4 Drops</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* LOWER ROW: DAILY CHALLENGES & 6 ECO LEVELS CARDS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 🌱 Daily Eco Challenges Card with Circular SVG Progress Ring */}
          <div className="lg:col-span-6 bg-black/25 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Outfit',sans-serif]">
                    Today&apos;s Eco Challenge
                  </h3>
                  <p className="text-xs text-white/70">
                    Complete daily tasks to fill the circular progress ring
                  </p>
                </div>
              </div>

              {/* Circular Progress Ring */}
              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  {/* Background Track */}
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.15)"
                    strokeWidth="3.5"
                  />
                  {/* Active Progress */}
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeDasharray={`${challengeProgress}, 100`}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                </svg>
                <span className="absolute text-[11px] font-black text-white">
                  {challengeProgress}%
                </span>
              </div>
            </div>

            {/* Checklist Items */}
            <div className="space-y-2.5">
              {challenges.map((ch) => (
                <div
                  key={ch.id}
                  onClick={() => handleToggleChallenge(ch.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    ch.completed
                      ? 'bg-emerald-950/50 border-emerald-400/40 shadow-xs'
                      : 'bg-white/10 hover:bg-white/15 border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                      ch.completed ? 'bg-emerald-400 text-emerald-950' : 'bg-white/20 text-white'
                    }`}>
                      {ch.completed ? <CheckCircle2 className="w-4 h-4 stroke-[3]" /> : <Circle className="w-4 h-4 text-white/40" />}
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${ch.completed ? 'text-white line-through opacity-80' : 'text-white'}`}>
                        {ch.title}
                      </p>
                      <span className="text-[10px] text-emerald-300 font-medium">{ch.category}</span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-cyan-300 shrink-0">
                    +{ch.rewardDrops} Drops
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Milestone */}
            <div className="p-3 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between text-xs text-white/80">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Completion Bonus: <strong>+25 Bonus Drops & Level Up</strong></span>
              </span>
              <span className="font-bold text-emerald-300">{completedCount}/4 Done</span>
            </div>
          </div>

          {/* 🌿 6 Eco Levels Progression Grid */}
          <div className="lg:col-span-6 bg-black/25 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-['Outfit',sans-serif]">
                    🌿 Eco Levels & Unlocked Biomes
                  </h3>
                  <p className="text-xs text-white/70">
                    Level up to unlock dynamic environmental physics
                  </p>
                </div>
              </div>

              <span className="text-xs px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 font-bold">
                Tier {currentLevelIndex + 1} of 6
              </span>
            </div>

            {/* 6 Level Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ECO_LEVELS.map((lvl, index) => {
                const isUnlocked = ecoScore >= lvl.threshold;
                const isCurrent = currentLevelIndex === index;
                return (
                  <div
                    key={lvl.level}
                    className={`p-3 rounded-2xl border transition-all text-left relative overflow-hidden ${
                      isCurrent
                        ? 'bg-emerald-500/30 border-emerald-400 shadow-md shadow-emerald-950/40 ring-1 ring-emerald-300/50'
                        : isUnlocked
                          ? 'bg-white/10 border-white/20'
                          : 'bg-black/30 border-white/5 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xl">{lvl.icon}</span>
                      <span className="text-[10px] font-bold uppercase text-white/60">
                        Lv {lvl.level}
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-white truncate">
                      {lvl.title}
                    </h4>
                    <p className="text-[10px] text-white/70 mt-1 line-clamp-2 leading-tight">
                      {lvl.perk}
                    </p>
                    {isCurrent && (
                      <span className="mt-2 inline-block px-1.5 py-0.5 rounded-sm bg-emerald-400 text-[9px] font-black text-emerald-950">
                        Current
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* POPUP CELEBRATION TOAST */}
        {/* ========================================================================= */}
        <AnimatePresence>
          {celebrationToast && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.9 }}
              className="fixed bottom-8 right-8 z-50 max-w-md bg-emerald-950/95 border-2 border-emerald-400/80 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl text-white space-y-1.5"
              style={{ boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(52, 211, 153, 0.4)' }}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <h4 className="text-sm font-extrabold text-emerald-200">
                  {celebrationToast.title}
                </h4>
              </div>
              <p className="text-xs text-white/80">
                {celebrationToast.message}
              </p>
              <div className="pt-1 flex items-center justify-between text-[11px] font-bold text-emerald-300 border-t border-white/10">
                <span>💧 +{celebrationToast.drops} Eco Drops</span>
                <span>🧠 +{celebrationToast.points} LP</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
