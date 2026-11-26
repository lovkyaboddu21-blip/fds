/**
 * CineMatch AI: Museum-Grade 3D Horizontal Arc Rail (theater3d.js)
 * High-Performance Three.js + GSAP Luxury Coverflow Curve.
 * Replaces stacked photo grids with a single-viewport non-scrolling 3D horizontal rail.
 */

const Theater3D = (() => {
  let scene, camera, renderer;
  let container;
  let centerSpotLight;
  let posterPlates = [];
  let moviesList = [];
  let activeIndex = 0;

  // Interaction State
  let isDragging = false;
  let startX = 0;
  let dragDelta = 0;
  let onMovieFocusCallback = null;
  let raycaster, mouse;

  // Texture Loader
  const textureLoader = new THREE.TextureLoader();

  function init(containerElement, onFocusCallback) {
    container = containerElement;
    onMovieFocusCallback = onFocusCallback;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || (window.innerHeight * 0.40);

    // 1. Scene
    scene = new THREE.Scene();

    // 2. Camera (Wide cinematic perspective)
    camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.8);
    camera.lookAt(0, 0, 0);

    // 3. WebGL Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // 4. Lighting Setup
    setupLighting();

    // 5. Interaction Events
    setupEvents();

    // 6. Animation Loop
    animate();

    return {
      setMovies,
      setActiveIndex,
      nextMovie: () => stepIndex(1),
      prevMovie: () => stepIndex(-1)
    };
  }

  function setupLighting() {
    // Ambient fill
    const ambient = new THREE.AmbientLight(0xE2E8F0, 1.3);
    scene.add(ambient);

    // Top soft overhead light
    const dir = new THREE.DirectionalLight(0xF8FAFC, 1.4);
    dir.position.set(0, 8, 10);
    scene.add(dir);

    // Center Dynamic Spotlight (Electric Cyan Focus)
    centerSpotLight = new THREE.SpotLight(0x38BDF8, 4.2, 28, Math.PI / 4.8, 0.35, 1.2);
    centerSpotLight.position.set(0, 4.0, 7.0);
    centerSpotLight.target.position.set(0, 0, 0);
    scene.add(centerSpotLight);
    scene.add(centerSpotLight.target);
  }

  function setMovies(movies, initialIndex = 0) {
    moviesList = movies;
    activeIndex = Math.max(0, Math.min(initialIndex, movies.length - 1));

    // Clear existing plates
    posterPlates.forEach(p => scene.remove(p.mesh));
    posterPlates = [];

    const plateWidth = 1.95;
    const plateHeight = 2.92; // 2:3 aspect ratio
    const plateDepth = 0.04;

    const chromeBorderMat = new THREE.MeshStandardMaterial({
      color: 0x181F38,
      metalness: 0.9,
      roughness: 0.2
    });

    movies.forEach((m, idx) => {
      // Procedural fallback poster texture
      const fallbackTex = createProceduralPoster(m);
      const faceMat = new THREE.MeshPhysicalMaterial({
        map: fallbackTex,
        roughness: 0.12,
        metalness: 0.06,
        clearcoat: 0.95,
        clearcoatRoughness: 0.06
      });

      const geom = new THREE.BoxGeometry(plateWidth, plateHeight, plateDepth);
      const materials = [
        chromeBorderMat, chromeBorderMat, chromeBorderMat, chromeBorderMat, faceMat, chromeBorderMat
      ];

      const mesh = new THREE.Mesh(geom, materials);
      mesh.userData = { index: idx, movie: m };
      scene.add(mesh);

      posterPlates.push({ mesh, faceMat, movie: m });

      // Load high-resolution poster image asynchronously
      if (m.poster_path) {
        textureLoader.load(m.poster_path, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          faceMat.map = tex;
          faceMat.needsUpdate = true;
        });
      }
    });

    updateRailLayout(false);

    // Trigger initial focus callback
    if (onMovieFocusCallback && moviesList[activeIndex]) {
      onMovieFocusCallback(moviesList[activeIndex]);
    }
    updateCounterDisplay();
  }

  function updateRailLayout(animateWithGsap = true) {
    const spacing = 2.50;
    const curveDepth = 0.44;
    const curveAngle = 0.16;

    posterPlates.forEach((plate, i) => {
      const offset = i - activeIndex;

      // Position along horizontal 3D arc curve
      const targetX = offset * spacing;
      const targetZ = -Math.abs(offset) * curveDepth + (offset === 0 ? 0.80 : 0);
      const targetRotY = -offset * curveAngle;
      const targetScale = offset === 0 ? 1.15 : Math.max(0.70, 1.0 - Math.abs(offset) * 0.08);

      if (animateWithGsap) {
        gsap.to(plate.mesh.position, {
          x: targetX,
          y: offset === 0 ? 0.09 : 0,
          z: targetZ,
          duration: 0.65,
          ease: 'power3.out'
        });

        gsap.to(plate.mesh.rotation, {
          x: offset === 0 ? 0.02 : 0,
          y: targetRotY,
          duration: 0.65,
          ease: 'power3.out'
        });

        gsap.to(plate.mesh.scale, {
          x: targetScale,
          y: targetScale,
          z: targetScale,
          duration: 0.65,
          ease: 'power3.out'
        });
      } else {
        plate.mesh.position.set(targetX, offset === 0 ? 0.09 : 0, targetZ);
        plate.mesh.rotation.set(offset === 0 ? 0.02 : 0, targetRotY, 0);
        plate.mesh.scale.set(targetScale, targetScale, targetScale);
      }
    });

    // Adapt center spotlight tone
    if (moviesList[activeIndex]) {
      const col = new THREE.Color(moviesList[activeIndex].cluster_color || 0x38BDF8);
      if (centerSpotLight) {
        gsap.to(centerSpotLight.color, { r: col.r, g: col.g, b: col.b, duration: 0.6 });
      }
    }
  }

  function setActiveIndex(newIndex) {
    if (newIndex < 0 || newIndex >= moviesList.length) return;
    if (newIndex === activeIndex) return;

    activeIndex = newIndex;
    updateRailLayout(true);
    updateCounterDisplay();

    if (onMovieFocusCallback && moviesList[activeIndex]) {
      onMovieFocusCallback(moviesList[activeIndex]);
    }
  }

  function stepIndex(direction) {
    const next = activeIndex + direction;
    if (next >= 0 && next < moviesList.length) {
      setActiveIndex(next);
    }
  }

  function updateCounterDisplay() {
    const counter = document.getElementById('railCounter');
    if (counter && moviesList.length > 0) {
      counter.textContent = `${activeIndex + 1} / ${moviesList.length}`;
    }
  }

  function setupEvents() {
    window.addEventListener('resize', onResize);

    // Mouse Wheel Inertia Navigation
    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaX) > 15 || Math.abs(e.deltaY) > 15) {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (delta > 0) stepIndex(1);
        else stepIndex(-1);
      }
    }, { passive: false });

    // Drag / Swipe
    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      dragDelta = 0;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      dragDelta = e.clientX - startX;
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      if (Math.abs(dragDelta) > 40) {
        if (dragDelta < 0) stepIndex(1);
        else stepIndex(-1);
      }
    });

    // Click Detection
    container.addEventListener('click', (e) => {
      if (Math.abs(dragDelta) > 10) return; // ignore click if dragged

      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshes = posterPlates.map(p => p.mesh);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const targetIdx = hitMesh.userData.index;
        if (targetIdx !== undefined) {
          setActiveIndex(targetIdx);
        }
      }
    });

    // Arrow Key Navigation
    window.addEventListener('keydown', (e) => {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight') stepIndex(1);
      else if (e.key === 'ArrowLeft') stepIndex(-1);
    });
  }

  function onResize() {
    if (!camera || !renderer || !container) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || (window.innerHeight * 0.40);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function createProceduralPoster(movie) {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 576;
    const ctx = canvas.getContext('2d');

    // Midnight indigo background
    ctx.fillStyle = '#0E1428';
    ctx.fillRect(0, 0, 384, 576);

    // Cyan glowing filigree edge
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 360, 552);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '300 28px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText((movie.title || 'Cinema').toUpperCase(), 192, 280, 320);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${movie.director || 'Cinema'} • ${movie.year || '2008'}`, 192, 320);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }

  return {
    init,
    setMovies,
    setActiveIndex,
    stepIndex
  };
})();
