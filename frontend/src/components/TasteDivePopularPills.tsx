import React from 'react';
import { Movie } from '../types';

interface TasteDivePopularPillsProps {
  onSelectMovie?: (movie: Movie) => void;
  activeMovieId?: string;
  onNavigateTab?: (tab: 'movies' | 'recommender' | 'vibes' | 'watchlist') => void;
}

export default function TasteDivePopularPills(_props: TasteDivePopularPillsProps) {
  return (
    <section className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white pt-10 pb-6 px-4 sm:px-6 lg:px-8 text-left transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-900 dark:text-white font-brand">
          Find <span className="bg-gradient-to-r from-[#E75A3C] via-orange-500 to-amber-500 bg-clip-text text-transparent">movies</span> to watch
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 font-editorial font-medium leading-relaxed max-w-2xl">
          Discover films tailored to your taste across Telugu, Hindi, Tamil, Malayalam, and English cinema.
        </p>
      </div>
    </section>
  );
}
