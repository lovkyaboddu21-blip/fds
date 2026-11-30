import { Movie } from '../types';

const trailerCache = new Map<string, string | null>();

/**
 * Resolves a YouTube trailer ID for any movie.
 * Uses hardcoded trailerYoutubeId if present, otherwise queries the backend TMDB /api/trailer endpoint.
 */
export async function resolveTrailerYoutubeId(movie: Movie): Promise<string | null> {
  if (movie.trailerYoutubeId) return movie.trailerYoutubeId;
  if (trailerCache.has(movie.id)) return trailerCache.get(movie.id) ?? null;

  const tmdbId = movie.tmdbId || (movie.id.startsWith('tmdb-') ? movie.id.replace('tmdb-', '') : '');
  const params = new URLSearchParams({
    title: movie.title,
    year: String(movie.year || '')
  });
  if (tmdbId) params.set('tmdbId', String(tmdbId));

  try {
    const res = await fetch(`http://localhost:3000/api/trailer?${params.toString()}`);
    if (!res.ok) return null;
    const data = await res.json();
    const ytId = data?.youtubeId || null;
    trailerCache.set(movie.id, ytId);
    return ytId;
  } catch {
    return null;
  }
}
