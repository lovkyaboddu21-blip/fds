import React, { useState, useMemo } from 'react';
import { Movie, MovieLanguage } from '../types';
import { MOVIES, ALL_GENRES, ALL_LANGUAGES } from '../catalog_store/catalog';
import TasteDivePopularPills from './TasteDivePopularPills';
import TasteDiveMovieCard from './TasteDiveMovieCard';
import TasteDiveRecentLists from './TasteDiveRecentLists';

interface TasteDiveExperienceProps {
  onSelectMovie: (movie: Movie) => void;
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
  onNavigateTab?: (tab: 'movies' | 'recommender' | 'vibes' | 'watchlist') => void;
}

export default function TasteDiveExperience({
  onSelectMovie,
  watchlist,
  onToggleWatchlist,
  onNavigateTab
}: TasteDiveExperienceProps) {
  // Filter states for catalog browse
  const [catalogGenre, setCatalogGenre] = useState<string>('All');
  const [catalogLanguage, setCatalogLanguage] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');

  // Filtered movies for the browse grid
  const filteredCatalog = useMemo(() => {
    return MOVIES.filter(movie => {
      if (catalogGenre !== 'All' && !movie.genres.includes(catalogGenre)) return false;
      if (catalogLanguage !== 'All' && movie.language !== catalogLanguage) return false;
      if (searchFilter.trim()) {
        const query = searchFilter.toLowerCase();
        const matchesTitle = movie.title.toLowerCase().includes(query);
        const matchesDirector = movie.director?.toLowerCase().includes(query);
        const matchesThemes = movie.themes?.some(t => t.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDirector && !matchesThemes) return false;
      }
      return true;
    });
  }, [catalogGenre, catalogLanguage, searchFilter]);

  return (
    <div className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white min-h-screen transition-colors duration-200">
      
      {/* 1. "Find movies to watch" Hero & Popular Movies Pill Grid */}
      <TasteDivePopularPills
        onSelectMovie={onSelectMovie}
        onNavigateTab={onNavigateTab}
      />

      {/* 2. All Movies Catalog Grid */}
      <section id="catalog-section" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left border-t border-slate-200/70 dark:border-white/5 scroll-mt-16">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-display">
            All Movies
          </h2>

          {/* Interactive Language Quick Tabs + Genre Filter */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Quick Language Pills */}
            <div className="flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md p-1 rounded-full border border-slate-200/80 dark:border-white/10 text-xs shadow-inner overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setCatalogLanguage('All')}
                className={`px-3.5 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${
                  catalogLanguage === 'All'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All
              </button>
              {ALL_LANGUAGES.map(l => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setCatalogLanguage(l)}
                  className={`px-3 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${
                    catalogLanguage === l
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Genre Filter Dropdown */}
            <select
              value={catalogGenre}
              onChange={(e) => setCatalogGenre(e.target.value)}
              className="px-4 py-2 rounded-full bg-slate-100/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 text-xs font-bold focus:outline-none focus:border-[#00D1B2] cursor-pointer shadow-2xs transition-colors"
            >
              <option value="All">All Genres</option>
              {ALL_GENRES.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Movies Grid with Large Rich Cards & Sheen Effects */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 sm:gap-7">
          {filteredCatalog.map(movie => (
            <TasteDiveMovieCard
              key={movie.id}
              movie={movie}
              onSelectMovie={onSelectMovie}
              onFindSimilar={onSelectMovie}
              isSaved={watchlist.some(w => w.id === movie.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>

      </section>

      {/* 3. Recent movie lists (Curated collections) */}
      <div id="tastedive-lists-section">
        <TasteDiveRecentLists onSelectMovie={onSelectMovie} />
      </div>

    </div>
  );
}
