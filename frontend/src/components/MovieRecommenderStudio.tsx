import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  Sliders, 
  Film, 
  Brain, 
  Globe, 
  Clapperboard, 
  Layers, 
  ArrowRight, 
  Bookmark, 
  Star,
  CheckCircle2,
  Flame,
  Info
} from 'lucide-react';
import { Movie } from '../types';
import { MOVIES } from '../catalog_store/catalog';
import { findSimilarMovies } from '../engine/recommendationEngine';
import MoviePoster from './MoviePoster';
import { audioSynthesizer } from '../utils/audioSynthesizer';

interface MovieRecommenderStudioProps {
  onSelectMovie: (movie: Movie) => void;
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
}

export default function MovieRecommenderStudio({
  onSelectMovie,
  watchlist,
  onToggleWatchlist
}: MovieRecommenderStudioProps) {
  // Currently chosen seed film to generate sector recommendations for
  const [selectedMovieId, setSelectedMovieId] = useState<string>('agent-sai-srinivasa-athreya');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  
  // Interactive Neural Hybrid Alpha slider (0.0 = Collab, 1.0 = Content)
  const [alpha, setAlpha] = useState<number>(0.65);
  const [showAdvancedTuning, setShowAdvancedTuning] = useState<boolean>(false);

  // Active sector tab filter: 'all' | 'content' | 'collab' | 'director' | 'regional'
  const [activeSector, setActiveSector] = useState<'all' | 'content' | 'collab' | 'director' | 'regional'>('all');

  // Currently selected film object
  const currentMovie = useMemo(() => {
    return MOVIES.find(m => m.id === selectedMovieId) || MOVIES[0];
  }, [selectedMovieId]);

  // Filtered search list for the picker
  const filteredSearchMovies = useMemo(() => {
    if (!searchQuery.trim()) return MOVIES.slice(0, 8);
    const q = searchQuery.toLowerCase().trim();
    return MOVIES.filter(m => 
      m.title.toLowerCase().includes(q) || 
      m.director.toLowerCase().includes(q) ||
      m.language.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  // =========================================================================
  // SECTOR 1: Content & Plot DNA Sector (Shared themes + genres + mood)
  // =========================================================================
  const contentSectorMovies = useMemo(() => {
    return findSimilarMovies(currentMovie, 'All', 6, 1.0).map(m => {
      const candidate = MOVIES.find(x => x.id === m.id) || m;
      const sharedThemes = candidate.themes.filter(t => currentMovie.themes.includes(t));
      return {
        ...candidate,
        sectorTag: sharedThemes.length > 0 ? `#${sharedThemes[0]}` : '#PlotMatch',
        sectorNote: `Shared narrative DNA: ${sharedThemes.slice(0, 2).join(' & ') || candidate.genres.join(', ')}`
      };
    });
  }, [currentMovie]);

  // =========================================================================
  // SECTOR 2: Collaborative Cinephile & Audience Taste Sector
  // =========================================================================
  const collabSectorMovies = useMemo(() => {
    return findSimilarMovies(currentMovie, 'All', 6, 0.0).map(m => {
      const candidate = MOVIES.find(x => x.id === m.id) || m;
      return {
        ...candidate,
        sectorTag: `★ ${candidate.rating}/10 High Acclaim`,
        sectorNote: `Loved by cinephiles who celebrated ${currentMovie.title}`
      };
    });
  }, [currentMovie]);

  // =========================================================================
  // SECTOR 3: Director Auteur & Cinematic Style Sector
  // =========================================================================
  const directorSectorMovies = useMemo(() => {
    // Check same director or kindred mood directors
    const sameDirector = MOVIES.filter(m => m.id !== currentMovie.id && m.director === currentMovie.director);
    const kindredMood = MOVIES.filter(m => 
      m.id !== currentMovie.id && 
      m.director !== currentMovie.director &&
      m.mood.some(md => currentMovie.mood.includes(md))
    ).sort((a, b) => b.rating - a.rating);

    const pool = [...sameDirector, ...kindredMood].slice(0, 6);
    return pool.map(candidate => ({
      ...candidate,
      sectorTag: candidate.director === currentMovie.director ? `dir. ${candidate.director}` : `Auteur Tone`,
      sectorNote: candidate.director === currentMovie.director 
        ? `Same visionary filmmaker (${candidate.director})`
        : `Kindred pacing and directorial tone (${candidate.mood.join(', ')})`
    }));
  }, [currentMovie]);

  // =========================================================================
  // SECTOR 4: Regional & Cross-Industry Cinema Sector
  // =========================================================================
  const regionalSectorMovies = useMemo(() => {
    // Prioritize films from OTHER languages with high thematic resonance
    const crossLang = MOVIES.filter(m => m.id !== currentMovie.id && m.language !== currentMovie.language);
    const matches = findSimilarMovies(currentMovie, 'All', 12, alpha);
    const crossMatched = matches
      .filter(m => m.language !== currentMovie.language)
      .slice(0, 6);

    const fallback = crossLang.sort((a, b) => b.rating - a.rating).slice(0, 6);
    const list = crossMatched.length >= 3 ? crossMatched : fallback;

    return list.map(m => {
      const candidate = MOVIES.find(x => x.id === m.id) || m;
      return {
        ...candidate,
        sectorTag: `${candidate.language} Cinema`,
        sectorNote: `Top parallel recommendation across ${candidate.language} industry`
      };
    });
  }, [currentMovie, alpha]);

  // Quick Pick preset buttons
  const quickPickFilms = [
    { id: 'agent-sai-srinivasa-athreya', title: 'Agent Sai' },
    { id: 'bommarillu', title: 'Bommarillu' },
    { id: 'inception', title: 'Inception' },
    { id: 'kahaani', title: 'Kahaani' },
    { id: 'drishyam-malayalam', title: 'Drishyam' },
    { id: 'vikram', title: 'Vikram' },
    { id: 'interstellar', title: 'Interstellar' }
  ];

  return (
    <div className="w-full bg-[#FAFAFC] text-slate-900 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================================================================= */}
        {/* HEADER: Recommendation Studio                                     */}
        {/* ================================================================= */}
        <div className="text-left mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#E75A3C] text-[10px] font-bold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 fill-[#E75A3C]" />
            <span>AI Recommendation Studio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            Recommend a <span className="text-[#E75A3C]">Movie</span> by Specific Sectors
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Select any film to explore tailored recommendation sectors: from deep plot narrative DNA and cinephile collaborative taste, to visionary auteur style and cross-language cinema.
          </p>
        </div>

        {/* ================================================================= */}
        {/* SELECTION BAR & QUICK CHIPS                                       */}
        {/* ================================================================= */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm mb-8 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Searchable Picker */}
            <div className="lg:col-span-7">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                1. Choose or Search Any Film to Recommend For:
              </label>
              
              <div className="relative">
                <div 
                  onClick={() => setIsSearchOpen(true)}
                  className="flex items-center gap-3 w-full bg-[#F1F3F5] hover:bg-[#E9ECEF] rounded-xl px-4 py-3 border border-slate-200 text-sm cursor-pointer transition-colors shadow-inner"
                >
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-bold text-slate-900 truncate">
                    {currentMovie.title} ({currentMovie.year})
                  </span>
                  <span className="ml-auto text-xs px-2.5 py-0.5 rounded-full bg-white text-[#E75A3C] font-semibold border border-slate-200 shrink-0">
                    {currentMovie.language}
                  </span>
                </div>

                {/* Dropdown popup */}
                {isSearchOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-slate-200 shadow-2xl z-40 p-3 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="relative mb-2">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="text"
                        autoFocus
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Type movie name, director, or genre..."
                        className="w-full bg-[#F8F9FA] border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#E75A3C]"
                      />
                    </div>

                    <div className="max-h-60 overflow-y-auto space-y-1">
                      {filteredSearchMovies.map(movie => (
                        <div
                          key={movie.id}
                          onClick={() => {
                            audioSynthesizer.playSelectSound();
                            setSelectedMovieId(movie.id);
                            setIsSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition ${
                            movie.id === currentMovie.id 
                              ? 'bg-orange-50 text-[#E75A3C] font-bold' 
                              : 'hover:bg-slate-100 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span className="font-semibold truncate">{movie.title}</span>
                            <span className="text-[11px] text-slate-400">({movie.year})</span>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 shrink-0">
                            {movie.language}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
                      <button 
                        type="button" 
                        onClick={() => setIsSearchOpen(false)}
                        className="text-xs text-slate-500 hover:text-slate-800 font-semibold px-2 py-1"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Active Reference Film Summary Card */}
            <div className="lg:col-span-5 bg-[#F8F9FA] p-4 rounded-xl border border-slate-200/90 flex items-center justify-between gap-4">
              <div className="space-y-1 truncate">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E75A3C] font-mono">
                  Active Reference Film
                </div>
                <div className="font-display font-extrabold text-sm sm:text-base text-slate-900 truncate">
                  {currentMovie.title}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  dir. {currentMovie.director} • {currentMovie.genres?.slice(0, 2).join(', ')}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-xl font-black text-slate-900 font-display">
                  {currentMovie.rating}<span className="text-xs text-slate-400 font-normal">/10</span>
                </div>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold border border-emerald-200">
                  4 Sectors Ready
                </span>
              </div>
            </div>

          </div>

          {/* Quick Pick Chips */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 flex-wrap justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400 font-semibold mr-1">Quick Select:</span>
              {quickPickFilms.map(chip => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => {
                    audioSynthesizer.playSelectSound();
                    setSelectedMovieId(chip.id);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer border ${
                    chip.id === currentMovie.id
                      ? 'bg-[#E75A3C] text-white border-[#E75A3C] shadow-xs'
                      : 'bg-[#F1F3F5] hover:bg-[#E9ECEF] text-slate-700 border-slate-200'
                  }`}
                >
                  {chip.title}
                </button>
              ))}
            </div>

            {/* Optional Collapsible Algorithm Tuning */}
            <button
              type="button"
              onClick={() => setShowAdvancedTuning(!showAdvancedTuning)}
              className="text-xs font-semibold text-slate-500 hover:text-[#E75A3C] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Sliders className="w-3 h-3 text-[#E75A3C]" />
              <span>{showAdvancedTuning ? 'Hide Controls' : 'Algorithm Tuning'}</span>
            </button>
          </div>

          {/* Collapsible Advanced Tuning Panel */}
          {showAdvancedTuning && (
            <div className="mt-3.5 pt-3.5 border-t border-slate-100 bg-[#F8F9FA] p-3.5 rounded-xl border border-slate-200/80 animate-in fade-in duration-150">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#E75A3C]" />
                  <span>Hybrid Balance Weight (α):</span>
                </span>
                <span className="font-extrabold text-[#E75A3C] font-mono">
                  {(alpha * 100).toFixed(0)}% Content-Based / {((1 - alpha) * 100).toFixed(0)}% Collaborative Filtering
                </span>
              </div>
              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={alpha}
                onChange={e => setAlpha(parseFloat(e.target.value))}
                className="w-full accent-[#E75A3C] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                <span>0.0 (Pure Audience Collaborative Taste)</span>
                <span>0.5 (Balanced Hybrid)</span>
                <span>1.0 (Pure Narrative Plot DNA)</span>
              </div>
            </div>
          )}

        </div>

        {/* ================================================================= */}
        {/* ACTIVE SECTOR TABS (Switch between sectors or view all)           */}
        {/* ================================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-8">
          {[
            { id: 'all', label: 'All Sectors Overview', icon: Layers, count: 24 },
            { id: 'content', label: 'Plot & Narrative DNA', icon: Brain, count: contentSectorMovies.length },
            { id: 'collab', label: 'Cinephile Audience Taste', icon: Star, count: collabSectorMovies.length },
            { id: 'director', label: 'Directorial & Auteur Tone', icon: Clapperboard, count: directorSectorMovies.length },
            { id: 'regional', label: 'Cross-Language Gems', icon: Globe, count: regionalSectorMovies.length }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeSector === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  audioSynthesizer.playHoverSound();
                  setActiveSector(tab.id as any);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-2xs ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#00D1B2]' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* SECTORS GRID CONTENT                                              */}
        {/* ================================================================= */}
        <div className="space-y-12">
          
          {/* SECTOR 1: Narrative & Plot DNA */}
          {(activeSector === 'all' || activeSector === 'content') && (
            <SectorSection
              sectorNumber="01"
              sectorTitle="Narrative & Plot DNA Sector"
              sectorSubtitle={`Films matching ${currentMovie.title}'s specific story mechanics, psychological twists, and thematic tropes.`}
              badgeColor="bg-purple-100 text-purple-700 border-purple-200"
              icon={Brain}
              movies={contentSectorMovies}
              onSelectMovie={onSelectMovie}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          )}

          {/* SECTOR 2: Cinephile Audience Taste */}
          {(activeSector === 'all' || activeSector === 'collab') && (
            <SectorSection
              sectorNumber="02"
              sectorTitle="Cinephile & Audience Taste Sector (Collaborative Filtering)"
              sectorSubtitle={`Movies frequently celebrated by viewers who loved ${currentMovie.title}, leveraging SVD latent user affinity.`}
              badgeColor="bg-amber-100 text-amber-700 border-amber-200"
              icon={Star}
              movies={collabSectorMovies}
              onSelectMovie={onSelectMovie}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          )}

          {/* SECTOR 3: Directorial & Auteur Tone */}
          {(activeSector === 'all' || activeSector === 'director') && (
            <SectorSection
              sectorNumber="03"
              sectorTitle="Directorial Auteur & Stylistic Pacing Sector"
              sectorSubtitle={`Films sharing ${currentMovie.director}'s signature visual craftsmanship, suspense pacing, and atmospheric intensity.`}
              badgeColor="bg-blue-100 text-blue-700 border-blue-200"
              icon={Clapperboard}
              movies={directorSectorMovies}
              onSelectMovie={onSelectMovie}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          )}

          {/* SECTOR 4: Cross-Language Gems */}
          {(activeSector === 'all' || activeSector === 'regional') && (
            <SectorSection
              sectorNumber="04"
              sectorTitle="Cross-Cinema Regional Gems Sector"
              sectorSubtitle={`Top companion cinema from other languages (Telugu, Tamil, Malayalam, Hindi, English) with parallel depth.`}
              badgeColor="bg-emerald-100 text-emerald-700 border-emerald-200"
              icon={Globe}
              movies={regionalSectorMovies}
              onSelectMovie={onSelectMovie}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          )}

        </div>

      </div>
    </div>
  );
}

// Sub-component for individual sector rendering
interface SectorSectionProps {
  sectorNumber: string;
  sectorTitle: string;
  sectorSubtitle: string;
  badgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  movies: any[];
  onSelectMovie: (movie: Movie) => void;
  watchlist: Movie[];
  onToggleWatchlist: (movie: Movie) => void;
}

function SectorSection({
  sectorNumber,
  sectorTitle,
  sectorSubtitle,
  badgeColor,
  icon: Icon,
  movies,
  onSelectMovie,
  watchlist,
  onToggleWatchlist
}: SectorSectionProps) {
  return (
    <section className="text-left bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold border ${badgeColor}`}>
              SECTOR {sectorNumber}
            </span>
            <span className="text-xs font-semibold text-slate-400">Recommendation Vector</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display flex items-center gap-2">
            <Icon className="w-5 h-5 text-[#E75A3C]" />
            <span>{sectorTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {sectorSubtitle}
          </p>
        </div>
      </div>

      {/* Movie Cards Row (Horizontal Scroll) */}
      <div className="flex items-stretch gap-5 overflow-x-auto no-scrollbar pb-3 pt-1">
        {movies.map(movie => {
          const isSaved = watchlist.some(w => w.id === movie.id);
          return (
            <div 
              key={movie.id}
              className="flex-none w-52 sm:w-56 flex flex-col group text-left transition-transform duration-200 hover:-translate-y-1.5"
            >
              {/* Poster Card */}
              <div 
                onClick={() => {
                  audioSynthesizer.playSelectSound();
                  onSelectMovie(movie);
                }}
                className="relative aspect-poster w-full rounded-2xl overflow-hidden cursor-pointer bg-slate-900 border border-slate-200 shadow-sm group-hover:shadow-xl transition-all"
              >
                <MoviePoster 
                  movie={movie} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />

                {/* Top Sector Tag Badge */}
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-bold border border-white/20 z-10 truncate max-w-[85%]">
                  {movie.sectorTag || movie.language}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-white/20 flex items-center gap-1 z-10">
                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                  <span>{movie.rating ? (movie.rating > 5 ? (movie.rating / 2).toFixed(1) : movie.rating) : '4.2'}</span>
                </div>

                {/* Hover Action */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3 z-20">
                  <span className="px-3 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold shadow-lg flex items-center gap-1">
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E75A3C]" />
                  </span>
                </div>
              </div>

              {/* Card Meta & Sector Note */}
              <div className="mt-3 space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#E75A3C] font-mono">
                    {movie.language} • {movie.year}
                  </div>
                  <h4 
                    onClick={() => {
                      audioSynthesizer.playSelectSound();
                      onSelectMovie(movie);
                    }}
                    className="font-display text-sm font-bold text-slate-900 group-hover:text-[#E75A3C] transition-colors cursor-pointer line-clamp-1 mt-0.5"
                    title={movie.title}
                  >
                    {movie.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mt-1">
                    {movie.sectorNote || movie.overview}
                  </p>
                </div>

                {/* Save button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      audioSynthesizer.playBookmarkSound();
                      onToggleWatchlist(movie);
                    }}
                    className={`w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                      isSaved 
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs' 
                        : 'bg-[#F1F3F5] hover:bg-[#E9ECEF] text-slate-700 border-slate-200'
                    }`}
                  >
                    <Bookmark className={`w-3 h-3 ${isSaved ? 'fill-white' : ''}`} />
                    <span>{isSaved ? 'Saved in Vault ✓' : 'Save Film'}</span>
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
