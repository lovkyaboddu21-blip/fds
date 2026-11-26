"""
CineMatch AI - Model Pipeline Interface (model.py)
Encapsulates end-to-end data ingestion, content-based vectorization,
collaborative Truncated SVD matrix factorization, and hybrid recommendation serving.
Handles fast serialization and deserialization using pickle / joblib.
"""

import os
import pickle
import numpy as np

from src.preprocess import load_and_preprocess_movies, load_ratings
from src.content_engine import ContentEngine
from src.collaborative_engine import CollaborativeEngine
from src.hybrid_engine import HybridEngine

class CineMatchModel:
    """
    Unified Machine Learning Pipeline for CineMatch AI.
    Integrates Content-Based Filtering, SVD Collaborative Filtering,
    and Hybrid Recommendation logic with persistence capabilities.
    """
    def __init__(self, max_features=5000, n_svd_components=15):
        self.max_features = max_features
        self.n_svd_components = n_svd_components
        
        self.movie_records = []
        self.content_engine = None
        self.collaborative_engine = None
        self.hybrid_engine = None
        self.is_fitted = False

    def fit(self, movies_csv, credits_csv, ratings_csv):
        """
        Executes end-to-end training pipeline:
        1. Ingests and cleans TMDB 5000 movies & credits metadata.
        2. Fits TF-IDF and computes pairwise Cosine Similarity matrix.
        3. Builds User-Item matrix and trains Truncated SVD Matrix Factorization.
        4. Initializes the Hybrid Recommendation Engine.
        """
        print("[INFO] Loading and preprocessing TMDB movies & credits...")
        self.movie_records = load_and_preprocess_movies(movies_csv, credits_csv)
        print(f"[INFO] Processed {len(self.movie_records)} unique movie records.")

        movie_ids = [m.movie_id for m in self.movie_records]
        valid_movie_ids = set(movie_ids)

        print("[INFO] Fitting Content-Based Engine (TF-IDF & Cosine Similarity)...")
        self.content_engine = ContentEngine(max_features=self.max_features)
        self.content_engine.fit(self.movie_records)

        print("[INFO] Loading MovieLens rating patterns...")
        ratings_data = load_ratings(ratings_csv, valid_movie_ids=valid_movie_ids)
        print(f"[INFO] Ingested {len(ratings_data)} valid user interaction records.")

        movie_averages = {m.movie_id: m.vote_average for m in self.movie_records}

        print("[INFO] Fitting Collaborative Engine (Truncated SVD Matrix Factorization)...")
        self.collaborative_engine = CollaborativeEngine(n_components=self.n_svd_components)
        self.collaborative_engine.fit(ratings_data, movie_ids, movie_averages=movie_averages)

        print("[INFO] Initializing Hybrid Recommendation Engine...")
        self.hybrid_engine = HybridEngine(
            content_engine=self.content_engine,
            collaborative_engine=self.collaborative_engine,
            movie_records=self.movie_records
        )
        self.is_fitted = True
        print("[SUCCESS] CineMatch AI model pipeline training completed successfully.")
        return self

    def save(self, models_dir):
        """
        Serializes processed movie records, similarity matrix, SVD model,
        and collaborative data to disk for sub-second loading.
        """
        os.makedirs(models_dir, exist_ok=True)
        print(f"[INFO] Saving model artifacts to '{models_dir}'...")

        # 1. Save Movie Metadata
        metadata_path = os.path.join(models_dir, "movie_metadata.pkl")
        with open(metadata_path, "wb") as f:
            pickle.dump([m.to_dict() for m in self.movie_records], f)

        # 2. Save Content Similarity Matrix
        similarity_path = os.path.join(models_dir, "content_similarity.pkl")
        with open(similarity_path, "wb") as f:
            pickle.dump({
                "similarity_matrix": self.content_engine.similarity_matrix,
                "title_to_idx": self.content_engine.title_to_idx,
                "id_to_idx": self.content_engine.id_to_idx,
                "movie_ids": self.content_engine.movie_ids,
                "movie_titles": self.content_engine.movie_titles
            }, f)

        # 3. Save Truncated SVD & Collaborative Data
        svd_path = os.path.join(models_dir, "svd_model.pkl")
        with open(svd_path, "wb") as f:
            pickle.dump({
                "n_components": self.collaborative_engine.n_components,
                "user_factors": self.collaborative_engine.user_factors,
                "item_factors": self.collaborative_engine.item_factors,
                "singular_values": self.collaborative_engine.singular_values,
                "explained_variance_ratio_": self.collaborative_engine.explained_variance_ratio_
            }, f)

        cf_path = os.path.join(models_dir, "cf_data.pkl")
        with open(cf_path, "wb") as f:
            pickle.dump({
                "user_ids": self.collaborative_engine.user_ids,
                "movie_ids": self.collaborative_engine.movie_ids,
                "user_to_idx": self.collaborative_engine.user_to_idx,
                "movie_to_idx": self.collaborative_engine.movie_to_idx,
                "normalized_scores": self.collaborative_engine.normalized_scores,
                "global_movie_means": self.collaborative_engine.global_movie_means
            }, f)

        # 4. Save Complete Model Bundle for single-call loading
        bundle_path = os.path.join(models_dir, "cinematch_pipeline.pkl")
        with open(bundle_path, "wb") as f:
            pickle.dump(self, f)

        print("[SUCCESS] All model artifacts saved successfully.")

    @classmethod
    def load(cls, models_dir):
        """
        Loads the trained model pipeline from serialized artifacts.
        """
        bundle_path = os.path.join(models_dir, "cinematch_pipeline.pkl")
        if os.path.exists(bundle_path):
            with open(bundle_path, "rb") as f:
                model = pickle.load(f)
                return model

        # Fallback component-wise reconstitution if individual pickles exist
        metadata_path = os.path.join(models_dir, "movie_metadata.pkl")
        similarity_path = os.path.join(models_dir, "content_similarity.pkl")
        cf_path = os.path.join(models_dir, "cf_data.pkl")

        if not (os.path.exists(metadata_path) and os.path.exists(similarity_path)):
            raise FileNotFoundError(f"Model artifacts not found in {models_dir}. Please run train_model.py first.")

        from src.preprocess import MovieRecord
        with open(metadata_path, "rb") as f:
            dict_records = pickle.load(f)
            movie_records = [MovieRecord(**d) for d in dict_records]

        model = cls()
        model.movie_records = movie_records

        # Reconstruct Content Engine
        with open(similarity_path, "rb") as f:
            sim_data = pickle.load(f)
            model.content_engine = ContentEngine()
            model.content_engine.similarity_matrix = sim_data["similarity_matrix"]
            model.content_engine.title_to_idx = sim_data["title_to_idx"]
            model.content_engine.id_to_idx = sim_data["id_to_idx"]
            model.content_engine.movie_ids = sim_data["movie_ids"]
            model.content_engine.movie_titles = sim_data["movie_titles"]

        # Reconstruct Collaborative Engine
        if os.path.exists(cf_path):
            with open(cf_path, "rb") as f:
                cf_data = pickle.load(f)
                model.collaborative_engine = CollaborativeEngine()
                model.collaborative_engine.user_ids = cf_data["user_ids"]
                model.collaborative_engine.movie_ids = cf_data["movie_ids"]
                model.collaborative_engine.user_to_idx = cf_data["user_to_idx"]
                model.collaborative_engine.movie_to_idx = cf_data["movie_to_idx"]
                model.collaborative_engine.normalized_scores = cf_data["normalized_scores"]
                model.collaborative_engine.global_movie_means = cf_data["global_movie_means"]

        model.hybrid_engine = HybridEngine(
            content_engine=model.content_engine,
            collaborative_engine=model.collaborative_engine,
            movie_records=model.movie_records
        )
        model.is_fitted = True
        return model

    def get_all_titles(self):
        """Returns sorted list of all available movie titles for autocomplete."""
        return sorted([m.title for m in self.movie_records])

    def get_all_genres(self):
        """Returns sorted list of all unique genres across catalog."""
        genres = set()
        for m in self.movie_records:
            for g in m.genres:
                genres.add(g)
        return sorted(list(genres))

    def get_all_user_ids(self):
        """Returns list of all available user IDs from collaborative dataset."""
        if self.collaborative_engine and self.collaborative_engine.user_ids:
            return self.collaborative_engine.user_ids
        return [1]

    def get_movie_details(self, title_or_id):
        """Returns dictionary metadata for specific movie."""
        if isinstance(title_or_id, int):
            for m in self.movie_records:
                if m.movie_id == title_or_id:
                    return m.to_dict()
        elif isinstance(title_or_id, str):
            clean = title_or_id.strip().lower()
            for m in self.movie_records:
                if m.title.lower() == clean:
                    return m.to_dict()
        return None

    def recommend(self, query_title, user_id=None, alpha=0.5,
                  top_n=10, genre_filter=None, min_rating=0.0):
        """
        High-level recommendation query.
        """
        if not self.is_fitted or not self.hybrid_engine:
            raise RuntimeError("Model is not fitted. Train or load the model first.")
        
        return self.hybrid_engine.recommend(
            query_title_or_id=query_title,
            user_id=user_id,
            alpha=alpha,
            top_n=top_n,
            genre_filter=genre_filter,
            min_rating=min_rating
        )

