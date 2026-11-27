import React, { useState } from 'react';
import { 
  Search, 
  Bookmark, 
  Sparkles, 
  Type, 
  Check, 
  Film, 
  Layers, 
  Moon, 
  Sun, 
  Compass 
} from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface TasteDiveNavbarProps {
  currentTab: string;
  onSelectTab: (tab: 'movies' | 'recommender' | 'vibes' | 'similar' | 'lists' | 'watchlist') => void;
  watchlistCount: number;
  onOpenQuickSearch: () => void;
  onOpenIntro?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  hasSelectedMovie?: boolean;
  currentFont?: 'urbanist' | 'outfit' | 'jakarta' | 'inter';
  onChangeFont?: (font: 'urbanist' | 'outfit' | 'jakarta' | 'inter') => void;
}

export default function TasteDiveNavbar({
  currentTab,
  onSelectTab,
  watchlistCount,
  onOpenQuickSearch,
  onOpenIntro,
  isDarkMode = false,
  onToggleDarkMode,
  hasSelectedMovie = false,
  currentFont = 'urbanist',
  onChangeFont
}: TasteDiveNavbarProps) {
  const [isFontMenuOpen, setIsFontMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#07090E]/85 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/5 w-full text-slate-900 dark:text-white transition-all shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      
      {/* Top Banner Row: Logo, Search Bar, Quick Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Wordmark: "cine mind" with signature teal bar */}
        <button
          type="button"
          onClick={() => {
            audioSynthesizer.playHoverSound();
            onSelectTab('movies');
          }}
          className="flex items-center gap-2 group cursor-pointer text-left shrink-0 transition-transform hover:scale-102"
        >
          <div className="flex flex-col">
            <div className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center font-display drop-shadow-xs">
              <span>cine</span>
              <span className="relative ml-0.5">
                mind
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#00D1B2] rounded-full shadow-[0_0_12px_#00D1B2]" />
              </span>
            </div>
          </div>
        </button>

        {/* Center Search Input ("Find something great") */}
        <div className="flex-1 max-w-xl mx-2 sm:mx-6">
          <div
            onClick={onOpenQuickSearch}
            className="relative flex items-center w-full bg-slate-100/80 dark:bg-slate-900/80 hover:bg-slate-200/60 dark:hover:bg-slate-800/80 rounded-full px-4 py-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 cursor-pointer border border-slate-200/80 dark:border-white/10 hover:border-[#00D1B2]/50 dark:hover:border-[#00D1B2]/50 transition-all shadow-inner group"
          >
            <input
              type="text"
              readOnly
              placeholder="Find something great (Press '/' or ⌘K)"
              className="w-full bg-transparent border-none outline-none text-slate-900 dark:text-white placeholder:text-slate-400 cursor-pointer text-xs sm:text-sm"
            />
            <div className="flex items-center gap-2 shrink-0">
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-semibold bg-white dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 text-slate-500 shadow-2xs">
                ⌘K
              </kbd>
              <Search className="w-4 h-4 text-slate-400 group-hover:text-[#00D1B2] transition-colors" />
            </div>
          </div>
        </div>

        {/* Right Actions: 3D Ballpit, Dark Mode, Typography, Watchlist */}
        <div className="flex items-center gap-2 shrink-0">
          
          {/* 3D Ballpit Interactive Canvas Re-Open */}
          {onOpenIntro && (
            <button
              type="button"
              onClick={() => {
                audioSynthesizer.playSelectSound();
                onOpenIntro();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer bg-gradient-to-r from-orange-500/10 to-teal-500/10 hover:from-orange-500/20 hover:to-teal-500/20 border border-orange-200/80 dark:border-white/10 text-[#E75A3C] dark:text-[#00D1B2] shadow-2xs"
              title="Open 3D Ballpit Intro"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">3D Ballpit</span>
            </button>
          )}

          {/* Dark / Light Mode Toggle */}
          {onToggleDarkMode && (
            <button
              type="button"
              onClick={() => {
                audioSynthesizer.playSelectSound();
                onToggleDarkMode();
              }}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer border border-slate-200 dark:border-slate-800 shadow-2xs"
              title={isDarkMode ? 'Switch to Cinema Light Mode' : 'Switch to Cinema Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            </button>
          )}

          {/* Typography Selector Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                audioSynthesizer.playHoverSound();
                setIsFontMenuOpen(!isFontMenuOpen);
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-2xs"
              title="Change UI Font"
            >
              <Type className="w-3.5 h-3.5 text-[#E75A3C]" />
              <span className="hidden lg:inline text-xs font-semibold">
                {currentFont === 'urbanist' ? 'Urbanist' : currentFont === 'outfit' ? 'Outfit' : currentFont === 'jakarta' ? 'Jakarta' : 'Inter'}
              </span>
            </button>

            {isFontMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-60 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                onClick={e => e.stopPropagation()}
              >
                <div className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                  Cinema Typography
                </div>
                {[
                  { id: 'urbanist', name: 'Urbanist', desc: 'Blockbuster Cinema Display (Best)' },
                  { id: 'outfit', name: 'Outfit', desc: 'Modern Rounded Geometric' },
                  { id: 'jakarta', name: 'Plus Jakarta Sans', desc: 'Clean Luxury Editorial' },
                  { id: 'inter', name: 'Inter', desc: 'High-Precision Minimalist' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audioSynthesizer.playSelectSound();
                      onChangeFont?.(item.id as any);
                      setIsFontMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition cursor-pointer ${
                      currentFont === item.id 
                        ? 'bg-orange-50 dark:bg-orange-950/40 text-[#E75A3C] font-bold' 
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium'
                    }`}
                  >
                    <div>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{item.desc}</div>
                    </div>
                    {currentFont === item.id && <Check className="w-3.5 h-3.5 text-[#E75A3C] shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Watchlist Counter Button */}
          <button
            type="button"
            onClick={() => {
              audioSynthesizer.playHoverSound();
              onSelectTab('watchlist');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer shadow-2xs ${
              currentTab === 'watchlist'
                ? 'bg-[#E75A3C] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Saved</span>
            {watchlistCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-white dark:bg-slate-800 text-[#E75A3C] font-black text-[10px] shadow-2xs">
                {watchlistCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Segmented Navigation Bar: Explore, Sectors, CineVibe, Lists, Vault */}
      <div className="border-t border-slate-200/60 dark:border-white/5 bg-[#FAFAFC]/90 dark:bg-[#080B12]/90 backdrop-blur-lg py-2.5 overflow-x-auto no-scrollbar shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-1.5 sm:gap-2.5 text-xs font-bold whitespace-nowrap">
            
            {/* 1. Explore Movies Tab */}
            <button
              type="button"
              onClick={() => onSelectTab('movies')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all cursor-pointer ${
                currentTab === 'movies'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md font-extrabold scale-[1.02]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 font-semibold'
              }`}
            >
              <Film className={`w-3.5 h-3.5 ${currentTab === 'movies' ? 'text-[#00D1B2]' : 'text-slate-400'}`} />
              <span>Explore Catalog</span>
            </button>

            {/* 2. Recommend Movie (Sectors) Tab */}
            <button
              type="button"
              onClick={() => onSelectTab('recommender')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all cursor-pointer ${
                currentTab === 'recommender'
                  ? 'bg-gradient-to-r from-[#E75A3C] to-orange-500 text-white shadow-[0_2px_12px_rgba(231,90,60,0.35)] font-extrabold scale-[1.02]'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-orange-50 dark:hover:bg-orange-950/30 font-semibold border border-orange-200/70 dark:border-orange-900/50 bg-orange-50/50 dark:bg-orange-950/20'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${currentTab === 'recommender' ? 'text-amber-200 fill-amber-200' : 'text-[#E75A3C] fill-[#E75A3C]'}`} />
              <span>Recommend Sectors</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-mono font-bold ${
                currentTab === 'recommender' ? 'bg-white/20 text-white' : 'bg-[#E75A3C] text-white'
              }`}>
                AI Hub
              </span>
            </button>

            {/* 3. AI CineVibe Mood Matcher Tab */}
            <button
              type="button"
              onClick={() => onSelectTab('vibes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all cursor-pointer ${
                currentTab === 'vibes'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_2px_12px_rgba(147,51,234,0.35)] font-extrabold scale-[1.02]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-purple-950/30 font-semibold border border-purple-200/60 dark:border-purple-900/40 bg-purple-50/40 dark:bg-purple-950/20'
              }`}
            >
              <Compass className={`w-3.5 h-3.5 ${currentTab === 'vibes' ? 'text-purple-200' : 'text-purple-500'}`} />
              <span>AI CineVibe</span>
            </button>

            {/* 4. Find Similar / Detail Tab (when film selected) */}
            {hasSelectedMovie && (
              <button
                type="button"
                onClick={() => onSelectTab('similar')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  currentTab === 'similar'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs font-extrabold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 font-semibold'
                }`}
              >
                <Layers className={`w-3.5 h-3.5 ${currentTab === 'similar' ? 'text-[#00D1B2]' : 'text-slate-400'}`} />
                <span>Selected Film Page</span>
              </button>
            )}

            {/* 5. Curated Lists Tab */}
            <button
              type="button"
              onClick={() => {
                onSelectTab('movies');
                setTimeout(() => {
                  const el = document.getElementById('tastedive-lists-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 font-semibold transition-all cursor-pointer"
            >
              <span>Curated Lists</span>
            </button>

            {/* 6. Watchlist / Vault Tab */}
            <button
              type="button"
              onClick={() => onSelectTab('watchlist')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                currentTab === 'watchlist'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs font-extrabold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 font-semibold'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${currentTab === 'watchlist' ? 'text-amber-300' : 'text-slate-400'}`} />
              <span>My Taste Vault</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                currentTab === 'watchlist' ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}>
                {watchlistCount}
              </span>
            </button>
          </div>

        </div>
      </div>

    </header>
  );
}
