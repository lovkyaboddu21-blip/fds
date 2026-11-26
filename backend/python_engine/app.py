"""
CineMatch AI: Intelligent Movie Discovery & Personalized Recommendation System
Theme: Mocha Brown (#16100E), Platinum Silver (#F1F5F9), Pale Lavender (#D8B4FE)
Features:
- Futuristic Circular Glowing 3D Glassmorphic Login Portal (inspired by reference UI)
- 3D Canvas / Animated Particle Wave mesh
- Interactive Hybrid Recommender Dashboard with Real-Time Filtering & Card Grid
"""

import os
import sys
import streamlit as st

# Ensure root path is accessible
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from model import CineMatchModel
from train_model import train

# -----------------------------------------------------------------------------
# 1. Page Configuration & Custom Luxury Theme (Mocha Brown + Platinum + Lavender)
# -----------------------------------------------------------------------------
st.set_page_config(
    page_title="CineMatch AI | Luxury Movie Discovery",
    page_icon="🎬",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for Mocha Brown, Platinum Silver, Pale Lavender & Circular Portal
LUXURY_THEME_CSS = """
<style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

    :root {
        --mocha-bg: #140E0C;
        --mocha-surface: #1E1613;
        --mocha-card: #281D1A;
        --mocha-card-hover: #332521;
        --mocha-border: #44312B;
        --mocha-border-light: #5A423A;
        
        --platinum-white: #F8FAFC;
        --platinum-silver: #E2E8F0;
        --platinum-muted: #94A3B8;
        
        --pale-lavender: #D8B4FE;
        --lavender-light: #F3E8FF;
        --lavender-glow: rgba(216, 180, 254, 0.4);
        --neon-rose: #F43F5E;
        
        --login-gradient: linear-gradient(135deg, #E11D48 0%, #C026D3 50%, #7C3AED 100%);
        --login-glow: 0 0 35px rgba(225, 29, 72, 0.35), 0 0 50px rgba(124, 58, 237, 0.25);
    }

    /* Global Body & Typography */
    .stApp {
        background-color: var(--mocha-bg) !important;
        color: var(--platinum-white) !important;
        font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
    }

    /* Streamlit Widget Text & Form Overrides */
    .stApp p, .stApp span, .stApp label, .stApp div {
        color: var(--platinum-silver);
    }
    .stApp h1, .stApp h2, .stApp h3, .stApp h4 {
        color: var(--platinum-white) !important;
    }

    /* Circular Login Orb Portal Container */
    .login-orb-wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 40px 0 20px 0;
        perspective: 1200px;
    }

    .login-orb {
        width: 440px;
        min-height: 440px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 30%, #2A1C19 0%, #170E0C 75%, #0F0908 100%);
        padding: 45px;
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        box-shadow: 
            0 0 0 2px rgba(225, 29, 72, 0.5),
            0 0 0 6px rgba(192, 38, 211, 0.3),
            0 0 0 10px rgba(124, 58, 237, 0.2),
            0 0 60px rgba(225, 29, 72, 0.3),
            0 0 90px rgba(124, 58, 237, 0.25),
            inset 0 0 40px rgba(216, 180, 254, 0.1);
        border: 1px solid rgba(248, 250, 252, 0.15);
        animation: orbPulse 6s ease-in-out infinite alternate;
    }

    @keyframes orbPulse {
        0% {
            box-shadow: 
                0 0 0 2px rgba(225, 29, 72, 0.5),
                0 0 0 5px rgba(192, 38, 211, 0.3),
                0 0 50px rgba(225, 29, 72, 0.35),
                0 0 80px rgba(124, 58, 237, 0.25);
            transform: translateY(0px) rotate(0deg);
        }
        100% {
            box-shadow: 
                0 0 0 3px rgba(225, 29, 72, 0.8),
                0 0 0 8px rgba(192, 38, 211, 0.5),
                0 0 80px rgba(225, 29, 72, 0.5),
                0 0 120px rgba(124, 58, 237, 0.4);
            transform: translateY(-6px) rotate(0.5deg);
        }
    }

    /* Orb Internal Aesthetics */
    .login-orb-title {
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--platinum-white);
        margin: 0;
    }
    .login-orb-subtitle {
        font-size: 0.85rem;
        color: var(--platinum-muted);
        margin-top: 4px;
        margin-bottom: 20px;
    }

    /* Glowing Glassmorphic Inputs */
    .stTextInput > div > div > input {
        background-color: rgba(36, 26, 23, 0.75) !important;
        border: 1px solid var(--mocha-border-light) !important;
        border-radius: 9999px !important;
        color: var(--platinum-white) !important;
        padding: 10px 18px !important;
        font-size: 0.88rem !important;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3) !important;
        transition: all 0.2s ease-in-out !important;
    }
    .stTextInput > div > div > input:focus {
        border-color: var(--pale-lavender) !important;
        box-shadow: 0 0 12px var(--lavender-glow) !important;
    }

    /* Buttons with Reference Gradient Pill */
    .stButton > button {
        background: var(--login-gradient) !important;
        color: #FFFFFF !important;
        font-weight: 700 !important;
        border: none !important;
        border-radius: 9999px !important;
        padding: 10px 24px !important;
        font-size: 0.95rem !important;
        letter-spacing: 0.02em !important;
        box-shadow: 0 4px 15px rgba(225, 29, 72, 0.4), 0 2px 8px rgba(124, 58, 237, 0.3) !important;
        transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    }
    .stButton > button:hover {
        transform: translateY(-2px) scale(1.02) !important;
        box-shadow: 0 8px 25px rgba(225, 29, 72, 0.6), 0 4px 15px rgba(124, 58, 237, 0.5) !important;
    }

    /* Secondary Buttons / Fast Login */
    .quick-profile-btn {
        background: rgba(45, 32, 28, 0.8);
        border: 1px solid var(--mocha-border);
        border-radius: 9999px;
        padding: 8px 16px;
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--platinum-silver);
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin: 4px;
        cursor: pointer;
        transition: all 0.2s;
    }
    .quick-profile-btn:hover {
        background: var(--mocha-card-hover);
        border-color: var(--pale-lavender);
        color: var(--pale-lavender);
    }

    /* ------------------------------------------------------------- */
    /* DASHBOARD STYLING                                             */
    /* ------------------------------------------------------------- */
    
    /* Top Header Bar */
    .dashboard-header {
        background: linear-gradient(180deg, rgba(30, 22, 19, 0.9) 0%, rgba(20, 14, 12, 0.95) 100%);
        border: 1px solid var(--mocha-border);
        border-radius: 16px;
        padding: 24px 30px;
        margin-bottom: 24px;
        backdrop-filter: blur(12px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    }
    .brand-pill {
        display: inline-block;
        background: rgba(216, 180, 254, 0.1);
        color: var(--pale-lavender);
        border: 1px solid rgba(216, 180, 254, 0.3);
        padding: 4px 14px;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        margin-bottom: 10px;
    }

    /* Selected Anchor Movie Banner */
    .anchor-movie-banner {
        background: radial-gradient(circle at top left, #2D201C 0%, #1C1311 100%);
        border: 1px solid var(--mocha-border-light);
        border-radius: 16px;
        padding: 24px;
        margin-bottom: 28px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        position: relative;
        overflow: hidden;
    }
    .anchor-movie-banner::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: var(--login-gradient);
    }

    /* Movie Recommendation Cards */
    .movie-card {
        background: linear-gradient(145deg, #251B18 0%, #1C1311 100%);
        border: 1px solid var(--mocha-border);
        border-radius: 16px;
        padding: 20px;
        margin-bottom: 20px;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        position: relative;
    }
    .movie-card:hover {
        transform: translateY(-4px);
        border-color: var(--pale-lavender);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5), 0 0 20px rgba(216, 180, 254, 0.15);
    }

    /* Badges & Pills */
    .match-pill {
        background: linear-gradient(135deg, rgba(244, 63, 94, 0.2) 0%, rgba(192, 38, 211, 0.2) 100%);
        color: #FDA4AF;
        border: 1px solid rgba(244, 63, 94, 0.4);
        padding: 3px 10px;
        border-radius: 9999px;
        font-size: 0.78rem;
        font-weight: 800;
        display: inline-block;
    }
    .rating-pill {
        background: rgba(245, 158, 11, 0.15);
        color: #FCD34D;
        border: 1px solid rgba(245, 158, 11, 0.35);
        padding: 3px 10px;
        border-radius: 9999px;
        font-size: 0.78rem;
        font-weight: 700;
        display: inline-block;
    }
    .genre-tag {
        background: rgba(216, 180, 254, 0.08);
        color: var(--pale-lavender);
        border: 1px solid rgba(216, 180, 254, 0.2);
        padding: 2px 8px;
        border-radius: 6px;
        font-size: 0.72rem;
        font-weight: 600;
        display: inline-block;
    }

    /* Sidebar Customization */
    [data-testid="stSidebar"] {
        background-color: #17100E !important;
        border-right: 1px solid var(--mocha-border) !important;
    }
    [data-testid="stSidebar"] hr {
        border-color: var(--mocha-border) !important;
    }
</style>
"""
st.markdown(LUXURY_THEME_CSS, unsafe_allow_html=True)


# -----------------------------------------------------------------------------
# 2. Model Pipeline Loading
# -----------------------------------------------------------------------------
@st.cache_resource(show_spinner=False)
def get_model():
    """Loads CineMatchModel from models directory or trains on missing."""
    models_dir = os.path.join(PROJECT_ROOT, "models")
    pipeline_file = os.path.join(models_dir, "cinematch_pipeline.pkl")
    if not os.path.exists(pipeline_file):
        with st.spinner("Initializing models and calculating matrices..."):
            train()
    return CineMatchModel.load(models_dir)


# -----------------------------------------------------------------------------
# 3. Session State & Authentication Setup
# -----------------------------------------------------------------------------
if "authenticated" not in st.session_state:
    st.session_state.authenticated = False
if "user_id" not in st.session_state:
    st.session_state.user_id = 1
if "user_name" not in st.session_state:
    st.session_state.user_name = "Cinephile #1"


# -----------------------------------------------------------------------------
# 4. View 1: Futuristic Circular 3D Glowing Login Portal
# -----------------------------------------------------------------------------
def render_login_view(model):
    st.markdown("""
        <div style="text-align: center; padding-top: 10px;">
            <span class="brand-pill">CineMatch AI 3.0 • Neural Recommendation Engine</span>
        </div>
    """, unsafe_allow_html=True)

    col1, col_center, col2 = st.columns([1, 1.8, 1])

    with col_center:
        # Replicating the Circular Neon Glowing Portal from reference image
        st.markdown("""
            <div class="login-orb-wrapper">
                <div class="login-orb">
                    <h2 class="login-orb-title">Login</h2>
                    <p class="login-orb-subtitle">Please sign in to discover personalized cinema</p>
                    <div style="width: 100%; text-align: left; margin-bottom: 4px;">
                        <span style="font-size: 0.75rem; color: #94A3B8; font-weight: 600;">👤 Username</span>
                    </div>
                </div>
            </div>
        """, unsafe_allow_html=True)

        username = st.text_input("Username", value="Cinephile_User", label_visibility="collapsed", key="login_username")
        
        st.markdown("""<div style="margin-top: 8px; font-size: 0.75rem; color: #94A3B8; font-weight: 600;">🔒 Password</div>""", unsafe_allow_html=True)
        password = st.text_input("Password", value="••••••••", type="password", label_visibility="collapsed", key="login_password")

        col_rem, col_forgot = st.columns([1, 1])
        with col_rem:
            remember = st.checkbox("Remember me", value=True)
        with col_forgot:
            st.markdown("""<div style="text-align: right; padding-top: 4px;"><a href="#" style="color: #D8B4FE; font-size: 0.8rem; text-decoration: none;">Forgot password?</a></div>""", unsafe_allow_html=True)

        st.markdown("<div style='height: 8px;'></div>", unsafe_allow_html=True)
        if st.button("Login →", use_container_width=True, key="login_btn"):
            st.session_state.authenticated = True
            st.session_state.user_name = username or "Cinephile User"
            st.rerun()

        # Social & Quick Profile Logins
        st.markdown("""
            <div style="text-align: center; margin: 24px 0 16px 0; color: #64748B; font-size: 0.8rem;">
                ──────── &nbsp; or explore demo profiles &nbsp; ────────
            </div>
        """, unsafe_allow_html=True)

        col_q1, col_q2, col_q3 = st.columns(3)
        with col_q1:
            if st.button("🚀 User #1\n(Nolan Fan)", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user_id = 1
                st.session_state.user_name = "User #1 (Sci-Fi & Nolan Fan)"
                st.rerun()
        with col_q2:
            if st.button("💥 User #6\n(Marvel Fan)", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user_id = 6
                st.session_state.user_name = "User #6 (Marvel & Sci-Fi)"
                st.rerun()
        with col_q3:
            if st.button("🕵️ User #12\n(Crime/Tarantino)", use_container_width=True):
                st.session_state.authenticated = True
                st.session_state.user_id = 12
                st.session_state.user_name = "User #12 (Crime & Thriller)"
                st.rerun()


# -----------------------------------------------------------------------------
# 5. View 2: Luxury CineMatch AI Movie Recommender Dashboard
# -----------------------------------------------------------------------------
def render_dashboard_view(model):
    all_titles = model.get_all_titles()
    all_genres = model.get_all_genres()
    all_users = model.get_all_user_ids()

    # Top Navigation & User Status Banner
    st.markdown(f"""
        <div class="dashboard-header">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <span class="brand-pill">Intelligent Movie Discovery</span>
                    <h1 style="font-size: 2.2rem; font-weight: 800; margin: 0; line-height: 1.2; letter-spacing: -0.02em;">
                        CineMatch <span style="background: var(--login-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">AI</span>
                    </h1>
                    <p style="color: var(--platinum-muted); font-size: 0.95rem; margin-top: 4px;">
                        Hybrid Content-Based TF-IDF + Collaborative SVD Matrix Factorization
                    </p>
                </div>
                <div style="display: flex; align-items: center; gap: 16px;">
                    <div style="text-align: right;">
                        <div style="font-size: 0.75rem; color: var(--platinum-muted); text-transform: uppercase; font-weight: 700;">Active Profile</div>
                        <div style="font-size: 0.95rem; font-weight: 700; color: var(--pale-lavender);">{st.session_state.user_name}</div>
                    </div>
                </div>
            </div>
        </div>
    """, unsafe_allow_html=True)

    # Sidebar: Personalization, Hybrid Weighting & Filters
    with st.sidebar:
        st.markdown("### 👤 User Session")
        st.caption(f"Authenticated as: **{st.session_state.user_name}**")
        if st.button("🔒 Log Out / Switch Account", use_container_width=True):
            st.session_state.authenticated = False
            st.rerun()

        st.markdown("---")
        st.markdown("### 🎛️ Hybrid Weight Balancing (α)")

        alpha = st.slider(
            "Content vs Collaborative Weight:",
            min_value=0.0,
            max_value=1.0,
            value=0.50,
            step=0.05,
            help="1.0 = Pure Content (Tags, Director, Cast) | 0.0 = Pure Collaborative SVD (User Ratings)"
        )
        c_pct = int(alpha * 100)
        cf_pct = 100 - c_pct
        st.markdown(f"""
            <div style="background: rgba(40, 29, 26, 0.7); border: 1px solid var(--mocha-border); border-radius: 8px; padding: 8px 12px; font-size: 0.8rem; margin-top: 6px;">
                <span style="color: var(--pale-lavender); font-weight: 700;">{c_pct}% Content</span> &nbsp;+&nbsp; 
                <span style="color: #FDA4AF; font-weight: 700;">{cf_pct}% Collaborative</span>
            </div>
        """, unsafe_allow_html=True)

        st.markdown("---")
        st.markdown("### 🔍 Filters & Settings")

        # Collaborative User Profile Selector
        user_labels = {u: f"User #{u} Profile" for u in all_users}
        current_u_idx = all_users.index(st.session_state.user_id) if st.session_state.user_id in all_users else 0
        selected_user = st.selectbox(
            "Collaborative Taste Matrix:",
            options=all_users,
            index=current_u_idx,
            format_func=lambda x: user_labels.get(x, f"User #{x}")
        )

        selected_genres = st.multiselect(
            "Filter by Genres:",
            options=all_genres,
            default=[]
        )

        min_rating = st.slider(
            "Minimum TMDB Rating (★):",
            min_value=0.0,
            max_value=10.0,
            value=7.0,
            step=0.5
        )

        top_n = st.slider(
            "Recommendations Count:",
            min_value=4,
            max_value=20,
            value=10,
            step=2
        )

    # Main Search Bar
    default_movie_idx = 0
    if "Inception" in all_titles:
        default_movie_idx = all_titles.index("Inception")
    elif "The Dark Knight" in all_titles:
        default_movie_idx = all_titles.index("The Dark Knight")

    col_search, col_btn = st.columns([4, 1])
    with col_search:
        selected_movie = st.selectbox(
            "🔎 Select or Search an Anchor Movie:",
            options=all_titles,
            index=default_movie_idx,
            help="Type to search any movie in the catalog."
        )
    with col_btn:
        st.markdown("<div style='height: 28px;'></div>", unsafe_allow_html=True)
        discover_clicked = st.button("✨ Discover", use_container_width=True)

    # Anchor Movie Preview
    query_details = model.get_movie_details(selected_movie)
    if query_details:
        q_genres = " ".join([f'<span class="genre-tag">{g}</span>' for g in query_details["genres"]])
        q_cast = ", ".join(query_details["cast"][:3]) if query_details["cast"] else "N/A"
        
        st.markdown(f"""
            <div class="anchor-movie-banner">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px;">
                    <div>
                        <div style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--pale-lavender); font-weight: 700;">Selected Anchor Movie</div>
                        <h2 style="font-size: 1.6rem; font-weight: 800; color: #FFFFFF; margin: 2px 0 0 0;">
                            {query_details['title']} <span style="font-weight: 400; color: var(--platinum-muted); font-size: 1.1rem;">({query_details['release_year']})</span>
                        </h2>
                    </div>
                    <span class="rating-pill">★ {query_details['vote_average']} / 10 ({query_details['vote_count']:,} votes)</span>
                </div>
                <div style="margin: 10px 0 12px 0;">{q_genres}</div>
                <div style="font-size: 0.85rem; color: var(--platinum-silver); margin-bottom: 8px;">
                    <strong style="color: var(--platinum-white);">Director:</strong> {query_details['director'] or 'Unknown'} &nbsp;|&nbsp; 
                    <strong style="color: var(--platinum-white);">Cast:</strong> {q_cast}
                </div>
                <p style="font-size: 0.88rem; color: var(--platinum-muted); line-height: 1.5; margin: 0;">{query_details['overview']}</p>
            </div>
        """, unsafe_allow_html=True)

    # Compute Recommendations
    st.markdown("""
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <h3 style="margin: 0; font-size: 1.3rem; font-weight: 800; color: var(--platinum-white);">
                🎬 Personalized Recommendations for You
            </h3>
            <span style="font-size: 0.8rem; color: var(--pale-lavender); font-weight: 600;">Ranked by Hybrid Score</span>
        </div>
    """, unsafe_allow_html=True)

    recommendations = model.recommend(
        query_title=selected_movie,
        user_id=selected_user,
        alpha=alpha,
        top_n=top_n,
        genre_filter=selected_genres,
        min_rating=min_rating
    )

    if not recommendations:
        st.warning("No recommendations matched your criteria. Try adjusting genre filters or lowering minimum rating.")
        return

    # Render Cards in 2-Column Responsive Grid
    cols = st.columns(2)
    for i, rec in enumerate(recommendations):
        col = cols[i % 2]
        with col:
            g_badges = " ".join([f'<span class="genre-tag">{g}</span>' for g in rec["genres"][:3]])
            cast_str = ", ".join(rec["cast"][:3]) if rec["cast"] else "N/A"
            director_str = rec["director"] if rec["director"] else "Unknown"

            card_html = f"""
                <div class="movie-card">
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
                            <div>
                                <span style="font-size: 0.7rem; font-weight: 800; color: var(--platinum-muted); letter-spacing: 0.05em;">#{i+1} MATCH</span>
                                <h4 style="font-size: 1.15rem; font-weight: 800; color: var(--platinum-white); margin: 2px 0 0 0; line-height: 1.3;">
                                    {rec['title']}
                                </h4>
                                <span style="font-size: 0.85rem; color: var(--platinum-muted);">({rec['release_year']})</span>
                            </div>
                            <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
                                <span class="match-pill">🎯 {rec['match_score']}% Match</span>
                                <span class="rating-pill">★ {rec['vote_average']}</span>
                            </div>
                        </div>

                        <div style="margin: 8px 0 10px 0;">{g_badges}</div>

                        <div style="font-size: 0.82rem; color: var(--platinum-muted); margin-bottom: 8px; line-height: 1.4;">
                            <strong style="color: var(--platinum-silver);">Director:</strong> {director_str}<br>
                            <strong style="color: var(--platinum-silver);">Cast:</strong> {cast_str}
                        </div>

                        <p style="font-size: 0.85rem; color: var(--platinum-muted); line-height: 1.5; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                            {rec['overview']}
                        </p>
                    </div>

                    <div style="background: rgba(30, 22, 19, 0.8); border: 1px solid var(--mocha-border); border-radius: 8px; padding: 8px 12px; font-size: 0.75rem; margin-top: auto;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 3px; color: var(--platinum-muted);">
                            <span>Content Similarity (Metadata):</span>
                            <span style="font-weight: 700; color: var(--pale-lavender);">{rec['content_score']}%</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; color: var(--platinum-muted);">
                            <span>Collaborative SVD (Taste Vector):</span>
                            <span style="font-weight: 700; color: #FDA4AF;">{rec['collab_score']}%</span>
                        </div>
                    </div>
                </div>
            """
            st.markdown(card_html, unsafe_allow_html=True)


# -----------------------------------------------------------------------------
# 6. Main Orchestrator
# -----------------------------------------------------------------------------
def main():
    try:
        model = get_model()
    except Exception as e:
        st.error(f"Error loading recommendation pipeline: {e}")
        return

    if not st.session_state.authenticated:
        render_login_view(model)
    else:
        render_dashboard_view(model)


if __name__ == "__main__":
    main()
