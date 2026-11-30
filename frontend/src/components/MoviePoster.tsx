import React, { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';
import { Movie } from '../types';

interface MoviePosterProps {
  movie: Movie;
  className?: string;
  priority?: boolean;
  showTitleFallbackAlways?: boolean;
}

/**
 * Editorial 2:3 Movie Poster with champagne bevel and title-based fallback
 */
export default function MoviePoster({ 
  movie, 
  className = '', 
  priority = false,
  showTitleFallbackAlways = false 
}: MoviePosterProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [useBackdrop, setUseBackdrop] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Active image source: try poster first, then backdrop
  const activeSrc = !useBackdrop ? (movie.poster || movie.backdrop) : movie.backdrop;
  const fallback = imageFailed || showTitleFallbackAlways || !activeSrc;

  useEffect(() => {
    setImageFailed(false);
    setUseBackdrop(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [movie.id, movie.poster]);

  const handleImageError = () => {
    // If poster failed and backdrop is available, try backdrop before showing fallback
    if (!useBackdrop && movie.backdrop && movie.backdrop !== movie.poster) {
      setUseBackdrop(true);
    } else {
      setImageFailed(true);
    }
  };

  return (
    <div className={`relative aspect-poster w-full overflow-hidden rounded-[8px] bg-slate-900 text-slate-100 select-none shadow-sm ${className}`}>
      {!fallback && (
        <img
          ref={imgRef}
          key={activeSrc}
          src={activeSrc}
          alt={`Poster for ${movie.title}`}
          width={400}
          height={600}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setIsLoaded(true)}
          onError={handleImageError}
          className="relative z-10 h-full w-full object-cover"
        />
      )}

      {/* Loading Skeleton Pulse behind image before it finishes decoding */}
      {!fallback && !isLoaded && (
        <div className="absolute inset-0 bg-slate-800/80 animate-pulse flex items-center justify-center pointer-events-none">
          <Film className="w-8 h-8 text-slate-600" />
        </div>
      )}

      {/* Tasteful editorial title-based fallback when image fails or offline */}
      {fallback && (
        <div 
          className="absolute inset-0 p-4 flex flex-col justify-between text-left"
          style={{
            background: movie.colorAccent 
              ? `linear-gradient(155deg, #181119 0%, ${movie.colorAccent} 100%)`
              : 'linear-gradient(155deg, #1E293B 0%, #0F172A 100%)'
          }}
        >
          {/* Top metadata */}
          <div className="flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-slate-300">
            <span className="px-2 py-0.5 rounded-[4px] bg-white/15 backdrop-blur-xs border border-white/10 text-white font-bold">
              {movie.language}
            </span>
            <span className="font-mono text-xs font-semibold text-white/90">{movie.year}</span>
          </div>

          {/* Center decorative film motif */}
          <div className="my-auto py-2 opacity-30 flex justify-center">
            <Film className="w-12 h-12 text-white stroke-[1.2]" />
          </div>

          {/* Bottom title & director */}
          <div>
            <div className="text-[10px] uppercase tracking-widest text-amber-400 font-bold mb-1 font-display">
              {movie.genres?.[0] || 'Feature Film'}
            </div>
            <div className="font-display text-base sm:text-lg font-extrabold leading-tight line-clamp-3 text-white tracking-tight">
              {movie.title}
            </div>
            {movie.director && (
              <p className="text-[11px] text-slate-300 mt-1 truncate font-medium">
                dir. {movie.director}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

