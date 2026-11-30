import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, Sparkles, Film, ArrowRight, Star } from 'lucide-react';
import { Movie } from '../types';
import { searchMovies } from '../engine/recommendationEngine';
import MoviePoster from './MoviePoster';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMovie: (movie: Movie) => void;
  onFindSimilar: (movie: Movie) => void;
}

export default function QuickSearchModal({
  isOpen,
  onClose,
  onSelectMovie,
  onFindSimilar
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  // Ranked catalog search results
  const results = useMemo(() => {
    return searchMovies(query, 10);
  }, [query]);

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/60 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl text-left flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center gap-3 bg-[#F8F9FA]">
          <Search className="w-5 h-5 text-[#E75A3C] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, director, theme, or genre..."
            className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm sm:text-base outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-white text-slate-500 rounded-md border border-slate-200 shadow-2xs">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="p-3 sm:p-4 overflow-y-auto space-y-2 flex-1">
          {query.trim() === '' ? (
            <div className="py-12 text-center text-slate-500 text-xs sm:text-sm font-sans">
              <Film className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <span>Type a title, director, or theme to discover films.</span>
            </div>
          ) : results.length > 0 ? (
            results.map((m) => (
              <div
                key={m.id}
                className="p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/90 transition-all flex items-center justify-between gap-3 group"
              >
                <div 
                  className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                  onClick={() => {
                    audioSynthesizer.playHoverSound();
                    onSelectMovie(m);
                    onClose();
                  }}
                >
                  <div className="w-10 h-14 rounded-lg overflow-hidden bg-slate-200 shrink-0 border border-slate-200">
                    <MoviePoster movie={m} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-orange-100 text-[#E75A3C] font-mono">
                        {m.language}
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-600 flex items-center gap-1">
                        ★ {m.rating ?? 8.4}
                      </span>
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-[#E75A3C] truncate">
                      {m.title}
                    </div>
                    <div className="text-xs text-slate-500 font-mono truncate">
                      {m.year} • Dir. {m.director}
                    </div>
                  </div>
                </div>

                {/* Instant "View Movie" trigger */}
                <button
                  type="button"
                  onClick={() => {
                    audioSynthesizer.playSelectSound();
                    onSelectMovie(m);
                    onClose();
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#E75A3C] hover:bg-[#D44E32] text-white text-[11px] font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs transition-transform hover:scale-105"
                >
                  <Film className="w-3 h-3" />
                  <span>View Movie</span>
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-500 text-xs sm:text-sm font-mono">
              No films found matching "{query}".
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-[#F8F9FA] border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500 px-5">
          <span>Search autocomplete across 5 languages</span>
          <span>Press ESC to close</span>
        </div>

      </div>
    </div>
  );
}
