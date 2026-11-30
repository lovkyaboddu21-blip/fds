import type { Movie, MovieLanguage, RecommendationMatch } from '../types';
import { MOVIES } from '../catalog_store/catalog';

/**
 * Finds similar films based on shared narrative themes, genres, and mood.
 * Supports dynamic neural hybrid weighting between content similarity (themes/genres)
 * and collaborative rating balance (alpha).
 * 
 * Generates human-readable "Why this match?" explanations strictly based on shared tags.
 * 
 * @param sourceMovie - The reference film selected by the user
 * @param targetLanguage - Optional language filter (e.g. 'Malayalam', 'All')
 * @param limit - Maximum number of recommendations to return (default 5)
 * @param alpha - Neural hybrid balance factor (0.0 = collaborative/rating bias, 1.0 = pure metadata overlap)
 */
export function findSimilarMovies(
  sourceMovie: Movie, 
  targetLanguage: MovieLanguage | 'All' = 'All', 
  limit: number = 5,
  alpha: number = 0.5
): RecommendationMatch[] {
  if (!sourceMovie) return [];

  // Filter pool by language if specified
  const pool = MOVIES.filter(m => {
    if (m.id === sourceMovie.id) return false;
    if (targetLanguage !== 'All' && m.language !== targetLanguage) return false;
    return true;
  });

  const scoredMovies = pool.map(candidate => {
    // 1. Content Similarity: shared themes + genres + mood
    const sharedThemes = candidate.themes.filter(t => sourceMovie.themes.includes(t));
    const sharedGenres = candidate.genres.filter(g => sourceMovie.genres.includes(g));
    const sharedMoods = candidate.mood.filter(m => sourceMovie.mood.includes(m));

    const totalSharedTags = sharedThemes.length * 2.0 + sharedGenres.length * 1.5 + sharedMoods.length * 1.0;
    const maxPossibleTags = (sourceMovie.themes.length * 2.0) + (sourceMovie.genres.length * 1.5) + (sourceMovie.mood.length * 1.0);
    const contentScore = maxPossibleTags > 0 ? (totalSharedTags / maxPossibleTags) : 0;

    // 2. Collaborative / Quality Score: Normalized rating
    const ratingScore = candidate.rating ? (candidate.rating / 10) : 0.8;
    const collaborativeScore = ratingScore;

    // 3. Dynamic Neural Hybrid Score (clamped alpha between 0 and 1)
    const effectiveAlpha = Math.max(0, Math.min(1, alpha));
    const similarityScore = (contentScore * effectiveAlpha) + (collaborativeScore * (1 - effectiveAlpha));
    const matchScore = Math.round(similarityScore * 100);

    // 4. Generate Explainable AI metadata ("Why this match?")
    let matchExplanation = '';
    const reasons: string[] = [];

    if (sharedThemes.length > 0) {
      reasons.push(`narrative themes (${sharedThemes.slice(0, 2).join(', ')})`);
    }
    if (sharedGenres.length > 0) {
      reasons.push(`genre style (${sharedGenres.slice(0, 2).join(', ')})`);
    }
    if (sharedMoods.length > 0) {
      reasons.push(`pacing tone (${sharedMoods.slice(0, 2).join(', ')})`);
    }

    if (candidate.director && candidate.director === sourceMovie.director) {
      reasons.unshift(`visionary direction by ${candidate.director}`);
    }

    if (reasons.length > 0) {
      matchExplanation = `Recommended for shared ${reasons.join(' and ')}.`;
    } else {
      matchExplanation = `High global cinematic acclaim in ${candidate.language} cinema.`;
    }

    return {
      ...candidate,
      matchScore,
      matchPercentage: matchScore,
      matchExplanation,
      sharedThemes,
      sharedGenres,
      sharedMoods
    } as RecommendationMatch;
  });

  // Sort descending by calculated hybrid similarity score
  scoredMovies.sort((a, b) => b.matchScore - a.matchScore);

  return scoredMovies.slice(0, limit);
}

/**
 * Searches the catalog across title, director, themes, genres, and language.
 */
export function searchMovies(query: string, limit: number = 6): Movie[] {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();

  const scored: { movie: Movie; score: number }[] = [];
  for (const m of MOVIES) {
    const title = m.title.toLowerCase();
    const words = title.split(/\s+/);
    let score = 0;

    if (title === q) score = 100;
    else if (title.startsWith(q)) score = 80;
    else if (words.some(w => w.startsWith(q))) score = 60;
    else if (q.length >= 2 && title.includes(q)) score = 40;
    else if (q.length >= 2) {
      if (m.director.toLowerCase().includes(q)) score = 25;
      else if (m.language.toLowerCase() === q || m.language.toLowerCase().startsWith(q)) score = 22;
      else if (m.genres.some(g => g.toLowerCase().includes(q))) score = 18;
      else if (q.length >= 3 && m.themes.some(t => t.toLowerCase().includes(q))) score = 12;
    }

    if (score > 0) {
      scored.push({ movie: m, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || (b.movie.rating ?? 0) - (a.movie.rating ?? 0));
  return scored.slice(0, limit).map(s => s.movie);
}

/**
 * Returns distinct themes across the catalog for DNA filtering.
 */
export function getAllThemes(): string[] {
  const set = new Set<string>();
  MOVIES.forEach(m => m.themes.forEach(t => set.add(t)));
  return Array.from(set).sort();
}

/**
 * Returns distinct moods across the catalog.
 */
export function getAllMoods(): string[] {
  const set = new Set<string>();
  MOVIES.forEach(m => m.mood.forEach(mo => set.add(mo)));
  return Array.from(set).sort();
}
