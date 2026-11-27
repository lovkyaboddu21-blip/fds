import React, { useState, useEffect } from 'react';
import { Movie } from '../types';
import TasteDiveReactionButtons from './TasteDiveReactionButtons';
import TasteDiveSimilarSection from './TasteDiveSimilarSection';
import TasteDiveCrossCategoryMusic from './TasteDiveCrossCategoryMusic';
import TasteDiveRecentLists from './TasteDiveRecentLists';
import { Link2, Bookmark, ChevronDown, Play, X, Star } from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface TasteDiveMovieDetailPageProps {
  movie: Movie;
  onBack: () => void;
  onSelectMovie: (movie: Movie) => void;
  onOpenDetails: (movie: Movie) => void;
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
}

const CAST_MAPPINGS: Record<string, { name: string; avatar: string }[]> = {
  'bommarillu': [
    { name: 'Siddharth', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Genelia D\'Souza', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { name: 'Prakash Raj', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Jayasudha', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80' },
    { name: 'Sunil', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' },
    { name: 'Kota Srinivasa Rao', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
  ],
  'the-runner': [
    { name: 'John Goodman', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'David Arquette', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Courteney Cox', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { name: 'Bokeem Woodbine', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' },
    { name: 'Terrence Evans', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
    { name: 'John David Conti', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Joe Mantegna', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80' },
    { name: 'Ron Eldard', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=100&q=80' },
  ],
  'fight-club': [
    { name: 'Brad Pitt', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Edward Norton', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Helena Bonham Carter', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { name: 'Meat Loaf', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' }
  ],
  'inception': [
    { name: 'Leonardo DiCaprio', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Joseph Gordon-Levitt', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Elliot Page', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { name: 'Tom Hardy', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' }
  ],
  'the-dark-knight': [
    { name: 'Christian Bale', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Heath Ledger', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Aaron Eckhart', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' },
    { name: 'Michael Caine', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' }
  ]
};

export default function TasteDiveMovieDetailPage({
  movie,
  onBack,
  onSelectMovie,
  onOpenDetails,
  watchlist,
  onToggleWatchlist
}: TasteDiveMovieDetailPageProps) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isInlineTrailerPlaying, setIsInlineTrailerPlaying] = useState(false);

  // Always start at top of page when viewing a movie
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [movie.id]);

  const isSaved = watchlist.some(m => m.id === movie.id);
  
  // Rating on 5-scale matching TasteDive (e.g. 2.3/5 or 4.4/5)
  const displayRating = movie.rating
    ? (movie.rating > 5 ? (movie.rating / 2).toFixed(1) : movie.rating.toFixed(1))
    : '4.4';

  const imdbScore = movie.rating
    ? (movie.rating > 5 ? movie.rating.toFixed(1) : (movie.rating * 2).toFixed(1))
    : '8.2';

  // Cast list
  const castList = CAST_MAPPINGS[movie.id] || [
    { name: movie.director, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { name: 'Lead Performer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Co-Star', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { name: 'Supporting Cast', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80' },
  ];

  return (
    <div className="w-full bg-white text-slate-900 min-h-screen text-left">
      
      {/* ========================================================================= */}
      {/* 1. TASTEDIVE ORANGE DIAGONAL BACKDROP BANNER (Screenshots 1 & 4)          */}
      {/* ========================================================================= */}
      <div className="relative w-full overflow-hidden bg-[#EA5434] text-white min-h-[300px] sm:min-h-[340px]">
        
        {/* Right side backdrop photo with exact TasteDive diagonal cut */}
        <div 
          className="absolute top-0 right-0 bottom-0 w-1/2 sm:w-7/12 lg:w-1/2 bg-cover bg-center"
          style={{
            backgroundImage: `url(${movie.backdrop || movie.poster})`,
            clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)'
          }}
        >
          <div className="absolute inset-0 bg-black/25" />
          
          {/* Circular rating badge on bottom-right of backdrop (Screenshots 1 & 4) */}
          <div className="absolute bottom-5 right-6 w-12 h-12 rounded-full bg-black/75 backdrop-blur-md text-white font-bold text-xs sm:text-sm flex items-center justify-center border border-white/20 shadow-lg">
            {displayRating}/5
          </div>
        </div>

        {/* Left side content inside max-w-7xl */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10 flex flex-col justify-between min-h-[300px] sm:min-h-[340px]">
          
          <div>
            {/* Breadcrumb matching TasteDive (Home > Movies > Title) */}
            <div className="flex items-center gap-1.5 text-xs text-white/90 font-sans mb-4">
              <span 
                onClick={onBack}
                className="hover:text-white cursor-pointer underline decoration-dotted transition-colors"
              >
                Home
              </span>
              <span>›</span>
              <span 
                onClick={onBack}
                className="hover:text-white cursor-pointer underline decoration-dotted transition-colors"
              >
                Movies
              </span>
              <span>›</span>
              <span className="font-semibold text-white truncate max-w-[200px] sm:max-w-none">
                {movie.title}
              </span>
            </div>

            {/* Top action pills (••• and Edit) */}
            <div className="flex items-center gap-2 mb-6">
              <button 
                type="button" 
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center text-xs font-bold transition cursor-pointer"
                aria-label="More options"
              >
                •••
              </button>
              <button 
                type="button" 
                className="px-3.5 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold transition cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Title & Year */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-display max-w-lg drop-shadow-sm">
              {movie.title}
            </h1>
            <div className="text-sm sm:text-base text-white/90 font-semibold tracking-wide mt-1">
              {movie.year}
            </div>
          </div>

          {/* Genres Line on bottom left */}
          <div className="text-xs sm:text-sm text-white/95 font-medium tracking-wide pb-1">
            {movie.genres?.join(' • ')}
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. REACTION AND ACTION BAR (Screenshot 1: Like/Meh/Dislike, Save, Similar)*/}
      {/* ========================================================================= */}
      <div className="border-b border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          
          {/* Left: 3-Reaction pill card */}
          <div className="flex items-center">
            <TasteDiveReactionButtons
              itemId={movie.id}
              initialLikes={movie.likesCount ?? 1420}
              initialMeh={movie.mehCount ?? 27}
              initialDislike={movie.dislikeCount ?? 43}
              showCounts={true}
            />
          </div>

          {/* Center: Save to list & Rate & Review */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => onToggleWatchlist(movie)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
                isSaved 
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-sm' 
                  : 'bg-slate-100/90 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved to list ✓' : 'Save to list'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              type="button"
              onClick={() => onOpenDetails(movie)}
              className="px-4 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Rate & Review</span>
              <span className="text-amber-400">★★★★★</span>
            </button>
          </div>

          {/* Right: Big Blue CTA "View similar movies" */}
          <div>
            <button
              type="button"
              onClick={() => {
                audioSynthesizer.playSelectSound();
                const el = document.getElementById('movies-like-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-[#0084FF] to-indigo-600 hover:from-[#0073E6] hover:to-indigo-700 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-[0_6px_20px_rgba(0,132,255,0.28)] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Link2 className="w-4 h-4" />
              <span>View similar movies</span>
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. DETAILS SPLIT ROW (Screenshots 1 & 2: Synopsis, IMDb, Trailer, Cast)   */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column (60%): Full Synopsis & Themes */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Editorial Synopsis
            </h3>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {movie.overview}
            </p>

            {/* Narrative themes */}
            {movie.themes && movie.themes.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 font-semibold mr-1">Themes:</span>
                {movie.themes.map(theme => (
                  <span key={theme} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs font-mono">
                    #{theme}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Column (40%): IMDb, Trailer & Cast */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* IMDb Rating Card */}
            <div className="inline-flex items-center gap-4 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-2xs">
              <div className="px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 text-xs font-black tracking-wider font-mono">
                IMDb
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                {imdbScore}<span className="text-sm text-slate-400 font-normal">/10</span>
              </div>
            </div>

            {/* Trailer Card (Screenshot 2) with Inline & Modal Playback */}
            <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md">
              {isInlineTrailerPlaying && movie.trailerYoutubeId ? (
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0`}
                    title={`${movie.title} Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 z-10">
                    <button
                      type="button"
                      onClick={() => setIsTrailerOpen(true)}
                      className="px-2.5 py-1 rounded-md bg-black/75 hover:bg-black text-white text-[10px] font-bold backdrop-blur-md border border-white/20 transition cursor-pointer"
                      title="Expand to Fullscreen Modal"
                    >
                      Expand ⛶
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsInlineTrailerPlaying(false)}
                      className="w-6 h-6 rounded-md bg-black/75 hover:bg-black text-white text-xs font-bold flex items-center justify-center backdrop-blur-md border border-white/20 transition cursor-pointer"
                      title="Close Video"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={() => setIsInlineTrailerPlaying(true)}
                  className="relative aspect-video w-full cursor-pointer group bg-slate-800"
                >
                  <img 
                    src={movie.backdrop || (movie.trailerYoutubeId ? `https://img.youtube.com/vi/${movie.trailerYoutubeId}/hqdefault.jpg` : movie.poster)} 
                    alt={`${movie.title} trailer`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center gap-2">
                    <span className="px-4 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 shadow-xl group-hover:scale-108 transition-all">
                      <Play className="w-4 h-4 fill-white text-white" />
                      <span>Play Trailer</span>
                    </span>
                    <span className="text-[10px] font-medium text-white/80">Click to play inline or open</span>
                  </div>
                </div>
              )}

              <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-4 h-3 bg-red-600 rounded-xs flex items-center justify-center text-[7px] text-white font-bold">▶</span>
                  <span className="font-semibold text-slate-900 dark:text-white truncate">YouTube {movie.title} Official Trailer ({movie.year})</span>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <button
                    type="button"
                    onClick={() => setIsTrailerOpen(true)}
                    className="text-[11px] font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    Modal ⛶
                  </button>
                  <a 
                    href={movie.trailerUrl || `https://www.youtube.com/watch?v=${movie.trailerYoutubeId}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    onClick={e => e.stopPropagation()}
                    className="text-[11px] font-bold text-red-600 hover:text-red-700 dark:text-red-400 whitespace-nowrap flex items-center gap-0.5"
                  >
                    <span>Watch on YouTube ↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Cast Section (Screenshot 2) */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 tracking-tight mb-2.5">
                Cast
              </h4>
              <div className="flex flex-wrap gap-2">
                {castList.map(actor => (
                  <div 
                    key={actor.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F1F3F5] border border-slate-200/90 text-xs font-semibold text-slate-800 shadow-2xs"
                  >
                    <img 
                      src={actor.avatar} 
                      alt={actor.name} 
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span>{actor.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. SIMILAR MOVIES SECTION (Screenshot 3: "Movies like [Title]")           */}
      {/* ========================================================================= */}
      <div id="movies-like-section" className="border-t border-slate-200/80 pt-6">
        <TasteDiveSimilarSection
          sourceMovie={movie}
          onSelectMovie={onSelectMovie}
          onFindSimilar={onSelectMovie}
          watchlist={watchlist}
          onToggleWatchlist={onToggleWatchlist}
        />
      </div>

      {/* ========================================================================= */}
      {/* 5. CROSS-CATEGORY SUGGESTIONS -> MUSIC                                    */}
      {/* ========================================================================= */}
      <div id="tastedive-music-section" className="mt-4">
        <TasteDiveCrossCategoryMusic
          sourceMovie={movie}
        />
      </div>

      {/* ========================================================================= */}
      {/* 6. RECENT MOVIE LISTS (Curated Collections)                               */}
      {/* ========================================================================= */}
      <div id="tastedive-lists-section">
        <TasteDiveRecentLists onSelectMovie={onSelectMovie} />
      </div>

      {/* Trailer Modal Overlay */}
      {isTrailerOpen && (
        <div 
          onClick={() => setIsTrailerOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/15"
          >
            <div className="flex items-center justify-between p-3.5 bg-slate-900 text-white border-b border-white/10">
              <div className="flex items-center gap-2 truncate">
                <span className="w-5 h-4 bg-red-600 rounded-xs flex items-center justify-center text-[8px] text-white font-bold">▶</span>
                <span className="text-xs sm:text-sm font-bold font-mono truncate">{movie.title} — Official HD Trailer</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-2">
                <a
                  href={movie.trailerUrl || `https://www.youtube.com/watch?v=${movie.trailerYoutubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                >
                  <span>Watch on YouTube ↗</span>
                </a>
                <button 
                  type="button"
                  onClick={() => setIsTrailerOpen(false)}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-slate-950 flex items-center justify-center">
              {movie.trailerYoutubeId ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0`}
                  title={`${movie.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-8 text-white">
                  <p className="text-sm">Trailer ID not available for inline playback.</p>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' official trailer ' + movie.year)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                  >
                    Search on YouTube ↗
                  </a>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-950 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Official YouTube Player</span>
              <a
                href={movie.trailerUrl || `https://www.youtube.com/watch?v=${movie.trailerYoutubeId}`}
                target="_blank"
                rel="noreferrer"
                className="text-red-400 hover:text-red-300 font-bold underline"
              >
                If restricted by studio, click to open on YouTube ↗
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
