import type { Movie } from '../types';

function parseVoteCount(voteCount?: string): number {
  if (!voteCount) return 12000;
  const cleaned = voteCount.trim().toLowerCase();
  const num = parseFloat(cleaned.replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(num) || num <= 0) return 12000;
  if (cleaned.endsWith('m')) return Math.round(num * 1_000_000);
  if (cleaned.endsWith('k')) return Math.round(num * 1_000);
  return Math.round(num);
}

function hashId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Computes consistent, realistic per-movie Like / Meh / Dislike counts
 * from the film's rating and voteCount when explicit counts aren't stored.
 */
export function getMovieReactionCounts(movie: Movie): {
  likes: number;
  meh: number;
  dislike: number;
} {
  if (
    movie.likesCount != null &&
    movie.mehCount != null &&
    movie.dislikeCount != null
  ) {
    return {
      likes: movie.likesCount,
      meh: movie.mehCount,
      dislike: movie.dislikeCount,
    };
  }

  const votes = parseVoteCount(movie.voteCount);
  const rating10 = movie.rating
    ? movie.rating > 5
      ? movie.rating
      : movie.rating * 2
    : 7.5;
  const seed = hashId(movie.id);

  // Community reactions ~ 3.5% - 5.5% of total votes, clamped for readability
  const engagementRate = 0.035 + ((seed % 21) / 1000);
  const totalReactions = Math.max(120, Math.round(votes * engagementRate));

  // Higher rating -> higher like share, lower meh/dislike share
  const likeRatio = Math.min(0.93, Math.max(0.52, 0.35 + (rating10 - 5) * 0.12));
  const dislikeRatio = Math.min(0.22, Math.max(0.02, (9.8 - rating10) * 0.035));
  const mehRatio = Math.max(0.04, 1 - likeRatio - dislikeRatio);

  return {
    likes: movie.likesCount ?? Math.max(25, Math.round(totalReactions * likeRatio)),
    meh: movie.mehCount ?? Math.max(4, Math.round(totalReactions * mehRatio)),
    dislike: movie.dislikeCount ?? Math.max(2, Math.round(totalReactions * dislikeRatio)),
  };
}
