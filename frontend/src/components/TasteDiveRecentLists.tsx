import React, { useState, useRef, useMemo } from 'react';
import { CURATED_LISTS, CuratedList } from '../catalog_store/crossCategoryData';
import { MOVIES } from '../catalog_store/catalog';
import { Movie } from '../types';
import { 
  Heart, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Film, 
  ArrowRight, 
  Star, 
  Layers, 
  Play, 
  X,
  Compass,
  CheckCircle2,
  Bookmark
} from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';
import MoviePoster from './MoviePoster';

interface TasteDiveRecentListsProps {
  onSelectMovie?: (movie: Movie) => void;
}

export default function TasteDiveRecentLists({ onSelectMovie }: TasteDiveRecentListsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Active Vibe / Mood Filter: 'All' | 'Cerebral' | 'Adrenaline' | 'Heartfelt' | 'Cosmic Sci-Fi'
  const [activeVibe, setActiveVibe] = useState<string>('All');

  // Currently opened collection in the drawer/modal
  const [selectedList, setSelectedList] = useState<CuratedList | null>(null);

  // Filtered lists based on mood selection
  const filteredLists = useMemo(() => {
    if (activeVibe === 'All') return CURATED_LISTS;
    return CURATED_LISTS.filter(list => list.vibe.toLowerCase() === activeVibe.toLowerCase());
  }, [activeVibe]);

  // Movies inside the currently opened collection
  const selectedListMovies = useMemo<Movie[]>(() => {
    if (!selectedList) return [];
    return selectedList.movieIds
      .map(id => MOVIES.find(m => m.id === id))
      .filter((m): m is Movie => !!m);
  }, [selectedList]);

  const handleScroll = (direction: 'left' | 'right') => {
    audioSynthesizer.playHoverSound();
    if (scrollRef.current) {
      const offset = direction === 'left' ? -420 : 420;
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-left border-t border-slate-200/90 bg-[#FAFAFC] text-slate-900">
      
      {/* ================================================================= */}
      {/* HEADER: Curated Anthologies & Collections                         */}
      {/* ================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#E75A3C] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 fill-[#E75A3C]" />
            <span>Cinephile Anthologies</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Curated Film <span className="text-[#E75A3C]">Anthologies</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            Hand-curated collections of legendary masterworks grouped by cinematic narrative DNA and auteur vision.
          </p>
        </div>

        {/* Carousel Prev/Next Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer shadow-xs hover:scale-105"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer shadow-xs hover:scale-105"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mood / Vibe Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-7">
        {[
          { id: 'All', label: '🌟 All Collections' },
          { id: 'Cerebral', label: '🧠 Mind-Benders' },
          { id: 'Adrenaline', label: '🔥 Action & Neo-Noir' },
          { id: 'Heartfelt', label: '💖 Wholesome Romances' },
          { id: 'Cosmic Sci-Fi', label: '🌌 Deep Space Sci-Fi' }
        ].map(vibe => (
          <button
            key={vibe.id}
            type="button"
            onClick={() => {
              audioSynthesizer.playSelectSound();
              setActiveVibe(vibe.id);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap shadow-2xs ${
              activeVibe === vibe.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {vibe.label}
          </button>
        ))}
      </div>

      {/* ================================================================= */}
      {/* 3D MOVIE POSTER STACK CAROUSEL (Real TMDB Posters, 0 Stock Photos) */}
      {/* ================================================================= */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-6 no-scrollbar scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {filteredLists.map((list) => {
          // Resolve real movie objects for this collection
          const listMovies = list.movieIds
            .map(id => MOVIES.find(m => m.id === id))
            .filter((m): m is Movie => !!m);

          const primaryPosters = listMovies.slice(0, 3);

          return (
            <div
              key={list.id}
              className="min-w-[340px] sm:min-w-[380px] max-w-[400px] bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between shrink-0 text-left group card-glow-hover"
            >
              {/* 3D Overlapping Poster Fan Showcase */}
              <div 
                onClick={() => {
                  audioSynthesizer.playSelectSound();
                  setSelectedList(list);
                }}
                className="relative h-56 bg-slate-950 overflow-hidden p-4 flex items-center justify-center cursor-pointer group-hover:bg-slate-900 transition-colors"
              >
                {/* Ambient glow backdrop */}
                <div className="absolute inset-0 bg-radial from-[#E75A3C]/20 via-transparent to-transparent opacity-60" />

                {/* 3 Overlapping Real Posters */}
                <div className="relative flex items-center justify-center w-full h-full">
                  {/* Left Fan Poster */}
                  {primaryPosters[0] && (
                    <div className="absolute w-24 h-36 rounded-lg overflow-hidden shadow-2xl border border-white/20 transform -translate-x-12 -rotate-8 scale-90 group-hover:-translate-x-16 group-hover:-rotate-12 transition-transform duration-500">
                      <img 
                        src={primaryPosters[0].poster} 
                        alt="" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}

                  {/* Right Fan Poster */}
                  {primaryPosters[2] && (
                    <div className="absolute w-24 h-36 rounded-lg overflow-hidden shadow-2xl border border-white/20 transform translate-x-12 rotate-8 scale-90 group-hover:translate-x-16 group-hover:rotate-12 transition-transform duration-500">
                      <img 
                        src={primaryPosters[2].poster} 
                        alt="" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}

                  {/* Center Key Poster */}
                  {primaryPosters[1] && (
                    <div className="relative z-10 w-28 h-42 rounded-xl overflow-hidden shadow-2xl border-2 border-white/30 transform group-hover:scale-105 transition-transform duration-500">
                      <img 
                        src={primaryPosters[1].poster} 
                        alt="" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}
                </div>

                {/* Top Badge: Vibe Category */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold z-20">
                  {list.vibe}
                </div>

                {/* Top Right: Rating Pill */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-amber-300 border border-white/20 text-xs font-bold font-mono flex items-center gap-1 z-20">
                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                  <span>★ {list.avgRating} Avg</span>
                </div>

                {/* Floating Bottom Count */}
                <div className="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white border border-white/20 text-xs font-mono font-bold flex items-center gap-1.5 shadow-md z-20">
                  <Film className="w-3.5 h-3.5 text-[#E75A3C]" />
                  <span>{list.itemCount} Masterworks</span>
                </div>
              </div>

              {/* List Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#E75A3C] font-mono mb-1">
                    Anthology Collection
                  </div>
                  
                  <h3 
                    onClick={() => {
                      audioSynthesizer.playSelectSound();
                      setSelectedList(list);
                    }}
                    className="font-display text-lg font-extrabold text-slate-900 group-hover:text-[#E75A3C] transition-colors leading-snug tracking-tight cursor-pointer"
                  >
                    {list.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-1.5">
                    {list.description}
                  </p>
                </div>

                {/* Bottom Author & CTA */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img 
                      src={list.authorAvatar} 
                      alt="" 
                      className="w-6 h-6 rounded-full object-cover border border-slate-200" 
                    />
                    <span className="text-xs font-semibold text-slate-600">{list.authorHandle}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      audioSynthesizer.playSelectSound();
                      setSelectedList(list);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E75A3C] hover:text-[#0084FF] transition-colors cursor-pointer"
                  >
                    <span>Explore Films</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* POPUP MODAL: Collection Films Drawer                              */}
      {/* ================================================================= */}
      {selectedList && (
        <div 
          onClick={() => setSelectedList(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                  {selectedList.vibe} Collection
                </span>
                <h3 className="text-2xl font-extrabold font-display tracking-tight mt-1 text-white">
                  {selectedList.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-xl">
                  {selectedList.description}
                </p>
              </div>

              <button 
                type="button"
                onClick={() => setSelectedList(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Movies inside this collection */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Featured Masterworks in this Anthology:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedListMovies.map(movie => (
                  <div 
                    key={movie.id}
                    onClick={() => {
                      if (onSelectMovie) {
                        onSelectMovie(movie);
                        setSelectedList(null);
                      }
                    }}
                    className="p-3 rounded-2xl bg-[#F8F9FA] hover:bg-white border border-slate-200 hover:border-[#E75A3C] transition-all flex gap-3 cursor-pointer group shadow-2xs hover:shadow-md"
                  >
                    <div className="w-16 h-24 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                      <img 
                        src={movie.poster} 
                        alt={movie.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="text-[10px] font-bold text-[#E75A3C] uppercase font-mono">
                          {movie.language} • {movie.year}
                        </div>
                        <h4 className="font-display font-extrabold text-sm text-slate-900 group-hover:text-[#E75A3C] transition-colors line-clamp-1">
                          {movie.title}
                        </h4>
                        <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          dir. {movie.director}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-bold text-amber-500 font-mono">
                          ★ {movie.rating}/10
                        </span>
                        <span className="text-[11px] font-bold text-blue-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                          <span>Inspect</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#F8F9FA] border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>{selectedListMovies.length} Curated Films</span>
              <button 
                type="button"
                onClick={() => setSelectedList(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer transition shadow-xs"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
