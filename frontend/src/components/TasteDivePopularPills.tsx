import React, { useMemo } from 'react';
import { Movie } from '../types';
import { MOVIES } from '../catalog_store/catalog';
import { 
  ChevronRight, 
  Sparkles, 
  Star, 
  Film, 
  Flame, 
  ArrowDown, 
  Compass, 
  Play 
} from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface TasteDivePopularPillsProps {
  onSelectMovie: (movie: Movie) => void;
  activeMovieId?: string;
  onNavigateTab?: (tab: 'movies' | 'recommender' | 'vibes' | 'watchlist') => void;
}

export default function TasteDivePopularPills({
  onSelectMovie,
  activeMovieId,
  onNavigateTab
}: TasteDivePopularPillsProps) {
  // Target popular movies matching TasteDive
  const popularIds = [
    'bommarillu',
    'fight-club',
    'inception',
    'the-shawshank-redemption',
    'pulp-fiction',
    'the-matrix',
    'harry-potter-sorcerer',
    'the-truman-show',
    'the-dark-knight'
  ];

  const popularMovies = useMemo(() => {
    return popularIds
      .map(id => MOVIES.find(m => m.id === id))
      .filter((m): m is Movie => !!m);
  }, []);

  // Marquee ticker items (duplicated for seamless 50% loop)
  const tickerMovies = useMemo(() => {
    const list = MOVIES.slice(0, 12);
    return [...list, ...list];
  }, []);

  const handleScrollToCatalog = () => {
    audioSynthesizer.playHoverSound();
    const el = document.getElementById('catalog-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-white py-10 sm:py-16 px-4 sm:px-6 lg:px-8 text-left border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      
      {/* Ambient Animated Floating Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-orange-500/12 via-rose-500/10 to-transparent rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-teal-500/12 via-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none animate-float-reverse" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Display Headline & Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-[#E75A3C] text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-[#E75A3C] animate-pulse-glow" />
              <span>Personalized Cinema Engine • 1,304 Curated Films</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 dark:text-white font-display">
              Find <span className="bg-gradient-to-r from-[#E75A3C] via-orange-500 to-amber-500 bg-clip-text text-transparent animate-gradient-text">movies</span> to watch
            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl">
              Personalized suggestions discovered through the cinematic worlds you already love. Click any movie to reveal instant taste matches across Telugu, Hindi, Tamil, Malayalam, and English cinema.
            </p>
          </div>

          {/* Interactive Hero Quick Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleScrollToCatalog}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold transition shadow-sm cursor-pointer card-lift-hover"
            >
              <span>Explore Catalog</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>

            {onNavigateTab && (
              <button
                type="button"
                onClick={() => {
                  audioSynthesizer.playSelectSound();
                  onNavigateTab('vibes');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold transition cursor-pointer card-lift-hover"
              >
                <Compass className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>AI CineVibe</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Animated Ticker Marquee Ribbon */}
        <div className="mb-10 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden py-3 bg-slate-50/80 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/80 backdrop-blur-xs">
          <div className="animate-marquee gap-6 items-center px-4">
            {tickerMovies.map((m, idx) => (
              <div
                key={`${m.id}-${idx}`}
                onClick={() => {
                  audioSynthesizer.playSelectSound();
                  onSelectMovie(m);
                }}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs cursor-pointer hover:border-[#E75A3C] transition shrink-0 group"
              >
                <div className="w-6 h-8 rounded-md overflow-hidden bg-slate-950 shrink-0">
                  <img src={m.poster} alt={m.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#E75A3C] transition-colors whitespace-nowrap">
                    {m.title}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                    <span className="text-[#E75A3C] font-semibold">{m.language}</span>
                    <span>•</span>
                    <span className="flex items-center text-amber-500 font-bold">
                      <Star className="w-2.5 h-2.5 fill-amber-500 mr-0.5" />
                      {m.rating ? (m.rating > 5 ? (m.rating / 2).toFixed(1) : m.rating.toFixed(1)) : '4.4'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Title: Popular movies */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#E75A3C] tracking-wide font-display">
              Popular movies
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono font-semibold">
              Top Picks
            </span>
          </div>
          <span className="hidden sm:inline-block text-xs font-mono text-slate-500 dark:text-slate-400">
            Click any movie to view ratings and similar films
          </span>
        </div>

        {/* 2-Column Large Pill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {popularMovies.map((movie, index) => {
            const isSelected = activeMovieId === movie.id;
            const displayRating = movie.rating
              ? (movie.rating > 5 ? (movie.rating / 2).toFixed(1) : movie.rating.toFixed(1))
              : '4.4';

            return (
              <div
                key={movie.id}
                onClick={() => {
                  audioSynthesizer.playSelectSound();
                  onSelectMovie(movie);
                }}
                style={{ animationDelay: `${index * 60}ms` }}
                className={`flex items-center justify-between p-3.5 sm:p-4 rounded-2xl cursor-pointer transition-all duration-300 group card-lift-hover sheen-effect ${
                  isSelected
                    ? 'bg-orange-50/80 dark:bg-orange-950/40 text-slate-900 dark:text-white shadow-md ring-2 ring-[#E75A3C]'
                    : 'bg-white dark:bg-slate-900/90 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:shadow-lg'
                }`}
              >
                {/* Left side: Poster thumbnail & info */}
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="relative w-16 h-22 sm:w-18 sm:h-24 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 shadow-sm border border-slate-200/90 dark:border-slate-700/80">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-amber-300 text-[9px] font-mono font-bold flex items-center gap-0.5 shadow-xs">
                      <Star className="w-2.5 h-2.5 fill-amber-300" />
                      <span>{displayRating}</span>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 pr-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#E75A3C] font-mono leading-none mb-1 flex items-center gap-1.5">
                      <span>MOVIES</span>
                      {movie.language && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="text-slate-500 dark:text-slate-400">{movie.language}</span>
                        </>
                      )}
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-white truncate group-hover:text-[#E75A3C] transition-colors font-display">
                      {movie.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5 flex items-center gap-2">
                      <span>{movie.year}</span>
                      {movie.genres && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="truncate">{movie.genres[0]}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right side: Chevron */}
                <div className="pl-2 shrink-0 text-slate-400 group-hover:text-[#E75A3C] group-hover:translate-x-1.5 transition-all">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
