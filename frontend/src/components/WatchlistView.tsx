import React, { useState, useMemo } from 'react';
import { Bookmark, Sparkles, Film, ArrowRight, ArrowLeft, Star, Heart, Layers, Globe, Trash2 } from 'lucide-react';
import { Movie } from '../types';
import TasteDiveMovieCard from './TasteDiveMovieCard';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface WatchlistViewProps {
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  onFindSimilar: (movie: Movie) => void;
  onGoToDiscover: () => void;
}

export default function WatchlistView({
  watchlist,
  onToggleWatchlist,
  onSelectMovie,
  onFindSimilar,
  onGoToDiscover
}: WatchlistViewProps) {
  const [filterLang, setFilterLang] = useState<string>('All');

  // Filter watchlist
  const filteredList = useMemo(() => {
    if (filterLang === 'All') return watchlist;
    return watchlist.filter(m => m.language === filterLang);
  }, [watchlist, filterLang]);

  // Unique languages present in watchlist
  const availableLangs = useMemo(() => {
    const set = new Set(watchlist.map(m => m.language).filter(Boolean));
    return Array.from(set);
  }, [watchlist]);

  // Unique genres in watchlist
  const uniqueGenresCount = useMemo(() => {
    const set = new Set(watchlist.flatMap(m => m.genres || []));
    return set.size;
  }, [watchlist]);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left min-h-[75vh] bg-white text-slate-900">
      
      {/* Header & Taste Profile Overview */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 border-b border-slate-200 dark:border-slate-800 pb-7">
        <div>
          <div className="mb-4">
            <button
              type="button"
              onClick={onGoToDiscover}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 text-xs font-bold transition shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Catalog</span>
            </button>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#E75A3C] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Bookmark className="w-3.5 h-3.5 fill-[#E75A3C]" />
            <span>Personal Watchlist & Taste Vault</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight font-display">
            My Top List
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-medium max-w-xl">
            Your private curated vault of films. Use this collection to discover personalized companion recommendations.
          </p>
        </div>

        {/* Quick Stats Banner */}
        {watchlist.length > 0 && (
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <div className="px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 shadow-2xs">
              <Film className="w-4 h-4 text-[#E75A3C]" />
              <div className="text-left">
                <div className="text-[10px] font-mono text-slate-500 uppercase">Saved Films</div>
                <div className="text-sm font-bold text-slate-900">{watchlist.length} titles</div>
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 shadow-2xs">
              <Globe className="w-4 h-4 text-emerald-600" />
              <div className="text-left">
                <div className="text-[10px] font-mono text-slate-500 uppercase">Languages</div>
                <div className="text-sm font-bold text-slate-900">{availableLangs.length || 1} regions</div>
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 shadow-2xs">
              <Layers className="w-4 h-4 text-purple-600" />
              <div className="text-left">
                <div className="text-[10px] font-mono text-slate-500 uppercase">Genres</div>
                <div className="text-sm font-bold text-slate-900">{uniqueGenresCount} flavors</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {watchlist.length === 0 ? (
        // Empty State
        <div className="py-24 text-center bg-slate-50/70 rounded-3xl border border-slate-200/90 p-8 sm:p-12 max-w-xl mx-auto shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-orange-100/80 border border-orange-200 flex items-center justify-center text-[#E75A3C] mx-auto mb-5 shadow-inner">
            <Bookmark className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2.5 font-display">Your Saved List is Empty</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-7 max-w-md mx-auto">
            Hover over any movie poster and click the bookmark icon to save titles here. Build your personalized taste profile to get smarter recommendations.
          </p>
          <button
            onClick={() => {
              audioSynthesizer.playSelectSound();
              onGoToDiscover();
            }}
            className="bg-[#E75A3C] hover:bg-[#D44E32] text-white text-xs font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 cursor-pointer shadow-lg transition-all hover:scale-105"
          >
            <span>Explore Catalog Movies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Filter by language if multiple exist */}
          {availableLangs.length > 1 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-slate-500 font-bold uppercase mr-1">Filter Language:</span>
              <button
                onClick={() => setFilterLang('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  filterLang === 'All'
                    ? 'bg-[#E75A3C] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                All ({watchlist.length})
              </button>
              {availableLangs.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setFilterLang(lang)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    filterLang === lang
                      ? 'bg-[#E75A3C] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {lang} ({watchlist.filter(m => m.language === lang).length})
                </button>
              ))}
            </div>
          )}

          {/* Large, Prominent Grid of Saved Movies */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 sm:gap-7">
            {filteredList.map((movie) => (
              <div key={movie.id} className="flex flex-col gap-2">
                <TasteDiveMovieCard
                  movie={movie}
                  onSelectMovie={onSelectMovie}
                  onFindSimilar={onFindSimilar}
                  isSaved={true}
                  onToggleWatchlist={onToggleWatchlist}
                />
                <button
                  type="button"
                  onClick={() => {
                    audioSynthesizer.playHoverSound();
                    onToggleWatchlist(movie);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white dark:bg-rose-950/40 dark:hover:bg-rose-600 dark:text-rose-300 dark:hover:text-white border border-rose-200/80 dark:border-rose-800/60 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      )}

    </section>
  );
}
