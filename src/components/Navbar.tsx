import React, { useState, useRef, useEffect } from 'react';
import { Leaf, Search, Menu, X, Sparkles, WifiOff, Globe, Award, HelpCircle, BarChart3, ChevronRight } from 'lucide-react';
import { NavItem, SearchTopic } from '../types';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenThinkModal: () => void;
  onStartPresentation?: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'Leaf' },
  { id: 'offline-study', label: 'Offline Study', icon: 'WifiOff', badge: 'Zero CO₂' },
  { id: 'online-study', label: 'Online Study', icon: 'Globe', badge: 'Eco-RAG' },
  { id: 'architecture', label: 'Architecture', icon: 'Layers', badge: 'Flow Diagram' },
  { id: 'eco-progress', label: 'Eco Progress', icon: 'BarChart3' },
  { id: 'quiz', label: 'Learn & Practice', icon: 'HelpCircle', badge: 'Try Before AI' },
  { id: 'achievements', label: 'Achievements', icon: 'Award', badge: '8 Unlocked' },
];

const SUGGESTED_TOPICS: SearchTopic[] = [
  { id: '1', title: 'Carbon-Neutral Machine Learning Basics', category: 'eco', offlineReady: true, carbonSavings: '0.04g CO₂' },
  { id: '2', title: 'Vector Embeddings & Local Retrieval', category: 'offline', offlineReady: true, carbonSavings: '0.03g CO₂' },
  { id: '3', title: 'Cellular Respiration & Photosynthesis', category: 'offline', offlineReady: true, carbonSavings: '0.05g CO₂' },
  { id: '4', title: 'Renewable Energy Storage Tech', category: 'online', offlineReady: false, carbonSavings: '0.02g CO₂' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange, onOpenThinkModal, onStartPresentation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredTopics = SUGGESTED_TOPICS.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pb-2 transition-all duration-300">
      <div
        id="nature-navbar"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 backdrop-blur-xl ${
          isScrolled
            ? 'bg-white/95 shadow-xl shadow-emerald-950/10 border border-emerald-200/80 py-2.5 px-4 sm:px-5'
            : 'bg-white/90 shadow-lg shadow-emerald-950/8 border border-emerald-200/70 py-3 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-2 lg:gap-4">
          {/* Brand / Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => onTabChange('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform duration-300">
              <Leaf className="w-5 h-5 text-white transform -rotate-12 group-hover:rotate-0 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 flex items-center gap-1.5 font-['Outfit',sans-serif]">
                EcoRAG <span className="text-emerald-600 font-extrabold">Student</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onTabChange(item.id)}
                  className={`relative px-2.5 py-1.5 rounded-xl text-[13px] font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap nav-link ${
                    isActive
                      ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/25 border border-emerald-600'
                      : 'text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`hidden 2xl:inline-flex px-1.5 py-0.5 text-[10px] font-bold rounded-full leading-none border ${
                        isActive
                          ? 'bg-white/20 text-white border-white/30'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Search Bar with Green Leaf Search Icon */}
          <div ref={searchRef} className="relative flex-1 max-w-[200px] hidden md:block xl:hidden 2xl:block">
            <div className="relative flex items-center">
              <div className="absolute left-3 flex items-center pointer-events-none text-emerald-600">
                <Leaf className="w-4 h-4 text-emerald-600" />
              </div>
              <input
                id="navbar-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search study topics..."
                className="w-full pl-9 pr-10 py-1.5 rounded-full text-xs sm:text-sm bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder:text-slate-500 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all duration-200"
              />
              <div className="absolute right-2.5 flex items-center">
                <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500 bg-white rounded border border-slate-200">
                  ⌘K
                </span>
              </div>
            </div>

            {/* Search Dropdown Modal */}
            {isSearchFocused && (
              <div className="absolute top-full mt-2 left-0 right-0 min-w-[280px] bg-white/98 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-emerald-200 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800 border-b border-emerald-100">
                  <span>Eco-Indexed Study Modules</span>
                  <span className="text-emerald-600">Offline Instant</span>
                </div>
                <div className="mt-2 space-y-1 max-h-60 overflow-y-auto">
                  {filteredTopics.length > 0 ? (
                    filteredTopics.map((topic) => (
                      <button
                        key={topic.id}
                        id={`search-topic-${topic.id}`}
                        onClick={() => {
                          setSearchQuery(topic.title);
                          setIsSearchFocused(false);
                        }}
                        className="w-full text-left p-2 rounded-xl hover:bg-emerald-50 transition-colors flex items-center justify-between group cursor-pointer text-slate-900"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
                            {topic.offlineReady ? <WifiOff className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 group-hover:text-emerald-800">
                              {topic.title}
                            </p>
                            <span className="text-[10px] text-emerald-700 font-medium">
                              Saves {topic.carbonSavings}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-center text-xs text-slate-500">
                      Press enter to search eco-knowledge base for &quot;{searchQuery}&quot;
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Eco Status Pill & Judge Mode Action */}
          <div className="flex items-center gap-1.5 shrink-0">
            {onStartPresentation && (
              <button
                id="navbar-presentation-mode-btn"
                onClick={onStartPresentation}
                title="Launch Fullscreen Engineers' Day Presentation & Storytelling Mode"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 transition-all text-xs font-black shadow-sm cursor-pointer hover:scale-105 whitespace-nowrap"
              >
                <span>🎬</span>
                <span className="hidden 2xl:inline">Presentation Mode</span>
                <span className="hidden md:inline 2xl:hidden">Demo</span>
              </button>
            )}

            <button
              id="navbar-judge-dashboard-btn"
              onClick={() => onTabChange('judge')}
              title="Open Engineers' Day Presentation Dashboard (/judge)"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-100 hover:bg-emerald-200/80 text-emerald-900 border border-emerald-300 transition-all text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap"
            >
              <span>⚖️</span>
              <span className="hidden sm:inline">/judge</span>
            </button>

            <button
              id="eco-status-pill-btn"
              onClick={onOpenThinkModal}
              title="Click to view responsible AI guidelines"
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-slate-800 border border-emerald-200 transition-all text-xs font-semibold shadow-xs cursor-pointer group whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Eco Level 4</span>
              <span className="text-slate-300 font-normal">|</span>
              <span className="text-emerald-700 font-bold group-hover:text-emerald-800">98% Green</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200/80 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden pt-3 pb-2 mt-3 border-t border-emerald-100 space-y-1">
            {/* Mobile Search */}
            <div className="md:hidden mb-3">
              <div className="relative flex items-center">
                <Leaf className="w-4 h-4 text-emerald-600 absolute left-3" />
                <input
                  type="text"
                  placeholder="What would you like to learn today?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-slate-100 border border-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                  activeTab === item.id
                    ? 'bg-emerald-700 text-white shadow-xs border border-emerald-600'
                    : 'text-slate-800 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                      activeTab === item.id
                        ? 'bg-white/20 text-white border-white/30'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ))}

            {onStartPresentation && (
              <button
                onClick={() => {
                  onStartPresentation();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-black bg-amber-400 text-slate-950 shadow-md cursor-pointer mt-2"
              >
                <div className="flex items-center gap-2">
                  <span>🎬</span>
                  <span>Engineers' Day Presentation Mode</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-950 text-amber-300 font-bold uppercase">
                  11 Steps
                </span>
              </button>
            )}

            <button
              onClick={() => {
                onTabChange('judge');
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-bold text-emerald-900 bg-emerald-100 border border-emerald-300 cursor-pointer mt-2"
            >
              <span>⚖️ Engineers&apos; Day /judge Dashboard</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700 text-white font-black">
                JUDGES
              </span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
