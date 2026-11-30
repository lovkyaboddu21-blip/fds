"""
CineMatch AI - Data Preprocessing & Feature Engineering Module
Handles loading TMDB 5000 movies, credits, and MovieLens ratings datasets,
JSON extraction, missing value imputation, entity normalization, and metadata tag synthesis.
"""

import os
import ast
import json
import re

def safe_parse_json(text):
    """Safely parse JSON or stringified python literal list/dict."""
    if not text or not isinstance(text, str):
        return []
    text = text.strip()
    if not text or text == "[]":
        return []
    try:
        return json.loads(text)
    except Exception:
        try:
            return ast.literal_eval(text)
        except Exception:
            return []

def clean_entity_name(name):
    """
    Remove spaces and special characters from entity names (director, actors, genres)
    so vectorizer treats 'Christopher Nolan' as 'christophernolan' (single unique token).
    """
    if not name:
        return ""
    return re.sub(r"[^\w\s]", "", str(name)).replace(" ", "").lower()

def extract_top_cast(cast_data, limit=3):
    """Extract top N cast actor names."""
    if isinstance(cast_data, str):
        cast_data = safe_parse_json(cast_data)
    if not isinstance(cast_data, list):
        return []
    
    names = []
    for item in cast_data[:limit]:
        if isinstance(item, dict) and "name" in item:
            names.append(item["name"])
    return names

def extract_director(crew_data):
    """Extract director name from crew list."""
    if isinstance(crew_data, str):
        crew_data = safe_parse_json(crew_data)
    if not isinstance(crew_data, list):
        return ""
    
    for item in crew_data:
        if isinstance(item, dict) and item.get("job") == "Director":
            return item.get("name", "")
    return ""

def extract_names(json_data):
    """Extract all 'name' attributes from JSON list or split comma-separated string."""
    if not json_data:
        return []
    if isinstance(json_data, str):
        stripped = json_data.strip()
        if stripped.startswith("["):
            json_data = safe_parse_json(stripped)
        else:
            return [part.strip() for part in stripped.split(",") if part.strip()]
    if not isinstance(json_data, list):
        return []
    
    return [item["name"] for item in json_data if isinstance(item, dict) and "name" in item]

def extract_year(date_str):
    """Extract 4-digit release year from date string."""
    if not date_str or not isinstance(date_str, str):
        return "Unknown"
    match = re.search(r"\b(\d{4})\b", date_str)
    return match.group(1) if match else "Unknown"

class MovieRecord:
    """Lightweight representation of a processed movie record."""
    def __init__(self, movie_id, title, genres, keywords, overview, release_year,
                 vote_average, vote_count, popularity, director, cast, tags):
        self.movie_id = int(movie_id)
        self.title = str(title).strip()
        self.genres = genres if isinstance(genres, list) else []
        self.keywords = keywords if isinstance(keywords, list) else []
        self.overview = str(overview or "")
        self.release_year = str(release_year)
        self.vote_average = float(vote_average or 0.0)
        self.vote_count = int(vote_count or 0)
        self.popularity = float(popularity or 0.0)
        self.director = str(director or "")
        self.cast = cast if isinstance(cast, list) else []
        self.tags = str(tags or "")

    def to_dict(self):
        return {
            "movie_id": self.movie_id,
            "title": self.title,
            "genres": self.genres,
            "keywords": self.keywords,
            "overview": self.overview,
            "release_year": self.release_year,
            "vote_average": self.vote_average,
            "vote_count": self.vote_count,
            "popularity": self.popularity,
            "director": self.director,
            "cast": self.cast,
            "tags": self.tags
        }

