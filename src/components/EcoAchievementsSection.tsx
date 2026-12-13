import React, { useState, useRef } from 'react';
import {
  Award,
  Sparkles,
  Download,
  CheckCircle2,
  Lock,
  Leaf,
  Droplet,
  Trees,
  ShieldCheck,
  Calendar,
  User,
  Zap,
  Globe,
  Share2,
  FileCheck,
  ChevronRight,
  TrendingUp,
  RefreshCw,
  Crown,
  HeartHandshake
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface AchievementBadge {
  id: string;
  name: 'Eco Beginner' | 'Green Learner' | 'Forest Builder' | 'Nature Guardian' | 'Planet Protector';
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  description: string;
  criteria: string;
  iconSymbol: string;
  unlocked: boolean;
  unlockedAt?: string;
  ecoScoreRequired: number;
  learningScoreRequired: number;
  ecoDropsReward: number;
  perks: string[];
}

const INITIAL_BADGES: AchievementBadge[] = [
  {
    id: 'badge-1',
    name: 'Eco Beginner',
    tier: 'Bronze',
    description: 'Initiated the sustainable study journey with on-device local vector retrieval and zero cloud waste.',
    criteria: 'Execute first 5 Offline PDF RAG queries and achieve > 80% Recall Accuracy.',
    iconSymbol: '🌱',
    unlocked: true,
    unlockedAt: 'August 18, 2026',
    ecoScoreRequired: 80,
    learningScoreRequired: 75,
    ecoDropsReward: 150,
    perks: ['Basic Bio-Reserve Canopy Seedling', 'Carbon Telemetry Access']
  },
  {
    id: 'badge-2',
    name: 'Green Learner',
    tier: 'Silver',
    description: 'Mastered the "Try Before AI" protocol by actively writing conceptual answers before viewing AI syntheses.',
    criteria: 'Complete 10 Try Before AI challenges with verified textbook citations.',
    iconSymbol: '🌿',
    unlocked: true,
    unlockedAt: 'August 21, 2026',
    ecoScoreRequired: 88,
    learningScoreRequired: 85,
    ecoDropsReward: 350,
    perks: ['Silver Foliage Aura', '+15% Eco Drops Multiplier']
  },
  {
    id: 'badge-3',
    name: 'Forest Builder',
    tier: 'Gold',
    description: 'Planted over 100 virtual bio-reserve trees through active recall mastery and 14-day study streaks.',
    criteria: 'Accumulate > 2,500 Eco Drops and plant 100+ trees with 0.00g cloud compute waste.',
    iconSymbol: '🌲',
    unlocked: true,
    unlockedAt: 'August 23, 2026',
    ecoScoreRequired: 94,
    learningScoreRequired: 90,
    ecoDropsReward: 750,
    perks: ['Canopy Shading Expansion', 'Unlocks Emerald Certificate Tier']
  },
  {
    id: 'badge-4',
    name: 'Nature Guardian',
    tier: 'Platinum',
    description: 'Achieved complete zero-waste learning efficiency across Computer Networks, ML, and Operating Systems.',
    criteria: 'Maintain > 95% Learning Score and prevent > 5.0 kg of cloud datacenter carbon emissions.',
    iconSymbol: '🛡️',
    unlocked: true,
    unlockedAt: 'August 24, 2026',
    ecoScoreRequired: 97,
    learningScoreRequired: 95,
    ecoDropsReward: 1200,
    perks: ['Botanical Platinum Crest', 'Priority Vector Compression']
  },
  {
    id: 'badge-5',
    name: 'Planet Protector',
    tier: 'Diamond',
    description: 'The supreme echelon of sustainable engineering scholarship. Exemplary carbon balance and academic perfection.',
    criteria: 'Achieve 98.4+ Eco Score, 96.8+ Learning Score, and complete all 5 smart quiz categories.',
    iconSymbol: '🌍',
    unlocked: true,
    unlockedAt: 'August 24, 2026',
    ecoScoreRequired: 98,
    learningScoreRequired: 96,
    ecoDropsReward: 2000,
    perks: ['Golden Botanical Seal of Honor', 'Lifetime Bio-Reserve Guardian Title']
  }
];

export const EcoAchievementsSection: React.FC = () => {
  const [badges, setBadges] = useState<AchievementBadge[]>(INITIAL_BADGES);
  const [selectedBadge, setSelectedBadge] = useState<AchievementBadge>(INITIAL_BADGES[4]);
  
  // Certificate Customization State
  const [studentName, setStudentName] = useState<string>('Hanish Mashaik');
  const [institutionName, setInstitutionName] = useState<string>('Faculty of Engineering & Computer Science');
  const [certificateDate, setCertificateDate] = useState<string>('August 24, 2026');
  const [learningScore] = useState<number>(96.8);
  const [ecoScore] = useState<number>(98.4);
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState<boolean>(false);

  // Unlock Animation Overlay State
  const [showUnlockAnimation, setShowUnlockAnimation] = useState<boolean>(false);
  const [animatingBadge, setAnimatingBadge] = useState<AchievementBadge | null>(null);

  const certificateRef = useRef<HTMLDivElement>(null);

  // Trigger rich botanical unlock animation
  const triggerUnlockCelebration = (badge: AchievementBadge) => {
    setAnimatingBadge(badge);
    setShowUnlockAnimation(true);
  };

  // Download printable botanical certificate HTML/PDF preview
  const handleDownloadCertificate = () => {
    setIsGeneratingCertificate(true);

    setTimeout(() => {
      const unlockedCount = badges.filter((b) => b.unlocked).length;
      const certificateContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>EcoRAG Student - Botanical Honors Certificate - ${studentName}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Playfair+Display:ital,wght@0,600;0,800;1,400&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: #061a14;
      color: #0f291e;
      font-family: 'Plus Jakarta Sans', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 40px 20px;
    }
    .cert-frame {
      width: 1050px;
      height: 740px;
      background: #fcfdfa;
      border: 14px solid #0d3829;
      box-shadow: 0 35px 70px rgba(0,0,0,0.6);
      position: relative;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 4px;
    }
    .inner-border {
      position: absolute;
      inset: 12px;
      border: 2px solid #2d6a4f;
      border-style: double;
      border-width: 4px;
      pointer-events: none;
    }
    .corner-leaf {
      position: absolute;
      font-size: 28px;
      color: #2d6a4f;
    }
    .corner-tl { top: 18px; left: 18px; }
    .corner-tr { top: 18px; right: 18px; }
    .corner-bl { bottom: 18px; left: 18px; }
    .corner-br { bottom: 18px; right: 18px; }
    
    .cert-header {
      text-align: center;
      margin-top: 10px;
    }
    .badge-pill {
      display: inline-block;
      background: #e8f5e9;
      color: #1b4332;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 50px;
      border: 1px solid #74c69d;
      margin-bottom: 12px;
    }
    .cert-title {
      font-family: 'Cinzel', serif;
      font-size: 34px;
      font-weight: 900;
      color: #081c15;
      letter-spacing: 3px;
      text-transform: uppercase;
    }
    .cert-subtitle {
      font-size: 14px;
      color: #40916c;
      font-weight: 700;
      letter-spacing: 1px;
      margin-top: 4px;
    }
    
    .cert-body {
      text-align: center;
      margin: 15px 0;
    }
    .presented-text {
      font-size: 14px;
      color: #52796f;
      font-style: italic;
      font-family: 'Playfair Display', serif;
    }
    .student-name {
      font-family: 'Playfair Display', serif;
      font-size: 42px;
      font-weight: 800;
      color: #1b4332;
      border-bottom: 2px solid #52b788;
      display: inline-block;
      padding: 4px 40px;
      margin: 8px 0;
    }
    .cert-description {
      font-size: 13px;
      color: #2d3748;
      max-width: 760px;
      margin: 10px auto;
      line-height: 1.6;
    }
    
    .scores-grid {
      display: flex;
      justify-content: center;
      gap: 30px;
      margin: 16px 0;
    }
    .score-card {
      background: #f0fdf4;
      border: 1.5px solid #86efac;
      padding: 10px 24px;
      border-radius: 12px;
      text-align: center;
    }
    .score-val {
      font-size: 24px;
      font-weight: 900;
      color: #14532d;
      font-family: 'Cinzel', serif;
    }
    .score-lbl {
      font-size: 10px;
      text-transform: uppercase;
      font-weight: 800;
      color: #166534;
      letter-spacing: 1px;
    }
    
    .cert-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding: 0 30px 10px;
      border-top: 1px solid #d8f3dc;
      padding-top: 16px;
    }
    .seal-box {
      text-align: center;
    }
    .gold-seal {
      width: 70px;
      height: 70px;
      background: radial-gradient(circle, #fde047 0%, #ca8a04 80%, #854d0e 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #422006;
      font-weight: 900;
      font-size: 11px;
      border: 3px dashed #713f12;
      box-shadow: 0 4px 10px rgba(0,0,0,0.15);
      margin: 0 auto 4px;
    }
    .sig-line {
      width: 180px;
      border-bottom: 1.5px solid #2d6a4f;
      margin-bottom: 6px;
    }
    .sig-label {
      font-size: 11px;
      font-weight: 700;
      color: #1b4332;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .sig-sub {
      font-size: 9px;
      color: #52796f;
    }
    @media print {
      body { background: transparent; padding: 0; }
      .cert-frame { box-shadow: none; width: 100%; height: 100vh; border-width: 8px; }
    }
  </style>
</head>
<body>
  <div class="cert-frame">
    <div class="inner-border"></div>
    <div class="corner-leaf corner-tl">🌿</div>
    <div class="corner-leaf corner-tr">🌿</div>
    <div class="corner-leaf corner-bl">🌿</div>
    <div class="corner-leaf corner-br">🌿</div>
    
    <div class="cert-header">
      <div class="badge-pill">🌿 EcoRAG Student • Global Green Scholarship</div>
      <h1 class="cert-title">Certificate of Ecological Mastery</h1>
      <p class="cert-subtitle">Sustainable Artificial Intelligence & Academic Excellence</p>
    </div>
    
    <div class="cert-body">
      <p class="presented-text">This official botanical honors citation is proudly conferred upon</p>
      <h2 class="student-name">${studentName}</h2>
      <p style="font-size: 12px; font-weight: 600; color: #2d6a4f; margin-bottom: 6px;">${institutionName}</p>
      <p class="cert-description">
        For pioneering zero-waste cognitive learning, mastering on-device curriculum retrieval across Computer Networks, Machine Learning, and Operating Systems, and unlocking <strong>${unlockedCount} of 5 Botanical Honors Badges</strong> with 0.00g cloud GPU waste.
      </p>
      
      <div class="scores-grid">
        <div class="score-card">
          <div class="score-val">${learningScore} / 100</div>
          <div class="score-lbl">Learning Score (A+)</div>
        </div>
        <div class="score-card">
          <div class="score-val">${ecoScore} / 100</div>
          <div class="score-lbl">Eco Efficiency Score</div>
        </div>
        <div class="score-card">
          <div class="score-val">Planet Protector</div>
          <div class="score-lbl">Highest Badge Tier</div>
        </div>
        <div class="score-card">
          <div class="score-val">3,840 💧</div>
          <div class="score-lbl">Eco Drops Minted</div>
        </div>
      </div>
    </div>
    
    <div class="cert-footer">
      <div>
        <div class="sig-line"></div>
        <div class="sig-label">Prof. S. R. Thorne</div>
        <div class="sig-sub">Chair of Sustainable Computing</div>
      </div>
      
      <div class="seal-box">
        <div class="gold-seal">OFFICIAL<br>GREEN<br>SEAL</div>
        <div style="font-size: 9px; font-weight: 800; color: #1b4332;">VERIFIED ON-DEVICE</div>
      </div>
      
      <div style="text-align: right;">
        <div class="sig-line" style="margin-left: auto;"></div>
        <div class="sig-label">${certificateDate}</div>
        <div class="sig-sub">Issued under EcoRAG Green Protocol v4.2</div>
      </div>
    </div>
  </div>
</body>
</html>`;

      const blob = new Blob([certificateContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `EcoRAG_Botanical_Mastery_Certificate_${studentName.replace(/\s+/g, '_')}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setIsGeneratingCertificate(false);
    }, 600);
  };

  return (
    <div id="eco-achievements-page" className="space-y-12 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* ======================================================= */}
      {/* 1. UNLOCK ANIMATION OVERLAY (FLOWER BLOOM + BUTTERFLIES) */}
      {/* ======================================================= */}
      <AnimatePresence>
        {showUnlockAnimation && animatingBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            {/* Swirling Leaves Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i / 24) * 360;
                const distance = 160 + (i % 3) * 80;
                return (
                  <motion.div
                    key={i}
                    initial={{
                      x: 0,
                      y: 0,
                      scale: 0,
                      rotate: 0,
                      opacity: 1
                    }}
                    animate={{
                      x: Math.cos((angle * Math.PI) / 180) * distance,
                      y: Math.sin((angle * Math.PI) / 180) * distance,
                      scale: [0, 1.2, 0.9],
                      rotate: 360 + angle * 2,
                      opacity: [0, 1, 0.8]
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: i * 0.05
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400"
                  >
                    <Leaf className="w-6 h-6 fill-emerald-500/60" />
                  </motion.div>
                );
              })}

              {/* Butterflies Fluttering */}
              {Array.from({ length: 6 }).map((_, i) => {
                const delay = i * 0.3;
                return (
                  <motion.div
                    key={`bf-${i}`}
                    initial={{ x: -100, y: (i - 3) * 60, opacity: 0, scale: 0.8 }}
                    animate={{
                      x: [ -120, 0, 150, 300 ],
                      y: [ (i - 3) * 60, (i - 3) * 40 - 30, (i - 3) * 80 + 20, (i - 3) * 50 ],
                      opacity: [ 0, 1, 1, 0 ],
                      scale: [ 0.8, 1.2, 1, 0.7 ]
                    }}
                    transition={{
                      duration: 3.2,
                      delay,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="absolute top-1/2 left-1/4 text-2xl drop-shadow-lg"
                  >
                    🦋
                  </motion.div>
                );
              })}
            </div>

            {/* Central Blooming Flower Modal Card */}
            <motion.div
              initial={{ scale: 0.6, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.6, y: 40, opacity: 0 }}
              className="relative max-w-lg w-full bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 border-2 border-emerald-400/80 rounded-3xl p-8 text-center text-white shadow-2xl space-y-6 overflow-hidden z-10"
            >
              {/* Radial Bloom Ring Background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.25)_0%,transparent_70%)] pointer-events-none" />

              {/* Blooming Flower Graphic */}
              <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
                {/* Petals Blooming SVG Animation */}
                <motion.div
                  initial={{ rotate: 0, scale: 0.2 }}
                  animate={{ rotate: 180, scale: 1 }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                  className="absolute inset-0 flex items-center justify-center text-emerald-400 opacity-60"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                    <circle cx="50" cy="30" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="70" cy="50" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="50" cy="70" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="30" cy="50" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="64" cy="36" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="64" cy="64" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="36" cy="64" r="14" fill="currentColor" opacity="0.8" />
                    <circle cx="36" cy="36" r="14" fill="currentColor" opacity="0.8" />
                  </svg>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 text-slate-950 flex items-center justify-center text-4xl shadow-xl border-2 border-white/80"
                >
                  {animatingBadge.iconSymbol}
                </motion.div>
              </div>

              {/* Title & Celebration Text */}
              <div className="space-y-2 relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Honors Badge Unlocked</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-['Outfit',sans-serif] text-white">
                  {animatingBadge.name}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-200/90 max-w-sm mx-auto leading-relaxed">
                  {animatingBadge.description}
                </p>
              </div>

              {/* Reward Drops Pill */}
              <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Unlocked Reward:</span>
                <span className="font-black text-emerald-300 flex items-center gap-1.5">
                  <Droplet className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                  +{animatingBadge.ecoDropsReward} Eco Drops Minted
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowUnlockAnimation(false)}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider cursor-pointer shadow-lg shadow-emerald-500/30 transition-colors"
              >
                Claim Botanical Honor & Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================= */}
      {/* 2. SECTION HEADER */}
      {/* ======================================================= */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-emerald-100 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300/80 text-emerald-900 text-xs font-black shadow-2xs">
            <Award className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Step 10: Eco Honors & Botanical Certificates</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700 font-semibold">5 Tiers of Ecological Excellence</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
            Eco Achievements & <span className="text-emerald-600">Certificates</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Every offline PDF query, zero-waste prompt, and active recall test earns points toward recognized botanical badges. Generate and download your official <strong>Green Botanical Honors Certificate</strong> below.
          </p>
        </div>

        {/* Global Summary Pill */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-emerald-200 shadow-sm shrink-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
            <Crown className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 block uppercase">Badges Unlocked</span>
            <span className="text-base font-black text-slate-900">
              {badges.filter((b) => b.unlocked).length} of {badges.length} Complete
            </span>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 3. ACHIEVEMENT BADGES GRID */}
      {/* ======================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <span>Official Eco Achievement Badges (5 Tiers)</span>
          </h2>
          <span className="text-xs text-slate-500">
            Click any badge to inspect criteria or replay the blooming unlock animation
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {badges.map((badge) => {
            const isSelected = selectedBadge.id === badge.id;
            return (
              <div
                key={badge.id}
                onClick={() => setSelectedBadge(badge)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-b from-emerald-950 to-slate-900 text-white border-emerald-400 shadow-xl ring-2 ring-emerald-500/30'
                    : 'bg-white hover:bg-emerald-50/40 text-slate-900 border-emerald-100 hover:border-emerald-300 shadow-md'
                }`}
              >
                {/* Top Badge Icon & Tier Badge */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${
                      isSelected
                        ? 'bg-emerald-500/20 border border-emerald-400/40'
                        : 'bg-emerald-50 border border-emerald-100 group-hover:scale-105 transition-transform'
                    }`}>
                      <span>{badge.iconSymbol}</span>
                    </div>

                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider ${
                      isSelected
                        ? 'bg-emerald-400 text-emerald-950'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {badge.tier}
                    </span>
                  </div>

                  <h3 className={`text-base font-black font-['Outfit',sans-serif] ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {badge.name}
                  </h3>

                  <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isSelected ? 'text-emerald-200/80' : 'text-slate-500'}`}>
                    {badge.description}
                  </p>
                </div>

                {/* Bottom Action / Unlocked Indicator */}
                <div className="pt-4 border-t mt-4 border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className={`text-[11px] font-bold flex items-center gap-1 ${
                    badge.unlocked
                      ? isSelected ? 'text-emerald-300' : 'text-emerald-600'
                      : 'text-slate-400'
                  }`}>
                    {badge.unlocked ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Unlocked</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </>
                    )}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerUnlockCelebration(badge);
                    }}
                    title="Watch blooming flower and butterfly unlock celebration"
                    className={`p-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/30 hover:bg-emerald-500/50 text-emerald-300'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    🌸 Replay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================= */}
      {/* 4. SELECTED BADGE DETAIL CARD */}
      {/* ======================================================= */}
      {selectedBadge && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 border border-emerald-200 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center text-5xl shadow-lg border-2 border-white shrink-0">
              {selectedBadge.iconSymbol}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-black uppercase tracking-wider">
                  {selectedBadge.tier} Tier
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Unlocked on {selectedBadge.unlockedAt}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                {selectedBadge.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                {selectedBadge.criteria}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
            <button
              onClick={() => triggerUnlockCelebration(selectedBadge)}
              className="px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-black flex items-center gap-2 shadow-md cursor-pointer transition-colors"
            >
              <span>🌸 Flower Bloom & Butterfly Animation</span>
            </button>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 5. DOWNLOADABLE BOTANICAL CERTIFICATE STUDIO */}
      {/* ======================================================= */}
      <div className="space-y-6 pt-4">
        
        {/* Certificate Studio Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif] flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-emerald-600" />
              <span>Green Botanical Premium Certificate</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Customizable with your student name, verified eco score, and official sustainable credentials.
            </p>
          </div>

          <button
            id="download-botanical-certificate-btn"
            onClick={handleDownloadCertificate}
            disabled={isGeneratingCertificate}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2.5 shadow-xl shadow-emerald-700/20 cursor-pointer transition-all shrink-0"
          >
            {isGeneratingCertificate ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Minting High-Res Botanical Certificate...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Official Certificate (.HTML / PDF)</span>
              </>
            )}
          </button>
        </div>

        {/* Certificate Customization Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Student Full Name
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Hanish Mashaik"
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Department / Institution
            </label>
            <input
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder="e.g. Faculty of Engineering"
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Issue Date
            </label>
            <input
              type="text"
              value={certificateDate}
              onChange={(e) => setCertificateDate(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Live Visual Certificate Preview (Botanical Theme) */}
        <div className="p-4 sm:p-8 rounded-3xl bg-slate-950 flex items-center justify-center overflow-x-auto shadow-2xl">
          
          <div
            ref={certificateRef}
            className="w-[850px] min-w-[750px] h-[580px] bg-[#fcfdfa] border-[12px] border-[#0d3829] rounded-md p-8 relative flex flex-col justify-between text-[#0f291e] shadow-2xl select-none"
          >
            {/* Inner Double Border */}
            <div className="absolute inset-2 border-2 border-[#2d6a4f] border-double pointer-events-none" />

            {/* Corner Botanical Foliage */}
            <span className="absolute top-4 left-4 text-2xl text-emerald-800">🌿</span>
            <span className="absolute top-4 right-4 text-2xl text-emerald-800">🌿</span>
            <span className="absolute bottom-4 left-4 text-2xl text-emerald-800">🌿</span>
            <span className="absolute bottom-4 right-4 text-2xl text-emerald-800">🌿</span>

            {/* Certificate Header */}
            <div className="text-center space-y-1 mt-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-[10px] font-black uppercase tracking-widest">
                🌿 EcoRAG Student • Global Green Scholarship
              </span>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-widest font-serif pt-1">
                Certificate of Ecological Mastery
              </h3>
              <p className="text-xs font-bold text-emerald-700 tracking-wide">
                Sustainable Artificial Intelligence & Academic Excellence
              </p>
            </div>

            {/* Certificate Body */}
            <div className="text-center space-y-2 my-auto">
              <p className="text-xs italic text-slate-500 font-serif">
                This official botanical honors citation is proudly conferred upon
              </p>
              
              <div className="inline-block border-b-2 border-emerald-600 px-8 py-1">
                <h4 className="text-3xl font-bold text-emerald-950 font-serif">
                  {studentName || 'Student Name'}
                </h4>
              </div>

              <p className="text-[11px] font-bold text-emerald-800">
                {institutionName}
              </p>

              <p className="text-xs text-slate-600 max-w-xl mx-auto leading-relaxed pt-1">
                For pioneering zero-waste cognitive learning, mastering on-device curriculum retrieval across Computer Networks, Machine Learning, and Operating Systems with 0.00g cloud GPU waste.
              </p>

              {/* Badges and Scores Pill Strip */}
              <div className="flex items-center justify-center gap-3 pt-3">
                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <span className="text-sm font-black text-emerald-950 font-serif">{learningScore} / 100</span>
                  <span className="text-[9px] block uppercase font-bold text-emerald-700">Learning Score</span>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <span className="text-sm font-black text-emerald-950 font-serif">{ecoScore} / 100</span>
                  <span className="text-[9px] block uppercase font-bold text-emerald-700">Eco Score (A+)</span>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <span className="text-sm font-black text-emerald-950 font-serif">5 Badges</span>
                  <span className="text-[9px] block uppercase font-bold text-emerald-700">Planet Protector</span>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <span className="text-sm font-black text-emerald-950 font-serif">3,840 💧</span>
                  <span className="text-[9px] block uppercase font-bold text-emerald-700">Eco Drops</span>
                </div>
              </div>
            </div>

            {/* Certificate Footer with Golden Seal */}
            <div className="flex items-end justify-between px-6 pt-2 border-t border-emerald-100">
              <div className="text-left space-y-1">
                <div className="w-36 border-b border-emerald-800" />
                <span className="text-[10px] font-bold uppercase text-emerald-950 block">Prof. S. R. Thorne</span>
                <span className="text-[8px] text-slate-500 block">Chair of Sustainable Computing</span>
              </div>

              {/* Gold Seal Center */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-600 text-amber-950 border-2 border-dashed border-amber-800 flex flex-col items-center justify-center font-black text-[9px] leading-tight shadow-lg">
                <span>GREEN</span>
                <span>SEAL</span>
                <span className="text-[7px]">VERIFIED</span>
              </div>

              <div className="text-right space-y-1">
                <div className="w-36 border-b border-emerald-800 ml-auto" />
                <span className="text-[10px] font-bold uppercase text-emerald-950 block">{certificateDate}</span>
                <span className="text-[8px] text-slate-500 block">EcoRAG Green Protocol v4.2</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
