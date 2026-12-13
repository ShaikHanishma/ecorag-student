/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ThinkBeforeGenerateSection } from './components/ThinkBeforeGenerateSection';
import { EcoProgressSection } from './components/EcoProgressSection';
import { NatureChatbotSection } from './components/NatureChatbotSection';
import { OnlineStudyHubSection } from './components/OnlineStudyHubSection';
import { EcosystemSection } from './components/EcosystemSection';
import { ThinkBeforeModal } from './components/ThinkBeforeModal';
import { Footer } from './components/Footer';
import { JudgeDashboard } from './components/JudgeDashboard';
import { LearnAndPracticeSection } from './components/LearnAndPracticeSection';
import { EcoAchievementsSection } from './components/EcoAchievementsSection';
import { ArchitecturePage } from './components/ArchitecturePage';
import { PresentationMode } from './components/PresentationMode';
import { 
  WifiOff, 
  Globe, 
  BarChart3, 
  HelpCircle, 
  Award, 
  Leaf, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  Database,
  Cpu,
  Trees,
  Scale,
  Layers
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/judge' || path.startsWith('/judge') || hash === '#judge') {
        return 'judge';
      }
    }
    return 'home';
  });

  const [isThinkModalOpen, setIsThinkModalOpen] = useState<boolean>(false);
  const [isPresentationModeOpen, setIsPresentationModeOpen] = useState<boolean>(false);

  // Sync URL changes (e.g. browser back/forward or typing /judge)
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/judge' || path.startsWith('/judge') || hash === '#judge') {
        setActiveTab('judge');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      if (tab === 'judge') {
        window.history.pushState(null, '', '/judge');
      } else {
        if (window.location.pathname === '/judge') {
          window.history.pushState(null, '', '/');
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToEcosystem = () => {
    const el = document.getElementById('ecosystem-restoration-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToThinkSection = () => {
    const el = document.getElementById('think-before-generate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToOfflineChatbot = () => {
    const el = document.getElementById('offline-study-chatbot-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleTabChange('offline-study');
    }
  };

  const handleStartLearning = () => {
    scrollToThinkSection();
  };

  // If in Presentation / Judge Mode, show the JudgeDashboard cleanly
  if (activeTab === 'judge') {
    return (
      <JudgeDashboard onBackToHome={() => handleTabChange('home')} />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfdfc] text-slate-800 relative selection:bg-emerald-500 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. Nature Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenThinkModal={() => setIsThinkModalOpen(true)}
        onStartPresentation={() => setIsPresentationModeOpen(true)}
      />

      {/* 2. Main Content View */}
      <main className="flex-1 w-full">
        {activeTab === 'home' ? (
          <>
            {/* Step 1: Homepage Hero Section */}
            <HeroSection
              onStartLearning={handleStartLearning}
              onThinkBeforeGenerate={scrollToThinkSection}
              onScrollToEcosystem={scrollToEcosystem}
              onStartPresentation={() => setIsPresentationModeOpen(true)}
            />

            {/* Step 2: Think Before You Generate (Interactive Living Biome Slider) */}
            <ThinkBeforeGenerateSection
              onStartLearningResponsibly={scrollToOfflineChatbot}
            />

            {/* Step 3: Eco Progress — Eco Bucket & Tree Growth Game */}
            <EcoProgressSection
              onExploreQuizzes={() => handleTabChange('quiz')}
            />

            {/* Step 4: Premium Nature Chatbot UI & Step 5: Offline PDF RAG Module */}
            <NatureChatbotSection onOpenOnlineStudy={() => handleTabChange('online-study')} />

            {/* Step 6: Online Study Hub */}
            <OnlineStudyHubSection />

            {/* Step 9: Learn & Practice Smart Quiz Module */}
            <LearnAndPracticeSection />

            {/* Step 10: Eco Achievements & Botanical Certificates */}
            <section className="py-16 sm:py-20 border-t border-emerald-100/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <EcoAchievementsSection />
              </div>
            </section>

            {/* Step 11: System Architecture & Flow Pipeline */}
            <section className="py-16 sm:py-20 border-t border-emerald-100/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ArchitecturePage />
              </div>
            </section>

            {/* Ecosystem Restoration Section */}
            <EcosystemSection
              onStartLearning={scrollToOfflineChatbot}
              onExploreOffline={() => handleTabChange('offline-study')}
            />
          </>
        ) : (
          /* Sub-views with Apple-grade polish for nav tabs */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
            <button
              onClick={() => handleTabChange('home')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-bold shadow-2xs hover:bg-emerald-50 mb-8 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Eco Homepage</span>
            </button>

            {activeTab === 'offline-study' && (
              <div className="space-y-8">
                <NatureChatbotSection onOpenOnlineStudy={() => handleTabChange('online-study')} />
                <div className="glass-panel bg-white/90 rounded-3xl p-8 border border-emerald-200 shadow-xl space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      <WifiOff className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Zero Carbon Footprint
                      </span>
                      <h2 className="text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                        Offline Pre-Indexed Curriculums
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600">
                    Pre-indexed educational packs stored directly on your device. Query vectors locally without internet or server emissions.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <span className="font-bold text-sm text-emerald-950 block">Biology & Ecology 101</span>
                      <span className="text-xs text-slate-500">14 Chapters • 0g CO₂ / query • Cached</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                      <span className="font-bold text-sm text-emerald-950 block">Computer Science & Algorithms</span>
                      <span className="text-xs text-slate-500">22 Chapters • 0g CO₂ / query • Cached</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'online-study' && (
              <div className="space-y-8">
                <OnlineStudyHubSection />
              </div>
            )}

            {activeTab === 'eco-progress' && (
              <div className="space-y-8">
                <EcoProgressSection onExploreQuizzes={() => setActiveTab('quiz')} />
                <div className="glass-panel bg-white/90 rounded-3xl p-8 border border-emerald-200 shadow-xl space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Telemetry & Statistics
                      </span>
                      <h2 className="text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                        Your Eco Learning Analytics
                      </h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-emerald-200">
                      <span className="text-xs font-bold text-slate-400 block uppercase">Total Inquiries</span>
                      <span className="text-2xl font-bold text-slate-900">142 Queries</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-emerald-200">
                      <span className="text-xs font-bold text-slate-400 block uppercase">Offline Share</span>
                      <span className="text-2xl font-bold text-emerald-600">82% Local</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-emerald-200">
                      <span className="text-xs font-bold text-slate-400 block uppercase">Carbon Offset</span>
                      <span className="text-2xl font-bold text-teal-600">1.84 kg CO₂</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="space-y-8">
                <LearnAndPracticeSection />
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="space-y-8">
                <EcoAchievementsSection />
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-8">
                <ArchitecturePage />
              </div>
            )}
          </div>
        )}
      </main>

      {/* 3. Footer */}
      <Footer
        onTabChange={handleTabChange}
        onOpenThinkModal={() => setIsThinkModalOpen(true)}
      />

      {/* 4. "Think Before You Generate" Modal */}
      <ThinkBeforeModal
        isOpen={isThinkModalOpen}
        onClose={() => setIsThinkModalOpen(false)}
        onStartLearning={handleStartLearning}
      />

      {/* 5. Fullscreen Engineers' Day Presentation Mode (11-Step Storytelling Deck) */}
      <PresentationMode
        isOpen={isPresentationModeOpen}
        onClose={() => setIsPresentationModeOpen(false)}
        onNavigateToTab={handleTabChange}
      />
    </div>
  );
}
