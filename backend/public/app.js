/**
 * CineMatch AI: Museum-Grade Luxury Cinema Application (app.js)
 * High-Performance Client Orchestrator.
 * Connects Theater3D horizontal arc rail with Node.js Express REST APIs.
 */

const App = (() => {
  const state = {
    activeMovie: null,
    movies: [],
    recommendations: [],
    vibe: 'all',
    userId: '12',
    watchlist: new Set(),
    roomCode: '7842'
  };

  // ---------------------------------------------------------------------------
  // 1. Initialization
  // ---------------------------------------------------------------------------
  async function init() {
    const railContainer = document.getElementById('threeRailContainer');
    
    // Initialize Three.js Horizontal Arc Rail
    Theater3D.init(railContainer, onMovieFocused);

    await loadCatalog();
    await loadWatchlist();
    await fetchRecommendations(155, 'all');

    setupSearchInput();
    setupKeyboardShortcuts();
  }

  async function loadCatalog() {
    try {
      const res = await fetch('/api/movies?limit=100');
      const data = await res.json();
      state.movies = data.data || [];
      populateSelectors();
    } catch (err) {
      console.error('Catalog load error:', err);
    }
  }

  async function fetchRecommendations(movieId = 155, vibe = 'all') {
    try {
      const res = await fetch(`/api/discover?movieId=${movieId}&userId=${state.userId}&vibe=${vibe}`);
      const data = await res.json();
      if (data.status === 'success') {
        state.recommendations = data.recommendations;
        Theater3D.setMovies(data.recommendations, 0);
      }
    } catch (err) {
      console.error('Fetch recommendations error:', err);
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Active Movie Focus Callback (Updates Top 65% Widescreen Stage)
  // ---------------------------------------------------------------------------
  function onMovieFocused(movie) {
    if (!movie) return;
    state.activeMovie = movie;

    // 1. Update Widescreen Backdrop with smooth crossfade
    const backdrop = document.getElementById('heroBackdropImg');
    const targetUrl = movie.backdrop_path || movie.poster_path;

    if (backdrop && backdrop.src !== targetUrl) {
      gsap.to(backdrop, {
        opacity: 0.15,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          backdrop.src = targetUrl;
          gsap.to(backdrop, {
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out'
          });
        }
      });
    }

    // Dynamic Ambient Atmosphere Glow
    const glow = document.getElementById('ambientGlow');
    if (glow && movie.cluster_color) {
      glow.style.background = `radial-gradient(circle, ${movie.cluster_color}25 0%, transparent 70%)`;
    }

    // 2. Update Editorial Metadata Dock
    const dock = document.getElementById('heroEditorialDock');
    if (dock) {
      gsap.fromTo(dock, 
        { opacity: 0.75, y: 6 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }

    document.getElementById('heroRatingBadge').textContent = `★ ${movie.vote_average || 8.2}`;
    document.getElementById('heroYear').textContent = movie.year || '2008';
    document.getElementById('heroRuntime').textContent = `${movie.runtime || 145} MIN`;
    document.getElementById('heroDirector').textContent = (movie.director || 'Cinema Atelier').toUpperCase();
    document.getElementById('heroMovieTitle').textContent = movie.title;
    document.getElementById('heroMovieLogline').textContent = movie.overview;

    const genreText = (movie.genres || ['CINEMA']).slice(0, 2).join(' / ').toUpperCase();
    document.getElementById('heroGenreBadge').textContent = genreText;

    // Cast tags
    const castRow = document.getElementById('heroCastRow');
    if (castRow) {
      const cast = (movie.top_cast || []).slice(0, 3);
      castRow.innerHTML = cast.map(c => `<span class="cast-chip">👤 ${c}</span>`).join('');
    }

    updateWatchlistButtonState();
  }

  function updateWatchlistButtonState() {
    if (!state.activeMovie) return;
    const isSaved = state.watchlist.has(state.activeMovie.id);
    const btn = document.getElementById('btnToggleWatchlist');
    const icon = document.getElementById('watchlistIcon');

    if (!btn || !icon) return;

    if (isSaved) {
      btn.classList.add('border-[#38BDF8]', 'text-[#38BDF8]');
      icon.textContent = '✓';
    } else {
      btn.classList.remove('border-[#38BDF8]', 'text-[#38BDF8]');
      icon.textContent = '+';
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Login Screening Room Entrance
  // ---------------------------------------------------------------------------
  function enterScreeningRoom() {
    const overlay = document.getElementById('loginOverlay');
    if (!overlay) return;
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.7,
      ease: 'power3.inOut',
      onComplete: () => {
        overlay.style.display = 'none';
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Vibe Filters & Scene Search
  // ---------------------------------------------------------------------------
  function setVibe(vibe) {
    state.vibe = vibe;
    document.querySelectorAll('.vibe-chip').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-vibe') === vibe);
    });

    const activeId = state.activeMovie ? state.activeMovie.id : 155;
    fetchRecommendations(activeId, vibe);
  }

  function setupSearchInput() {
    const input = document.getElementById('commandSearchInput');
    if (!input) return;
    let timer = null;

    input.addEventListener('input', (e) => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const query = e.target.value.trim();
        if (query.length < 2) {
          fetchRecommendations(state.activeMovie ? state.activeMovie.id : 155, state.vibe);
          return;
        }

        try {
          const res = await fetch('/api/scene-finder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query })
          });
          const data = await res.json();
          if (data.status === 'success' && data.matches.length > 0) {
            Theater3D.setMovies(data.matches, 0);
          }
        } catch (err) {
          console.error('Scene finder error:', err);
        }
      }, 300);
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Selectors Population
  // ---------------------------------------------------------------------------
  function populateSelectors() {
    const selA = document.getElementById('blendMovieA');
    const selB = document.getElementById('blendMovieB');
    const pathA = document.getElementById('pathStartMovie');
    const pathB = document.getElementById('pathTargetMovie');

    if (!selA || !selB || !pathA || !pathB) return;
    if (selA.options.length > 0) return;

    const opts = state.movies.map(m => `<option value="${m.id}">${m.title} (${m.year})</option>`).join('');
    selA.innerHTML = opts;
    selB.innerHTML = opts;
    pathA.innerHTML = opts;
    pathB.innerHTML = opts;

    selA.value = '27205';  // Inception
    selB.value = '238';    // The Godfather
    pathA.value = '155';   // The Dark Knight
    pathB.value = '680';   // Pulp Fiction
  }

  // ---------------------------------------------------------------------------
  // 6. Modal Controls & Side Dock Routing
  // ---------------------------------------------------------------------------
  function closeModals(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains('modal-close-btn')) {
      return;
    }
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    updateSideDockActive('Stage');
  }

  function closeAllDrawers() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
    closeWatchlistDrawer();
    updateSideDockActive('Stage');
  }

  function updateSideDockActive(label) {
    document.querySelectorAll('.side-nav-item').forEach(item => {
      const txt = item.querySelector('.side-nav-label')?.textContent;
      item.classList.toggle('active', txt === label);
    });
  }

  // 6.1 Blend Modal
  function openBlendModal() {
    closeModals();
    populateSelectors();
    document.getElementById('blendModal').classList.remove('hidden');
    updateSideDockActive('DNA Fusion');
  }

  async function executeBlend() {
    const a = document.getElementById('blendMovieA').value;
    const b = document.getElementById('blendMovieB').value;

    try {
      const res = await fetch(`/api/mashup?movieA=${a}&movieB=${b}`);
      const data = await res.json();

      if (data.status === 'success') {
        const container = document.getElementById('blendResultsContainer');
        const list = document.getElementById('blendResultsList');
        container.classList.remove('hidden');

        list.innerHTML = data.blended_bridges.map(m => `
          <div class="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-[#38BDF8]/40 cursor-pointer transition" onclick="App.focusFromModal(${m.id})">
            <div class="flex items-center gap-3">
              <img src="${m.poster_path}" class="w-10 h-14 rounded-md object-cover">
              <div>
                <div class="text-xs font-bold text-white">${m.title} <span class="text-slate-400 font-mono text-[10px]">(${m.year})</span></div>
                <div class="text-[10px] text-[#38BDF8] font-mono">${m.blend_score}% DNA Match • ${m.dna_tags.join(' & ')}</div>
              </div>
            </div>
            <button class="text-xs font-mono text-[#38BDF8] hover:underline">View on Stage ➔</button>
          </div>
        `).join('');

        Theater3D.setMovies(data.blended_bridges, 0);
      }
    } catch (err) {}
  }

  // 6.2 Six Degrees Quantum Leap
  function openSixDegreesModal() {
    closeModals();
    populateSelectors();
    document.getElementById('sixDegreesModal').classList.remove('hidden');
    updateSideDockActive('6 Degrees');
  }

  function openSixDegreesForActive() {
    if (!state.activeMovie) return;
    openSixDegreesModal();
    const sel = document.getElementById('pathStartMovie');
    if (sel) sel.value = String(state.activeMovie.id);
    executeSixDegrees();
  }

  async function executeSixDegrees() {
    const startId = document.getElementById('pathStartMovie').value;
    const targetId = document.getElementById('pathTargetMovie').value;

    try {
      const res = await fetch(`/api/six-degrees?movieId=${startId}&targetId=${targetId}`);
      const data = await res.json();

      if (data.status === 'success') {
        const container = document.getElementById('pathResultsContainer');
        const timeline = document.getElementById('pathTimeline');
        document.getElementById('pathHopCount').textContent = `${data.hops_count} CINEMATIC HOPS DETECTED`;
        container.classList.remove('hidden');

        timeline.innerHTML = data.path.map((step, idx) => `
          <div class="relative pl-6 pb-2 border-l-2 ${idx === data.path.length - 1 ? 'border-transparent' : 'border-[#38BDF8]/30'}">
            <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#38BDF8] border-2 border-[#0E1224]"></div>
            <div class="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img src="${step.poster_path}" class="w-9 h-12 rounded object-cover">
                <div>
                  <div class="text-xs font-bold text-white">${step.title} <span class="text-slate-400 font-mono text-[10px]">(${step.year})</span></div>
                  <div class="text-[10px] text-slate-400">${step.link || 'Start Film Anchor'}</div>
                </div>
              </div>
              <button onclick="App.focusFromModal(${step.id})" class="text-xs text-[#38BDF8] font-mono hover:underline">Select</button>
            </div>
          </div>
        `).join('');
      }
    } catch (err) {}
  }

  // 6.3 Cinephile Wrapped
  async function openWrappedModal() {
    closeModals();
    document.getElementById('wrappedModal').classList.remove('hidden');
    updateSideDockActive('AI Persona');

    try {
      const res = await fetch(`/api/cinephile-wrapped?userId=${state.userId}`);
      const data = await res.json();
      if (data.status === 'success') {
        const w = data.wrapped;
        document.getElementById('wrappedTier').textContent = w.vip_tier;
        document.getElementById('wrappedArchetype').textContent = w.archetype;
        document.getElementById('wrappedBio').textContent = w.bio;
        document.getElementById('wrappedDirector').textContent = w.top_director;
      }
    } catch (err) {}
  }

  // 6.4 Group Watch Party
  function openWatchPartyModal() {
    closeModals();
    document.getElementById('watchPartyModal').classList.remove('hidden');
    updateSideDockActive('Watch Party');
  }

  async function createWatchPartyRoom() {
    try {
      const res = await fetch('/api/group-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create' })
      });
      const data = await res.json();
      if (data.status === 'success') {
        state.roomCode = data.code;
        document.getElementById('roomCodeDisplay').textContent = data.code;
      }
    } catch (err) {}
  }

  async function resolveWatchParty() {
    try {
      const res = await fetch('/api/group-room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'resolve', code: state.roomCode })
      });
      const data = await res.json();
      if (data.status === 'success') {
        const box = document.getElementById('partyWinnerBox');
        box.classList.remove('hidden');
        document.getElementById('partyWinnerTitle').textContent = `${data.winner.title} (${data.winner.year})`;
        document.getElementById('partyWinnerQuote').textContent = data.winner.agreement_quote;
        
        // Also load candidates into 3D rail
        Theater3D.setMovies(data.candidates, 0);
      }
    } catch (err) {}
  }

  // 6.5 Trailer Modal
  function openTrailerModal() {
    if (!state.activeMovie) return;
    const m = state.activeMovie;

    document.getElementById('trailerMovieTitle').textContent = m.title;
    document.getElementById('trailerMovieMeta').textContent = `★ ${m.vote_average} • ${m.year} • ${m.runtime} MIN • DIRECTED BY ${m.director}`;
    document.getElementById('trailerMovieOverview').textContent = m.overview;
    document.getElementById('trailerMovieCast').textContent = (m.top_cast || []).join(', ') || 'Ensemble Cast';

    document.getElementById('trailerModal').classList.remove('hidden');
  }

  function loadAsAnchorFromModal() {
    if (!state.activeMovie) return;
    closeModals();
    fetchRecommendations(state.activeMovie.id, state.vibe);
  }

  function focusFromModal(movieId) {
    closeModals();
    const idx = state.recommendations.findIndex(m => m.id === movieId);
    if (idx !== -1) {
      Theater3D.setActiveIndex(idx);
    } else {
      fetchRecommendations(movieId, state.vibe);
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Watchlist Management
  // ---------------------------------------------------------------------------
  async function loadWatchlist() {
    try {
      const res = await fetch(`/api/watchlist?userId=${state.userId}`);
      const data = await res.json();
      state.watchlist = new Set((data.data || []).map(m => m.id));
      updateWatchlistBadge();
    } catch (err) {}
  }

  function updateWatchlistBadge() {
    const badge = document.getElementById('sideWatchlistCount');
    if (badge) badge.textContent = state.watchlist.size;
  }

  async function toggleActiveWatchlist() {
    if (!state.activeMovie) return;
    const movieId = state.activeMovie.id;

    try {
      const res = await fetch('/api/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: state.userId, movieId })
      });
      const data = await res.json();

      if (data.status === 'success') {
        if (data.is_saved) state.watchlist.add(movieId);
        else state.watchlist.delete(movieId);

        updateWatchlistBadge();
        updateWatchlistButtonState();
        renderWatchlistDrawer();
      }
    } catch (err) {}
  }

  function openWatchlistDrawer() {
    renderWatchlistDrawer();
    document.getElementById('watchlistDrawer').classList.add('open');
    updateSideDockActive('Vault');
  }

  function closeWatchlistDrawer() {
    document.getElementById('watchlistDrawer').classList.remove('open');
    updateSideDockActive('Stage');
  }

  function renderWatchlistDrawer() {
    const container = document.getElementById('watchlistContainer');
    if (state.watchlist.size === 0) {
      container.innerHTML = `<div class="text-xs text-slate-500 p-8 text-center font-mono">Your screening vault is empty. Click + Watchlist on any film.</div>`;
      return;
    }

    const saved = state.movies.filter(m => state.watchlist.has(m.id));
    container.innerHTML = saved.map(m => `
      <div class="bg-[#12162B] border border-white/5 rounded-2xl p-3 flex justify-between items-center gap-3">
        <div class="flex items-center gap-3 cursor-pointer" onclick="App.focusFromModal(${m.id})">
          <img src="${m.poster_path}" class="w-10 h-14 rounded-md object-cover flex-shrink-0">
          <div>
            <div class="text-xs font-bold text-white font-serif text-sm">${m.title} <span class="text-slate-400 font-mono text-[10px]">(${m.year})</span></div>
            <div class="text-[10px] text-[#38BDF8] font-mono">★ ${m.vote_average} • ${m.runtime}m</div>
          </div>
        </div>
        <button onclick="App.removeWatchlist(${m.id})" class="text-xs text-slate-400 hover:text-red-400 px-2 py-1">✕</button>
      </div>
    `).join('');
  }

  async function removeWatchlist(movieId) {
    if (!state.watchlist.has(movieId)) return;
    try {
      await fetch('/api/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: state.userId, movieId })
      });
      state.watchlist.delete(movieId);
      updateWatchlistBadge();
      updateWatchlistButtonState();
      renderWatchlistDrawer();
    } catch (err) {}
  }

  // ---------------------------------------------------------------------------
  // 8. Keyboard Shortcuts
  // ---------------------------------------------------------------------------
  function setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModals();
        closeWatchlistDrawer();
      } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        const input = document.getElementById('commandSearchInput');
        if (input) input.focus();
      }
    });
  }

  return {
    init,
    enterScreeningRoom,
    setVibe,
    closeModals,
    closeAllDrawers,
    openBlendModal,
    executeBlend,
    openSixDegreesModal,
    openSixDegreesForActive,
    executeSixDegrees,
    openWrappedModal,
    openWatchPartyModal,
    createWatchPartyRoom,
    resolveWatchParty,
    openTrailerModal,
    loadAsAnchorFromModal,
    focusFromModal,
    toggleActiveWatchlist,
    openWatchlistDrawer,
    closeWatchlistDrawer,
    removeWatchlist
  };
})();

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