def load_and_preprocess_movies(movies_csv_path, credits_csv_path):
    """
    Loads and cleans TMDB 5000 movies and credits files.
    Merges on movie id, extracts entities, constructs normalized tags.
    Returns list of MovieRecord instances.
    """
    import csv

    # Read credits into dictionary keyed by movie_id
    credits_map = {}
    if os.path.exists(credits_csv_path):
        with open(credits_csv_path, mode="r", encoding="utf-8", errors="ignore") as f:
            reader = csv.DictReader(f)
            for row in reader:
                m_id = row.get("movie_id") or row.get("id")
                if m_id:
                    try:
                        m_id = int(m_id)
                        credits_map[m_id] = {
                            "cast": row.get("cast", "[]"),
                            "crew": row.get("crew", "[]")
                        }
                    except ValueError:
                        continue

    movie_records = []
    seen_titles = set()

    with open(movies_csv_path, mode="r", encoding="utf-8", errors="ignore") as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_id = row.get("id") or row.get("movie_id")
            title = row.get("title") or row.get("original_title") or ""
            title = title.strip()
            if not raw_id or not title:
                continue
            
            try:
                m_id = int(raw_id)
            except ValueError:
                continue

            # Deduplicate by title
            if title.lower() in seen_titles:
                continue
            seen_titles.add(title.lower())

            # Parse genres and keywords
            raw_genres = row.get("genres", "[]")
            genres_list = extract_names(raw_genres)

            raw_keywords = row.get("keywords", "[]")
            keywords_list = extract_names(raw_keywords)

            # Retrieve credits
            credit_info = credits_map.get(m_id, {})
            raw_cast = credit_info.get("cast") or row.get("cast", "[]")
            raw_crew = credit_info.get("crew") or row.get("crew", "[]")

            cast_list = extract_top_cast(raw_cast, limit=3)
            director = extract_director(raw_crew)

            overview = row.get("overview", "").strip()
            release_date = row.get("release_date", "")
            release_year = extract_year(release_date)

            try:
                vote_avg = float(row.get("vote_average", 0.0))
            except ValueError:
                vote_avg = 0.0

            try:
                vote_cnt = int(float(row.get("vote_count", 0)))
            except ValueError:
                vote_cnt = 0

            try:
                pop = float(row.get("popularity", 0.0))
            except ValueError:
                pop = 0.0

            # Entity normalization for TF-IDF / Tag synthesis
            # Example: 'Christopher Nolan' -> 'christophernolan'
            director_token = clean_entity_name(director)
            cast_tokens = [clean_entity_name(c) for c in cast_list]
            genre_tokens = [clean_entity_name(g) for g in genres_list]
            keyword_tokens = [clean_entity_name(k) for k in keywords_list]
            overview_tokens = overview.lower()

            # Combined metadata tags string
            combined_tags = (
                f"{overview_tokens} "
                f"{' '.join(genre_tokens)} "
                f"{' '.join(keyword_tokens)} "
                f"{' '.join(cast_tokens)} "
                f"{director_token}"
            ).strip()

            record = MovieRecord(
                movie_id=m_id,
                title=title,
                genres=genres_list,
                keywords=keywords_list,
                overview=overview,
                release_year=release_year,
                vote_average=vote_avg,
                vote_count=vote_cnt,
                popularity=pop,
                director=director,
                cast=cast_list,
                tags=combined_tags
            )
            movie_records.append(record)

    return movie_records

def load_ratings(ratings_csv_path, valid_movie_ids=None):
    """
    Loads MovieLens ratings CSV (userId, movieId/movie_id, rating).
    Filters to valid movie IDs if supplied.
    Returns list of dicts: [{'userId': int, 'movieId': int, 'rating': float}].
    """
    import csv
    ratings = []
    if not os.path.exists(ratings_csv_path):
        return ratings

    with open(ratings_csv_path, mode="r", encoding="utf-8", errors="ignore") as f:
        reader = csv.DictReader(f)
        for row in reader:
            user_id = row.get("userId") or row.get("user_id")
            movie_id = row.get("movieId") or row.get("movie_id")
            rating = row.get("rating")
            if not user_id or not movie_id or not rating:
                continue
            try:
                u_id = int(user_id)
                m_id = int(movie_id)
                r_val = float(rating)
            except ValueError:
                continue

            if valid_movie_ids is not None and m_id not in valid_movie_ids:
                continue

            ratings.append({
                "userId": u_id,
                "movieId": m_id,
                "rating": r_val
            })

    return ratings

