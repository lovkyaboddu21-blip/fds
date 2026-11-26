"""
CineMatch AI - Collaborative Filtering Engine
Implements Matrix Factorization via Truncated SVD on the User-Item rating matrix.
Provides personalized user taste predictions, latent factor extraction,
and robust cold-start fallback handling.
"""

import numpy as np

class CollaborativeEngine:
    """
    Collaborative Filtering Engine utilizing Truncated SVD Matrix Factorization.
    Decomposes the sparse User-Item interaction matrix into latent user taste
    and movie attribute spaces.
    """
    def __init__(self, n_components=15, random_state=42):
        self.n_components = n_components
        self.random_state = random_state
        self.user_ids = []
        self.movie_ids = []
        self.user_to_idx = {}
        self.movie_to_idx = {}
        
        # Latent representations & reconstructed ratings
        self.user_factors = None    # Shape: (num_users, k)
        self.item_factors = None    # Shape: (num_movies, k)
        self.singular_values = None # Shape: (k,)
        self.predicted_ratings = None # Shape: (num_users, num_movies)
        self.normalized_scores = None # Shape: (num_users, num_movies)
        self.global_movie_means = None
        self.user_means = None
        self.explained_variance_ratio_ = None

    def fit(self, ratings_data, movie_ids, movie_averages=None):
        """
        Builds user-item matrix and applies Truncated SVD Matrix Factorization.
        
        ratings_data: list of dicts with 'userId', 'movieId', 'rating'
        movie_ids: list of all movie IDs in the catalog
        movie_averages: dict of movie_id -> average rating (for cold start)
        """
        self.movie_ids = list(movie_ids)
        self.movie_to_idx = {m_id: idx for idx, m_id in enumerate(self.movie_ids)}
        num_movies = len(self.movie_ids)

        # Unique users
        unique_users = sorted(list(set(r["userId"] for r in ratings_data)))
        self.user_ids = unique_users
        self.user_to_idx = {u_id: idx for idx, u_id in enumerate(self.user_ids)}
        num_users = len(self.user_ids)

        if num_users == 0 or num_movies == 0:
            return self

        # 1. Build User-Item Rating Matrix R
        R = np.zeros((num_users, num_movies), dtype=np.float32)
        mask = np.zeros((num_users, num_movies), dtype=bool)

        for r in ratings_data:
            u_idx = self.user_to_idx.get(r["userId"])
            m_idx = self.movie_to_idx.get(r["movieId"])
            if u_idx is not None and m_idx is not None:
                R[u_idx, m_idx] = float(r["rating"])
                mask[u_idx, m_idx] = True

        # Compute user means for mean-centering (bias compensation)
        user_sums = R.sum(axis=1)
        user_counts = mask.sum(axis=1)
        self.user_means = np.zeros(num_users, dtype=np.float32)
        for i in range(num_users):
            self.user_means[i] = user_sums[i] / max(user_counts[i], 1)

        # Mean-center the rated items, fill unrated with 0
        R_centered = np.zeros_like(R)
        for i in range(num_users):
            R_centered[i, mask[i]] = R[i, mask[i]] - self.user_means[i]

        # 2. Determine number of latent components k
        k = min(self.n_components, num_users - 1, num_movies - 1)
        k = max(2, k)

        # 3. Apply Truncated SVD
        try:
            from sklearn.decomposition import TruncatedSVD
            svd = TruncatedSVD(n_components=k, random_state=self.random_state)
            self.user_factors = svd.fit_transform(R_centered)
            self.item_factors = svd.components_.T
            self.singular_values = svd.singular_values_
            self.explained_variance_ratio_ = svd.explained_variance_ratio_
            # Reconstruct centered predictions
            recon_centered = np.dot(self.user_factors, svd.components_)
        except Exception:
            # High-performance NumPy SVD fallback
            U, S, Vh = np.linalg.svd(R_centered, full_matrices=False)
            U_k = U[:, :k]
            S_k = S[:k]
            Vh_k = Vh[:k, :]
            
            self.user_factors = U_k * S_k
            self.item_factors = Vh_k.T
            self.singular_values = S_k
            
            total_var = np.sum(S ** 2) if np.sum(S ** 2) > 0 else 1.0
            self.explained_variance_ratio_ = (S_k ** 2) / total_var
            recon_centered = np.dot(U_k, np.diag(S_k)).dot(Vh_k)

        # Add back user mean to obtain predicted absolute ratings
        self.predicted_ratings = np.zeros((num_users, num_movies), dtype=np.float32)
        for i in range(num_users):
            self.predicted_ratings[i] = recon_centered[i] + self.user_means[i]

        # 4. Normalize predicted ratings per user to [0.0, 1.0] scale
        self.normalized_scores = np.zeros_like(self.predicted_ratings)
        for i in range(num_users):
            row = self.predicted_ratings[i]
            r_min = np.min(row)
            r_max = np.max(row)
            diff = r_max - r_min
            if diff > 1e-6:
                self.normalized_scores[i] = (row - r_min) / diff
            else:
                self.normalized_scores[i] = np.full(num_movies, 0.5, dtype=np.float32)

        # 5. Global movie ratings fallback for cold-start
        self.global_movie_means = np.zeros(num_movies, dtype=np.float32)
        for idx, m_id in enumerate(self.movie_ids):
            if movie_averages and m_id in movie_averages:
                self.global_movie_means[idx] = min(max(movie_averages[m_id] / 10.0, 0.0), 1.0)
            else:
                # Column average from user ratings
                col_mask = mask[:, idx]
                if np.sum(col_mask) > 0:
                    self.global_movie_means[idx] = (R[col_mask, idx].mean()) / 5.0
                else:
                    self.global_movie_means[idx] = 0.5

        return self

    def get_user_scores(self, user_id):
        """
        Retrieves personalized collaborative preference scores in [0, 1]
        for all catalog movies. If user is unknown (cold-start), returns global movie rating averages.
        """
        if self.normalized_scores is None:
            return np.full(len(self.movie_ids), 0.5, dtype=np.float32)

        u_idx = self.user_to_idx.get(user_id)
        if u_idx is not None:
            return self.normalized_scores[u_idx].copy()
        
        # Cold start fallback
        if self.global_movie_means is not None:
            return self.global_movie_means.copy()
        return np.full(len(self.movie_ids), 0.5, dtype=np.float32)

