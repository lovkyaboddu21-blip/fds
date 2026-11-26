# CineMind 🎬
### Intelligent Movie Discovery & Neural Recommendation Platform

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%20API-green.svg)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-ML%20Engine-yellow.svg)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

An enterprise-grade, full-stack cinematic intelligence platform combining **WebGL 3D physics animations**, **AI mood matching**, and a **hybrid neural recommendation engine** (Content-Based Filtering + Truncated SVD Collaborative Filtering) across 1,304+ curated masterpieces in **Telugu, Hindi, Tamil, Malayalam, and English**.

---

## 🌟 Key Highlights & Features

1. **Monochrome Zero-Gravity Ballpit Intro**:
   - Interactive 3D WebGL2 physics canvas featuring satin spheres floating in zero-gravity space.
   - Minimalist centered brand wordmark with instant tap-to-enter or smooth auto-launch transition.

2. **AI CineVibe • Intuitive Mood Matching Engine**:
   - Dynamic emotional wavelength selector:
     - 🚀 **Adrenaline Rush** (High-stakes blockbusters & relentless set-pieces)
     - 🧠 **Mind-Bending Puzzle** (Temporal paradoxes & brain-teasing reality shifts)
     - 🎭 **Deep Emotion & Heart** (Soul-stirring human connections & romances)
     - 😂 **Pure Laughs & Joy** (Stress-busting comedies & feel-good cinema)
     - 🕯️ **Dark, Gritty & Noir** (Underworld crime sagas & morally grey anti-heroes)
     - 👑 **Mythological Epics** (Ancient folklore, kingdom lore & colossal scale)
   - Real-time language and pacing micro-filters with dynamic match percentage scoring.

3. **Hybrid Neural Recommendation Studio**:
   - Integrates **Content-Based Filtering** (TF-IDF metadata cosine similarity) and **Collaborative Filtering** (Truncated SVD matrix factorization on user-item taste matrices).
   - Dynamic hybrid balance weight slider ($\alpha$) allowing fine-grained control between content attributes and audience taste.

4. **Integrated HD Movie Trailers**:
   - Dual playback options: play official trailers **directly inline** on the movie page or expand to a full cinematic modal.
   - Guaranteed one-click YouTube fallback for studio videos with strict external embedding permissions.

5. **True Cinema Dark Mode**:
   - Full-page seamless theme switching with custom styling across headers, cards, modals, and navigation.

---

## 📁 Clean 3-Tier Architecture

```text
fds/
├── frontend/                     # Modern React 18 + TypeScript Web Application
│   ├── src/
│   │   ├── catalog_store/       # Master film archive & cross-category datasets
│   │   ├── components/          # Reusable UI components (Ballpit, CineVibe, Modals, Trailers)
│   │   ├── engine/              # Client-side hybrid recommendation algorithms
│   │   ├── types/               # TypeScript interfaces & domain models
│   │   └── utils/               # Audio synthesizers & helper utilities
│   ├── package.json
│   └── vite.config.js
│
├── backend/                      # Express.js REST API & Python ML Engine
│   ├── database/                # Serialized JSON databases & similarity matrices
│   ├── python_engine/           # SVD collaborative filtering & TF-IDF training pipelines
│   ├── public/                  # 3D interactive theater views & assets
│   ├── server.js                # Express server entry point
│   └── package.json
│
└── data/                         # Data Science Lab, Datasets & Analysis
    ├── analysis/                # Jupyter Notebooks & exploratory data analysis (EDA)
    ├── charts/                  # Decade revenue trends, ROI scatters & correlation heatmaps
    ├── movies_master.csv        # Master curated film database
    └── ratings_master.csv       # User ratings interaction matrix
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **pnpm**
- **Python** (3.10+ for ML engine training, optional)

### 1. Run Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

### 2. Run Backend API Server (Express)
```bash
cd backend
npm install
npm start
```
The backend API starts on **`http://localhost:3000/`**.

---

## 📊 Dataset & Analytics
- **Curated Catalog**: 1,304+ feature films with comprehensive metadata (directors, cast, runtime, genres, moods, backdrops, and trailer IDs).
- **Languages**: Telugu, Hindi, Tamil, Malayalam, English.
- **Rating Matrices**: 17,000+ benchmark user ratings powering collaborative filtering.

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
