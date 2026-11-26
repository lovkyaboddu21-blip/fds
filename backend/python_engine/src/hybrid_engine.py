"""
CineMatch AI - Hybrid Recommendation Engine
Blends Content-Based Filtering (metadata cosine similarity) and Collaborative
Filtering (Truncated SVD Matrix Factorization) into a unified scoring function.
Applies real-time catalog filtering and ranking.
"""

import numpy as np

class HybridEngine:
    """
    Combines Content-Based similarity and Collaborative user preferences
    using a convex combination scoring metric:
        Score_hybrid = alpha * Score_content + (1 - alpha) * Score_collab
    """
    def __init__(self, content_engine, collaborative_engine, movie_records):
        self.content_engine = content_engine
        self.collaborative_engine = collaborative_engine
        self.movie_records = movie_records
        self.movie_dict = {m.movie_id: m for m in movie_records}
        self.title_dict = {m.title.lower(): m for m in movie_records}

    def recommend(self, query_title_or_id, user_id=None, alpha=0.5,
                  top_n=10, genre_filter=None, min_rating=0.0, min_votes=0):
        """
        Generates top N personalized hybrid recommendations.
        
        Args:
            query_title_or_id: String title or integer ID of query movie.
            user_id: Target user ID (integer), or None for unbiased content-weighted.
            alpha: Weight balancing content (alpha) vs collaborative (1 - alpha).
            top_n: Number of recommendations to return (default 10).
            genre_filter: Optional list or string of genres to filter by.
            min_rating: Minimum TMDB vote_average threshold.
            min_votes: Minimum TMDB vote_count threshold.
            
        Returns:
            list of dicts containing ranked recommendation records and score metrics.
        """
        # Determine query movie
        query_idx = self.content_engine.get_movie_index(query_title_or_id)
        query_movie = None
        if query_idx is not None:
            query_movie = self.movie_records[query_idx]

        # 1. Content scores array
        content_scores = self.content_engine.get_content_scores(query_title_or_id)

        # 2. Collaborative scores array
        if user_id is not None:
            collab_scores = self.collaborative_engine.get_user_scores(user_id)
        else:
            collab_scores = self.collaborative_engine.get_user_scores(-1)

        # 3. Hybrid convex combination
        alpha = float(np.clip(alpha, 0.0, 1.0))
        hybrid_scores = (alpha * content_scores) + ((1.0 - alpha) * collab_scores)

        # Standardize genre filter format
        active_genres = None
        if genre_filter:
            if isinstance(genre_filter, str) and genre_filter.lower() != "all":
                active_genres = {genre_filter.strip().lower()}
            elif isinstance(genre_filter, (list, tuple, set)):
                active_genres = {g.strip().lower() for g in genre_filter if g.lower() != "all"}
                if not active_genres:
                    active_genres = None

        # 4. Filter and rank candidate movies
        candidates = []
        for idx, movie in enumerate(self.movie_records):
            # Exclude the query movie itself
            if query_movie and movie.movie_id == query_movie.movie_id:
                continue

            # Rating threshold filter
            if movie.vote_average < min_rating:
                continue

            # Minimum votes filter
            if movie.vote_count < min_votes:
                continue

            # Genre filter
            if active_genres:
                movie_genres_lower = {g.lower() for g in movie.genres}
                if not active_genres.intersection(movie_genres_lower):
                    continue

            h_score = float(hybrid_scores[idx])
            c_score = float(content_scores[idx])
            cf_score = float(collab_scores[idx])

            candidates.append({
                "movie_id": movie.movie_id,
                "title": movie.title,
                "release_year": movie.release_year,
                "genres": movie.genres,
                "vote_average": movie.vote_average,
                "vote_count": movie.vote_count,
                "director": movie.director,
                "cast": movie.cast,
                "overview": movie.overview,
                "match_score": round(h_score * 100, 1),
                "content_score": round(c_score * 100, 1),
                "collab_score": round(cf_score * 100, 1),
                "_raw_score": h_score
            })

        # Sort descending by hybrid match score
        candidates.sort(key=lambda x: x["_raw_score"], reverse=True)

        return candidates[:top_n]

