import React from 'react';
import { Movie } from '../types';
import TasteDiveReactionButtons from './TasteDiveReactionButtons';
import MoviePoster from './MoviePoster';
import { audioSynthesizer } from '../utils/audioSynthesizer';
import { Bookmark, Star, ArrowRight, Sparkles } from 'lucide-react';

export interface TasteDiveMovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
  onFindSimilar?: (movie: Movie) => void;
  isSaved?: boolean;
  onToggleWatchlist?: (movie: Movie) => void;
  matchScore?: number;
  className?: string;
}

export default function TasteDiveMovieCard({
  movie,
  onSelectMovie,
  onFindSimilar,
  isSaved = false,
  onToggleWatchlist,
  matchScore,
  className = ''
}: TasteDiveMovieCardProps) {
  
  // Format rating: normalize to 5-star or 10-star display
  const displayRating = movie.rating
    ? (movie.rating > 5 ? (movie.rating / 2).toFixed(1) : movie.rating.toFixed(1))
    : '4.3';

  const handleCardClick = () => {
    audioSynthesizer.playSelectSound();
    if (onFindSimilar) {
      onFindSimilar(movie);
    } else {
      onSelectMovie(movie);
    }
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioSynthesizer.playBookmarkSound();
    if (onToggleWatchlist) {
      onToggleWatchlist(movie);
    }
  };

  return (
    <div className={`flex flex-col text-left group w-full card-glow-hover rounded-2xl transition-all duration-300 ${className}`}>
      
      {/* Poster Container with Sheen Reflection & Micro-Interactions */}
      <div 
        onClick={handleCardClick}
        className="relative aspect-poster w-full rounded-2xl overflow-hidden cursor-pointer bg-slate-100 dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 group-hover:border-[#E75A3C]/70 shadow-sm group-hover:shadow-2xl transition-all duration-300 sheen-effect ring-1 ring-inset ring-black/5 dark:ring-white/5"
      >
        <MoviePoster 
          movie={movie} 
          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out" 
        />

        {/* Ambient Dark Bottom Vignette for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-50 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Floating Glass Rating Badge (Top Right) */}
        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20 text-xs font-bold font-mono flex items-center gap-1 shadow-md z-10">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>{displayRating}</span>
          <span className="text-[10px] text-white/60 font-normal">/5</span>
        </div>

        {/* Floating Quick Bookmark / Save Action (Top Left) */}
        {onToggleWatchlist && (
          <button
            type="button"
            onClick={handleBookmarkClick}
            aria-label={isSaved ? "Remove from saved" : "Save movie"}
            title={isSaved ? "Saved to your list" : "Save to your list"}
            className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md z-10 cursor-pointer ${
              isSaved
                ? 'bg-[#E75A3C] text-white ring-2 ring-white/90 scale-100 opacity-100'
                : 'bg-black/60 backdrop-blur-md text-white/80 hover:text-white hover:bg-black/90 opacity-0 group-hover:opacity-100 hover:scale-110'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-white stroke-white' : ''}`} />
          </button>
        )}

        {/* Smart Match Score Badge (Optional, when provided for recommendations) */}
        {matchScore !== undefined && (
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-black font-mono tracking-wider flex items-center gap-1 shadow-md z-10">
            <Sparkles className="w-3 h-3" />
            <span>{matchScore}% MATCH</span>
          </div>
        )}

        {/* Hover Action Overlay Slide-up */}
        <div className="absolute inset-0 flex items-center justify-center p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
          <span className="px-4 py-2 rounded-full bg-white text-slate-900 font-bold text-xs shadow-2xl flex items-center gap-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
            <span>View Similar</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E75A3C]" />
          </span>
        </div>
      </div>

      {/* TasteDive Reaction Buttons directly under poster */}
      <div className="mt-3">
        <TasteDiveReactionButtons
          itemId={movie.id}
          initialLikes={movie.likesCount ?? 142}
          initialMeh={movie.mehCount ?? 18}
          initialDislike={movie.dislikeCount ?? 12}
        />
      </div>

      {/* Meta Information with Luxury Typography */}
      <div className="mt-2.5 space-y-1">
        {/* Category & Language Tag */}
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E75A3C] font-mono">
          <span>MOVIES</span>
          {movie.language && (
            <>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-slate-500 dark:text-slate-400">{movie.language}</span>
            </>
          )}
        </div>

        {/* Movie Title */}
        <h4 
          onClick={handleCardClick}
          className="text-base font-black text-slate-900 dark:text-white group-hover:text-[#E75A3C] transition-colors cursor-pointer line-clamp-1 leading-snug tracking-tight font-display"
          title={movie.title}
        >
          {movie.title}
        </h4>

        {/* Release year & Genres */}
        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1.5 truncate">
          <span className="font-semibold text-slate-700 dark:text-slate-300">{movie.year}</span>
          {movie.genres && movie.genres.length > 0 && (
            <>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="truncate">{movie.genres.slice(0, 2).join(', ')}</span>
            </>
          )}
        </div>

        {/* Overview Snippet */}
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-sans pt-0.5">
          {movie.overview}
        </p>
      </div>
    </div>
  );
}
