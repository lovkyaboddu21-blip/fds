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
      <section id="catalog-section" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left border-t border-slate-200/80 dark:border-slate-800 scroll-mt-16">
        
        {/* Coral top tab */}
        <div className="inline-block px-3 py-0.5 rounded-t-lg bg-[#E75A3C] text-white text-[10px] font-mono font-bold uppercase tracking-wider mb-1">
          CATALOG
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
              All Movies
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Showing {filteredCatalog.length} curated films. Click any card to open its separate recommendation page.
            </p>
          </div>

          {/* Interactive Language Quick Tabs + Genre Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Language Pills */}
            <div className="flex items-center gap-1 bg-[#F1F3F5] p-1 rounded-full border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setCatalogLanguage('All')}
                className={`px-3 py-1 rounded-full font-medium transition cursor-pointer ${
                  catalogLanguage === 'All'
                    ? 'bg-white text-slate-900 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              {ALL_LANGUAGES.map(l => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setCatalogLanguage(l)}
                  className={`px-2.5 py-1 rounded-full font-medium transition cursor-pointer ${
                    catalogLanguage === l
                      ? 'bg-white text-slate-900 font-bold shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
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
              className="px-3.5 py-1.5 rounded-full bg-[#F1F3F5] text-slate-800 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#E75A3C] cursor-pointer"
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
