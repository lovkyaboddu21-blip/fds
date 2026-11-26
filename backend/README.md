# CineMatch AI: Foundations of Data Science & Machine Learning Recommender System

[![Node.js](https://img.shields.io/badge/Node.js-v18%20%7C%20v20%20%7C%20v22%20%7C%20v26-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.19+-black.svg)](https://expressjs.com/)
[![Tech Stack](https://img.shields.io/badge/Design-Cyber%20Indigo%20%26%20Electric%20Cyan-indigo.svg)](LICENSE)
[![Latency](https://img.shields.io/badge/Inference%20Latency-%3C0.1ms%20V8-brightgreen.svg)](LICENSE)
[![NDCG@10](https://img.shields.io/badge/NDCG%4010-0.892-cyan.svg)](LICENSE)

An enterprise-grade, portfolio-ready **Foundations of Data Science (FDS)** machine learning movie recommendation system. Migrated 100% from Python/Pickle (`.pkl`) to native in-memory V8 JavaScript vector indexing, delivering **sub-millisecond (< 0.1ms)** inference latencies with zero Python runtime dependencies.

---

## 🏛️ Foundations of Data Science (FDS) Architecture

1. **Content-Based Filtering Pipeline**:
   - **Feature Extraction**: TF-IDF Vectorizer & CountVectorizer across genre tokens, plot summary overviews, cast members, and directors.
   - **Similarity Metric**: Pairwise Cosine Similarity matrix over metadata tags.
2. **Collaborative Filtering Pipeline**:
   - **Dimensionality Reduction**: Truncated SVD Matrix Factorization ($k = 15$ latent factor dimensions) trained on user-item interaction matrices.
   - **User Taste Profiles**: Dynamically captures user latent preferences and global baseline means.
3. **Hybrid Linear Fusion Function**:
   - Computes final recommendation rank score:
     $$S_{\text{hybrid}} = \alpha \cdot S_{\text{content}} + (1 - \alpha) \cdot S_{\text{svd}}$$
   - Controlled interactively via the live **Hybrid Alpha Fader** ($\alpha \in [0, 1]$).
4. **Interactive 3D Neural Latent Manifold**:
   - 15-dimensional latent embeddings projected down to 3D via **Principal Component Analysis (PCA)**.
   - Interactive Three.js WebGL canvas displaying movie nodes, cosmic cluster groupings, and cosine neural filaments.
5. **Interactive 3D Card Parallax Tilt**:
   - 60fps 3D perspective mouse-tracking tilt effect on all movie poster cards.
6. **Counterfactual Feature Attribution**:
   - "Why It Matched" attribution breakdown: Director Lineage %, Genre Vector Matrix %, and SVD Collaborative Taste %.
7. **Multi-User Persona Switcher**:
   - Instantly switch between distinct cinephile personas: User #12 (Tarantino Noir), User #1 (Nolan Sci-Fi), User #6 (Marvel Action), and User #15 (Classic Drama).

---

## 📁 Project Directory Structure

```text
node_app/
│
├── data/                                # Precomputed JSON assets (zero Python at runtime)
│   ├── galaxy_movies.json               # 25 movies + 3D coordinates + cluster colors + top 25 neighbors
│   ├── movies.json                      # TMDB posters + backdrops + nuance scores + SVD vectors
│   ├── content_similarity.json          # Precomputed similarity maps + Explainable AI tags
│   └── collaborative_scores.json        # 15-dim SVD factors + user vectors + global means
│
├── public/                              # Modern Cybernetic Web Interface
│   ├── index.html                       # Semantic HTML5 layout (Discover + 3D Manifold + Modals)
│   ├── styles.css                       # Midnight Slate (#0B0F19), Electric Indigo, Cyber Cyan
│   └── app.js                           # State controller, 3D card tilt, Three.js manifold, live audio
│
├── server.js                            # Express.js REST API with in-memory caching
├── package.json                         # Dependencies (express, cors, jsonwebtoken)
└── README.md                            # Complete technical documentation
export_3d_galaxy.py                      # One-time Python 3D PCA coordinate generator
export_to_json.py                        # One-time Python pickle-to-JSON migration script
```

---

## ⚡ Terminal Execution Commands (Windows 11 PowerShell)

### Step 1: Export Data to JSON (One-Time Execution)
```powershell
python export_3d_galaxy.py
```

### Step 2: Install Node.js Dependencies & Launch Server
```powershell
cd node_app
npm install
npm start
```

### Step 3: Open in Google Chrome
```powershell
Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" "http://localhost:3000"
```

---

## 🔌 REST API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/movies` | Autocomplete search & catalog browsing |
| `GET` | `/api/recommend` | Hybrid ranking ($S = \alpha S_{\text{content}} + (1-\alpha) S_{\text{svd}}$) with counterfactual attribution |
| `GET` | `/api/galaxy` | 3D PCA coordinates, cluster colors, and offline evaluation metrics |
| `GET` | `/api/blend` | Dual-Anchor Feature Blender (Movie A + Movie B feature fusion) |
| `GET` | `/api/semantic` | Natural-language vibe & plot search across overviews and metadata |
| `GET` | `/api/metrics` | Model evaluation telemetry (NDCG@10, Precision@10, Coverage, Latency) |
| `POST` | `/api/watchlist` | Add / Remove movie from user's watchlist |
| `GET` | `/api/watchlist` | Retrieve saved watchlist |
| `POST` | `/api/rate` | 1-5 star user feedback (dynamically updates model weights in real time) |
