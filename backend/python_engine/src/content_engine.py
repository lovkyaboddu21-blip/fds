"""
CineMatch AI - Content-Based Recommendation Engine
Builds TF-IDF feature representations over movie metadata tags and computes
pairwise cosine similarities. Includes full fallback support for pure-numpy vectorization.
"""

import math
import numpy as np

class ContentEngine:
    """
    Content-Based Recommendation Engine utilizing TF-IDF Vectorization
    and Cosine Similarity across combined movie metadata tags.
    """
    def __init__(self, max_features=5000, stop_words="english"):
        self.max_features = max_features
        self.stop_words = stop_words
        self.movie_ids = []
        self.movie_titles = []
        self.title_to_idx = {}
        self.id_to_idx = {}
        self.similarity_matrix = None
        self.vocab = {}
        self.idf = None

    def _tokenize(self, text):
        """Standard English stopword-filtered tokenizer."""
        common_stops = {
            "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
            "any", "are", "aren't", "as", "at", "be", "because", "been", "before", "being",
            "below", "between", "both", "but", "by", "can't", "cannot", "could", "couldn't",
            "did", "didn't", "do", "does", "doesn't", "doing", "don't", "down", "during",
            "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't",
            "have", "haven't", "having", "he", "he'd", "he'll", "he's", "her", "here",
            "here's", "hers", "herself", "him", "himself", "his", "how", "how's", "i",
            "i'd", "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't", "it", "it's",
            "its", "itself", "let's", "me", "more", "most", "mustn't", "my", "myself",
            "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought",
            "our", "ours", "ourselves", "out", "over", "own", "same", "shan't", "she",
            "she'd", "she'll", "she's", "should", "shouldn't", "so", "some", "such",
            "than", "that", "that's", "the", "their", "theirs", "them", "themselves",
            "then", "there", "there's", "these", "they", "they'd", "they'll", "they're",
            "they've", "this", "those", "through", "to", "too", "under", "until", "up",
            "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were",
            "weren't", "what", "what's", "when", "when's", "where", "where's", "which",
            "while", "who", "who's", "whom", "why", "why's", "with", "won't", "would",
            "wouldn't", "you", "you'd", "you'll", "you're", "you've", "your", "yours",
            "yourself", "yourselves"
        }
        import re
        tokens = re.findall(r"\b[a-zA-Z0-9]{2,}\b", text.lower())
        return [t for t in tokens if t not in common_stops]

    def _fit_numpy_tfidf(self, corpus):
        """Robust numpy-accelerated TF-IDF vectorizer."""
        num_docs = len(corpus)
        doc_tokens = [self._tokenize(doc) for doc in corpus]
        
        # Document frequencies
        df_counts = {}
        for tokens in doc_tokens:
            unique_terms = set(tokens)
            for term in unique_terms:
                df_counts[term] = df_counts.get(term, 0) + 1

        # Select top max_features by document frequency
        sorted_terms = sorted(df_counts.items(), key=lambda x: x[1], reverse=True)[:self.max_features]
        self.vocab = {term: idx for idx, (term, _) in enumerate(sorted_terms)}
        vocab_size = len(self.vocab)

        # Smooth IDF: ln((1 + N) / (1 + df)) + 1
        self.idf = np.zeros(vocab_size, dtype=np.float32)
        for term, idx in self.vocab.items():
            df = df_counts[term]
            self.idf[idx] = math.log((1.0 + num_docs) / (1.0 + df)) + 1.0

        # Construct L2-normalized TF-IDF matrix
        tfidf_matrix = np.zeros((num_docs, vocab_size), dtype=np.float32)
        for i, tokens in enumerate(doc_tokens):
            term_counts = {}
            for t in tokens:
                if t in self.vocab:
                    term_counts[t] = term_counts.get(t, 0) + 1
            for t, cnt in term_counts.items():
                col = self.vocab[t]
                tfidf_matrix[i, col] = cnt * self.idf[col]
            
            # Normalize row
            row_norm = np.linalg.norm(tfidf_matrix[i])
            if row_norm > 0:
                tfidf_matrix[i] /= row_norm

        return tfidf_matrix

    def fit(self, movie_records):
        """
        Fits TF-IDF model on movie tags and computes pairwise cosine similarity matrix.
        """
        self.movie_ids = [m.movie_id for m in movie_records]
        self.movie_titles = [m.title for m in movie_records]
        self.title_to_idx = {m.title.lower(): i for i, m in enumerate(movie_records)}
        self.id_to_idx = {m.movie_id: i for i, m in enumerate(movie_records)}

        corpus = [m.tags for m in movie_records]

        # Attempt sklearn TfidfVectorizer first; if blocked by environment, use built-in TF-IDF
        try:
            from sklearn.feature_extraction.text import TfidfVectorizer
            from sklearn.metrics.pairwise import cosine_similarity
            vectorizer = TfidfVectorizer(max_features=self.max_features, stop_words="english")
            tfidf_mat = vectorizer.fit_transform(corpus)
            self.similarity_matrix = cosine_similarity(tfidf_mat, tfidf_mat).astype(np.float32)
        except Exception:
            tfidf_mat = self._fit_numpy_tfidf(corpus)
            # Cosine similarity for L2-normalized rows is simply the dot product
            self.similarity_matrix = np.dot(tfidf_mat, tfidf_mat.T).astype(np.float32)

        # Clip values to [0.0, 1.0]
        np.clip(self.similarity_matrix, 0.0, 1.0, out=self.similarity_matrix)
        return self

    def get_movie_index(self, title_or_id):
        """Returns integer index of movie in the similarity matrix."""
        if isinstance(title_or_id, int):
            return self.id_to_idx.get(title_or_id)
        if isinstance(title_or_id, str):
            clean_title = title_or_id.strip().lower()
            if clean_title in self.title_to_idx:
                return self.title_to_idx[clean_title]
            # Partial match search
            for t, idx in self.title_to_idx.items():
                if clean_title in t or t in clean_title:
                    return idx
        return None

    def get_content_scores(self, title_or_id):
        """
        Returns a 1D numpy array of content similarity scores in [0, 1]
        for all movies against the queried movie.
        """
        idx = self.get_movie_index(title_or_id)
        if idx is None or self.similarity_matrix is None:
            return np.zeros(len(self.movie_ids), dtype=np.float32)
        return self.similarity_matrix[idx].copy()

