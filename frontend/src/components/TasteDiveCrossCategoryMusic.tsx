import React, { useState } from 'react';
import { Movie } from '../types';
import { MUSIC_ARTISTS } from '../catalog_store/crossCategoryData';
import TasteDiveReactionButtons from './TasteDiveReactionButtons';
import { ChevronDown, Music2, ExternalLink } from 'lucide-react';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface TasteDiveCrossCategoryMusicProps {
  sourceMovie: Movie;
}

export default function TasteDiveCrossCategoryMusic({
  sourceMovie
}: TasteDiveCrossCategoryMusicProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Filter artists
  const allMusicGenres = ['Indie Pop', 'Film Score', 'Contemporary Folk', 'Melody', 'Folk Rock', 'Soul'];

  const filteredArtists = selectedGenre === 'All'
    ? MUSIC_ARTISTS
    : MUSIC_ARTISTS.filter(a => a.genres.includes(selectedGenre));

  // Top artists for the context line
  const topNames = MUSIC_ARTISTS.slice(0, 3).map(a => a.name);
  const contextLine = `If you like ${sourceMovie.title}, you might also like: ${topNames[0]}, ${topNames[1]}, and ${topNames[2]}`;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left border-t border-slate-200/90 bg-white text-slate-900">
      
      {/* Title & Filter (Screenshot 1) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-1">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Cross-category suggestions
          </h2>
          <h3 className="text-xl sm:text-2xl font-bold text-[#7C3AED] mt-1">
            Music
          </h3>
        </div>

        {/* Filter by: Genre dropdown */}
        <div className="relative inline-block text-left self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              audioSynthesizer.playHoverSound();
              setIsDropdownOpen(prev => !prev);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F3F5] hover:bg-[#E9ECEF] text-slate-800 text-xs font-bold transition cursor-pointer border border-slate-200"
          >
            <span className="text-slate-500 font-normal">Filter by:</span>
            <span>{selectedGenre === 'All' ? 'Genre' : selectedGenre}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white border border-slate-200 shadow-xl py-1 z-30">
              <button
                type="button"
                onClick={() => {
                  setSelectedGenre('All');
                  setIsDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-xs font-bold transition ${
                  selectedGenre === 'All'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                All Genres
              </button>
              {allMusicGenres.map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGenre(g);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs transition ${
                    selectedGenre === g
                      ? 'bg-purple-600 text-white font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Context line matching Screenshot 1 */}
      <p className="text-xs sm:text-sm text-slate-600 mb-6 font-medium">
        If you like <strong className="text-slate-900 font-extrabold">{sourceMovie.title}</strong>, you might also like: <span className="font-bold text-slate-900">{topNames[0]}, {topNames[1]}, and {topNames[2]}</span>
      </p>

      {/* Responsive Music Cards Row with Large Visual Presence */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-7">
        {filteredArtists.map(artist => (
          <div key={artist.id} className="flex flex-col text-left group card-glow-hover rounded-2xl p-1">
            {/* Artist photo with rounded corners & sheen effect */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-sm bg-slate-100 border border-slate-200 group-hover:border-purple-400/80 transition-all sheen-effect">
              <img
                src={artist.photo}
                alt={artist.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md flex items-center gap-1.5 text-purple-300 text-xs font-mono font-bold border border-white/10">
                <Music2 className="w-3.5 h-3.5 text-purple-400" />
                <span>Artist</span>
              </div>
            </div>

            {/* Reaction Bar under artist photo */}
            <div className="mt-3">
              <TasteDiveReactionButtons
                itemId={`music_${artist.id}`}
                initialLikes={artist.likes}
                initialMeh={Math.floor(artist.likes * 0.04)}
                initialDislike={Math.floor(artist.likes * 0.02)}
              />
            </div>

            {/* Metadata with Luxury Typography */}
            <div className="mt-2.5 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] font-mono">
                MUSIC • {artist.genres[0] || 'SOUNDTRACK'}
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-1 leading-snug font-display">
                {artist.name}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
                {artist.bio}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
