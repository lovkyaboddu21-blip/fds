# CineMatch AI: Intelligent Movie Discovery and Personalized Recommendation System

[![Python](https://img.shields.io/badge/Python-3.10%20%7C%203.11%20%7C%203.12-blue.svg)](https://www.python.org/)
[![Streamlit](https://img.shields.io/badge/Streamlit-1.30+-red.svg)](https://streamlit.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An enterprise-grade, end-to-end Machine Learning Movie Recommendation System integrating **Content-Based Filtering** (TF-IDF Vectorization + Cosine Similarity on rich metadata) and **Collaborative Filtering** (Truncated SVD Matrix Factorization on user-item interaction matrices) into an adaptive **Hybrid Scoring Engine**, delivered via a modern, clean light-themed interactive **Streamlit** dashboard.

---

## 🌟 Key Features

1. **Dual Dataset Integration**:
   - **TMDB 5000 Movies & Credits (`tmdb_5000_movies.csv`, `tmdb_5000_credits.csv`)**: Deep entity extraction from genres, plot keywords, synopses, top 3 cast members, and directors.
   - **MovieLens (`ratings.csv`)**: User interaction patterns capturing implicit and explicit viewer taste.
2. **Machine Learning & Mathematical Architecture**:
   - **Content-Based Filtering**: Normalizes entity tokens (e.g., `"Christopher Nolan"` $\to$ `"christophernolan"`) to prevent lexical collisions, extracts unigrams/bigrams via TF-IDF, and computes pairwise Cosine Similarities in high-dimensional feature space.
   - **Collaborative Filtering**: Decomposes user-item interaction matrices using **Truncated SVD** ($R \approx U \cdot \Sigma \cdot V^T$) to uncover latent taste dimensions and predict unobserved user preferences with mean-centering bias compensation.
   - **Adaptive Hybrid Scoring Function**: Dynamically balances content signals with collaborative taste profiles:
     $$\text{Score}_{\text{hybrid}}(u, M, i) = \alpha \cdot \text{Score}_{\text{content}}(M, i) + (1 - \alpha) \cdot \text{Score}_{\text{collab}}(u, i)$$
3. **Interactive Light-Themed Web UI (`app.py`)**:
   - Palette: Clean `#FFFFFF` canvas, `#0F172A` slate typography, `#E2E8F0` subtle borders, and `#F8FAFC` elevation.
   - Search with instant autocomplete.
   - Dynamic user profile selector for personalized collaborative filtering.
   - Real-time Hybrid Weight ($\alpha$) balance slider.
   - Catalog filtering by multi-genre selection and minimum TMDB star rating.
   - Responsive modern card grid displaying Title, Release Year, Genres, Match Score (%), TMDB Rating, and Plot Synopsis.

---

## 📁 Project Folder Structure

```text
cinematch-ai/
│
├── data/                                # Dataset storage directory
│   ├── tmdb_5000_movies.csv             # TMDB movie metadata (budget, genres, overview, rating, etc.)
│   ├── tmdb_5000_credits.csv            # TMDB credits (top cast and crew)
│   ├── ratings.csv                      # MovieLens user ratings (userId, movieId, rating, timestamp)
│   └── sample_data.py                   # Automated benchmark dataset generator & fallback utility
│
├── models/                              # Serialized model artifacts for fast inference
│   ├── cinematch_pipeline.pkl           # Unified trained model bundle
│   ├── movie_metadata.pkl               # Cleaned & processed movie records
│   ├── content_similarity.pkl           # Precomputed Cosine Similarity matrix & index mapping
│   ├── svd_model.pkl                    # Truncated SVD latent components & variance
│   └── cf_data.pkl                      # Collaborative filtering user/item interaction data
│
├── src/                                 # Modular core source code
│   ├── __init__.py                      # Package initialization
│   ├── preprocess.py                    # JSON parsing, text cleaning, and tag synthesis
│   ├── content_engine.py                # TF-IDF & Cosine Similarity engine
│   ├── collaborative_engine.py          # Truncated SVD Matrix Factorization engine
│   └── hybrid_engine.py                 # Hybrid convex combination scoring & filtering
│
├── model.py                             # High-level CineMatchModel interface
├── train_model.py                       # Automated training & artifact serialization script
├── app.py                               # Interactive Streamlit web interface
├── requirements.txt                     # Project dependencies
└── README.md                            # Comprehensive documentation & setup guide
```

---

## 🚀 Step-by-Step Terminal Guide (Windows 11)

Follow these exact commands in **PowerShell** or **Command Prompt** to run the project locally.

### Step 1: Open Terminal in Project Directory
Navigate to your project root folder:
```powershell
cd "c:\Users\Narasimha\OneDrive\Desktop\fds project"
```

### Step 2: Create and Activate a Python Virtual Environment
Creating an isolated virtual environment guarantees clean dependency resolution:
```powershell
# Create a virtual environment named 'venv'
python -m venv venv

# Activate the virtual environment
.\venv\Scripts\Activate.ps1
```
*(If PowerShell displays an ExecutionPolicy restriction, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` and then run the activate command again).*

### Step 3: Upgrade pip and Install Dependencies
Install all required libraries specified in `requirements.txt`:
```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Step 4: Train the Hybrid Recommendation Pipeline
Execute the training script. The script verifies datasets in `data/`, automatically initializes sample data if Kaggle CSVs are not yet present, trains both Content and Collaborative engines, and saves artifacts into `models/`:
```powershell
python train_model.py
```
**Sample Output:**
```text
===========================================================================
 CineMatch AI: Recommendation Model Training Pipeline
===========================================================================
[INFO] Loading and preprocessing TMDB movies & credits...
[INFO] Processed 25 unique movie records.
[INFO] Fitting Content-Based Engine (TF-IDF & Cosine Similarity)...
[INFO] Loading MovieLens rating patterns...
[INFO] Ingested 338 valid user interaction records.
[INFO] Fitting Collaborative Engine (Truncated SVD Matrix Factorization)...
[INFO] Initializing Hybrid Recommendation Engine...
[SUCCESS] CineMatch AI model pipeline training completed successfully.

---------------------------------------------------------------------------
 MODEL DIAGNOSTICS & SUMMARY
---------------------------------------------------------------------------
 * Catalog Movies Count:        25
 * Active Users in Matrix:      30
 * SVD Latent Dimensions:       15
 * SVD Cumulative Variance:     94.44%
---------------------------------------------------------------------------
[INFO] Saving model artifacts to 'models'...
[SUCCESS] All model artifacts saved successfully.
```

### Step 5: Launch the Interactive Streamlit Web Interface
Run the Streamlit application:
```powershell
streamlit run app.py
```
Streamlit will automatically open your default browser at:
```text
http://localhost:8501
```

---

## 📊 Dataset Acquisition (Full Datasets)

CineMatch AI runs out of the box with the included benchmark dataset. To train on the full **5,000 movies** and **100,000+ ratings**:

1. **TMDB 5000 Movies & Credits Dataset**:
   - Download from Kaggle: [TMDB 5000 Movie Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)
   - Extract `tmdb_5000_movies.csv` and `tmdb_5000_credits.csv` into the `data/` folder.
2. **MovieLens Ratings Dataset**:
   - Download from GroupLens: [MovieLens Latest Small](https://grouplens.org/datasets/movielens/latest/)
   - Extract `ratings.csv` into the `data/` folder.
3. Re-run `python train_model.py` to train on the complete 5,000-movie catalog!

---

## 🧮 Mathematical Formulation

### 1. Content-Based Filtering
Each movie $i$ is represented as a synthesized bag-of-words tag string:
$$\text{Tags}_i = \text{Overview}_i \cup \text{Genres}_i \cup \text{Keywords}_i \cup \text{Cast}_{i, 1..3} \cup \text{Director}_i$$

The feature matrix is constructed via **TF-IDF**:
$$\text{TF-IDF}(t, d) = \text{TF}(t, d) \times \left( \ln\frac{1 + N}{1 + \text{DF}(t)} + 1 \right)$$

Cosine Similarity between query movie $M$ and candidate movie $i$:
$$\text{Score}_{\text{content}}(M, i) = \cos(\mathbf{v}_M, \mathbf{v}_i) = \frac{\mathbf{v}_M \cdot \mathbf{v}_i}{\|\mathbf{v}_M\|_2 \|\mathbf{v}_i\|_2} \in [0, 1]$$

### 2. Collaborative Filtering (Truncated SVD)
Given user-item interaction matrix $R \in \mathbb{R}^{m \times n}$ with mean-centered user ratings:
$$R_{\text{centered}} \approx U_k \Sigma_k V_k^T$$
Where:
- $U_k \in \mathbb{R}^{m \times k}$: Latent user taste vectors
- $\Sigma_k \in \mathbb{R}^{k \times k}$: Singular value weights
- $V_k^T \in \mathbb{R}^{k \times n}$: Latent movie feature vectors

Predicted unobserved rating:
$$\hat{R}_{u, i} = \bar{r}_u + (U_k \Sigma_k V_k^T)_{u, i}$$
Normalized to $[0, 1]$ scale via min-max scaling per user.

### 3. Hybrid Scoring Function
For target user $u$ querying anchor movie $M$:
$$\text{Score}_{\text{hybrid}}(u, M, i) = \alpha \cdot \text{Score}_{\text{content}}(M, i) + (1 - \alpha) \cdot \text{Score}_{\text{collab}}(u, i)$$
Candidate movies are filtered by genre and minimum rating threshold, then ranked in descending order.

---

## 🛡️ License
Distributed under the MIT License. Built with ❤️ by Senior Machine Learning Engineers.

