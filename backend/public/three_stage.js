/**
 * CineMatch AI 3D: Spatial Cinema WebGL Engine (three_stage.js)
 * High-Performance Three.js & WebGL Architecture.
 * Features:
 * - 3D Cinema Projector Lens Entrance with volumetric light cone
 * - Curved IMAX 3D Monolith Poster Arc with specular reflections
 * - Refractive 3D Crystal Prism with dual light beams for Movie Mashup
 * - 3D Tiltable Holographic VIP Cinephile Membership Card
 * - 60 FPS PBR Render Pipeline & GSAP Camera Dolly Zooms
 */

const ThreeStage = (() => {
  let scene, camera, renderer;
  let container;
  let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let raycaster, activeRaycastObjects = [];

  // Lighting & Highlights
  let spotLight, ambientLight, dynamicPointLight;

  // Scene Components
  let lensAssemblyGroup;
  let imaxArcGroup, monolithMeshes = [];
  let crystalPrismGroup, leftLightBeam, rightLightBeam, goldenRefractedBeam;
  let vipCardMesh, vipCardGroup;

  // Arc Navigation State
  let arcRotationY = 0;
  let arcTargetRotationY = 0;
  let isDraggingArc = false;
  let previousMouseX = 0;

  // Active Selected Monolith
  let selectedMonolith = null;
  let isTheaterEntered = false;
  let currentActiveTab = 'explore';

  // Texture Loader & Cache
  const textureLoader = new THREE.TextureLoader();
  const textureCache = new Map();

  function init(containerElement, onMonolithSelect, onMonolithHover) {
    container = containerElement;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene & Fog
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060609);
    scene.fog = new THREE.FogExp2(0x060609, 0.022);

    // 2. Camera
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 22);

    // 3. WebGL Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. Raycaster
    raycaster = new THREE.Raycaster();

    // 5. Lighting Setup
    setupLighting();

    // 6. Build Initial 3D Assets
    buildProjectorLens();
    buildCrystalPrism();
    buildVipMembershipCard();

    // 7. Event Listeners
    setupEventListeners(onMonolithSelect, onMonolithHover);

    // 8. Start 60 FPS Render Loop
    animate();

    return {
      scene,
      camera,
      renderer
    };
  }

  function setupLighting() {
    ambientLight = new THREE.AmbientLight(0x2A241A, 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xFFF3D0, 1.8);
    dirLight.position.set(10, 20, 25);
    scene.add(dirLight);

    // Dynamic mouse-following spotlight
    spotLight = new THREE.SpotLight(0xE5B94C, 3.5, 60, Math.PI / 4, 0.4, 1.2);
    spotLight.position.set(0, 8, 20);
    scene.add(spotLight);

    // Accent point light
    dynamicPointLight = new THREE.PointLight(0xE5B94C, 2.5, 40);
    dynamicPointLight.position.set(0, 0, 8);
    scene.add(dynamicPointLight);
  }

  // ---------------------------------------------------------------------------
  // 1. 3D Projector Lens Assembly
  // ---------------------------------------------------------------------------
  function buildProjectorLens() {
    lensAssemblyGroup = new THREE.Group();
    lensAssemblyGroup.position.set(0, 0, 0);

    // Outer Obsidian & Gold Barrel
    const barrelGeom = new THREE.CylinderGeometry(4.2, 4.4, 3.8, 48, 1, true);
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0x0A0A10,
      metalness: 0.92,
      roughness: 0.25
    });
    const barrelMesh = new THREE.Mesh(barrelGeom, barrelMat);
    barrelMesh.rotation.x = Math.PI / 2;
    lensAssemblyGroup.add(barrelMesh);

    // Gold Aperture Ring
    const goldRingGeom = new THREE.TorusGeometry(4.3, 0.16, 24, 64);
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xE5B94C,
      metalness: 0.95,
      roughness: 0.18
    });
    const goldRing = new THREE.Mesh(goldRingGeom, goldRingMat);
    goldRing.position.z = 1.8;
    lensAssemblyGroup.add(goldRing);

    // Inner Concentric Stepped Rings
    for (let r = 3.6; r >= 1.6; r -= 0.6) {
      const stepGeom = new THREE.TorusGeometry(r, 0.1, 16, 48);
      const stepMesh = new THREE.Mesh(stepGeom, (r === 2.4) ? goldRingMat : barrelMat);
      stepMesh.position.z = 1.4 - (3.6 - r) * 0.4;
      lensAssemblyGroup.add(stepMesh);
    }

    // Glass Optical Element with Refraction
    const glassGeom = new THREE.SphereGeometry(2.4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.62,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });
    const glassElement = new THREE.Mesh(glassGeom, glassMat);
    glassElement.rotation.x = -Math.PI / 2;
    glassElement.position.z = 1.0;
    lensAssemblyGroup.add(glassElement);

    // Volumetric Projector Spotlight Cone
    const coneGeom = new THREE.ConeGeometry(7.5, 22, 32, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xE5B94C,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const coneMesh = new THREE.Mesh(coneGeom, coneMat);
    coneMesh.rotation.x = -Math.PI / 2;
    coneMesh.position.z = 11;
    lensAssemblyGroup.add(coneMesh);

    scene.add(lensAssemblyGroup);
  }

  // ---------------------------------------------------------------------------
  // 2. IMAX Curved 3D Monolith Screen Arc
  // ---------------------------------------------------------------------------
  function buildImaxArc(movies) {
    if (imaxArcGroup) {
      scene.remove(imaxArcGroup);
    }

    imaxArcGroup = new THREE.Group();
    monolithMeshes = [];
    activeRaycastObjects = [];

    const count = Math.min(movies.length, 16);
    const radius = 22; // Arc radius
    const totalAngle = Math.PI * 0.95; // ~170 degrees arc
    const angleStep = totalAngle / (count - 1);
    const startAngle = -totalAngle / 2;

    const screenWidth = 3.8;
    const screenHeight = 5.7; // 2:3 ratio
    const screenDepth = 0.16;

    // Shared Frame & Back Materials
    const goldFrameMat = new THREE.MeshStandardMaterial({
      color: 0xE5B94C,
      metalness: 0.92,
      roughness: 0.22
    });

    const obsidianBackMat = new THREE.MeshStandardMaterial({
      color: 0x08080E,
      metalness: 0.8,
      roughness: 0.35
    });

    movies.slice(0, count).forEach((movie, i) => {
      const angle = startAngle + i * angleStep;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - radius * 0.75;

      const monolith = new THREE.Group();
      monolith.position.set(x, 0, z);
      monolith.rotation.y = angle;

      // 1. Poster Canvas Texture
      const posterTexture = createProceduralPosterTexture(movie);

      const frontFaceMat = new THREE.MeshPhysicalMaterial({
        map: posterTexture,
        roughness: 0.15,
        metalness: 0.1,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1
      });

      // Monolith Mesh (Box with bevel multi-material)
      const boxGeom = new THREE.BoxGeometry(screenWidth, screenHeight, screenDepth);
      const materials = [
        goldFrameMat,    // Right
        goldFrameMat,    // Left
        goldFrameMat,    // Top
        goldFrameMat,    // Bottom
        frontFaceMat,    // Front (Poster)
        obsidianBackMat  // Back
      ];

      const mesh = new THREE.Mesh(boxGeom, materials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      monolith.add(mesh);

      // Store Metadata for Interaction
      monolith.userData = {
        movie,
        originalPosition: monolith.position.clone(),
        originalRotation: monolith.rotation.clone(),
        index: i,
        mesh
      };

      imaxArcGroup.add(monolith);
      monolithMeshes.push(monolith);
      activeRaycastObjects.push(mesh);

      // Async load high-res image
      if (movie.poster_path) {
        textureLoader.load(movie.poster_path, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          frontFaceMat.map = tex;
          frontFaceMat.needsUpdate = true;
        });
      }
    });

    imaxArcGroup.position.set(0, 0, -4);
    imaxArcGroup.visible = false; // Revealed after entering theater
    scene.add(imaxArcGroup);
  }

  // Fallback Procedural Poster Texture (Instant luxury render)
  function createProceduralPosterTexture(movie) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');

    // Deep Obsidian velvet background
    const grad = ctx.createLinearGradient(0, 0, 0, 768);
    grad.addColorStop(0, '#10111A');
    grad.addColorStop(0.5, '#0B0B14');
    grad.addColorStop(1, '#050508');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 768);

    // Subtle Champagne Gold Filigree Border
    ctx.strokeStyle = '#E5B94C';
    ctx.lineWidth = 6;
    ctx.strokeRect(16, 16, 480, 736);

    ctx.strokeStyle = 'rgba(229, 185, 76, 0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(26, 26, 460, 716);

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px "Cormorant Garamond", serif';
    ctx.textAlign = 'center';
    ctx.fillText((movie.title || 'Cinema').toUpperCase(), 256, 360, 420);

    // Director & Year
    ctx.fillStyle = '#E5B94C';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${movie.director || 'Cinema Atelier'} • ${movie.year || '2008'}`, 256, 410);

    // Rating Badge
    ctx.fillStyle = 'rgba(229, 185, 76, 0.2)';
    ctx.fillRect(196, 460, 120, 36);
    ctx.strokeStyle = '#E5B94C';
    ctx.strokeRect(196, 460, 120, 36);

    ctx.fillStyle = '#FFF0BE';
    ctx.font = 'bold 16px "Space Grotesk", monospace';
    ctx.fillText(`★ ${movie.vote_average || '8.2'} / 10`, 256, 484);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  // ---------------------------------------------------------------------------
  // 3. 3D Refractive Crystal Prism (Movie Mashup)
  // ---------------------------------------------------------------------------
  function buildCrystalPrism() {
    crystalPrismGroup = new THREE.Group();
    crystalPrismGroup.position.set(0, 1.2, 0);

    // Translucent Crystal Prism
    const prismGeom = new THREE.OctahedronGeometry(2.4, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      transmission: 0.98,
      opacity: 1,
      transparent: true,
      roughness: 0.04,
      ior: 1.62,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.9,
      iridescenceIOR: 1.3
    });
    const prismMesh = new THREE.Mesh(prismGeom, prismMat);
    crystalPrismGroup.add(prismMesh);

    // Gold Pedestal Stand
    const standGeom = new THREE.CylinderGeometry(1.6, 2.4, 0.6, 32);
    const standMat = new THREE.MeshStandardMaterial({
      color: 0xE5B94C,
      metalness: 0.95,
      roughness: 0.2
    });
    const standMesh = new THREE.Mesh(standGeom, standMat);
    standMesh.position.y = -2.8;
    crystalPrismGroup.add(standMesh);

    // Left Light Beam (Cyan)
    const beamGeom = new THREE.CylinderGeometry(0.06, 0.22, 14, 16);
    const leftBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38BDF8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    leftLightBeam = new THREE.Mesh(beamGeom, leftBeamMat);
    leftLightBeam.rotation.z = Math.PI / 3;
    leftLightBeam.position.set(-6, 0.5, 0);
    crystalPrismGroup.add(leftLightBeam);

    // Right Light Beam (Purple)
    const rightBeamMat = new THREE.MeshBasicMaterial({
      color: 0xC084FC,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    rightLightBeam = new THREE.Mesh(beamGeom, rightBeamMat);
    rightLightBeam.rotation.z = -Math.PI / 3;
    rightLightBeam.position.set(6, 0.5, 0);
    crystalPrismGroup.add(rightLightBeam);

    // Front Refracted Golden Beam
    const goldenBeamGeom = new THREE.CylinderGeometry(0.12, 0.6, 16, 16);
    const goldenBeamMat = new THREE.MeshBasicMaterial({
      color: 0xE5B94C,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    goldenRefractedBeam = new THREE.Mesh(goldenBeamGeom, goldenBeamMat);
    goldenRefractedBeam.rotation.x = Math.PI / 2;
    goldenRefractedBeam.position.set(0, 0, 8);
    crystalPrismGroup.add(goldenRefractedBeam);

    crystalPrismGroup.visible = false;
    scene.add(crystalPrismGroup);
  }

  // ---------------------------------------------------------------------------
  // 4. 3D Tiltable Holographic VIP Card (My Cinema DNA)
  // ---------------------------------------------------------------------------
  function buildVipMembershipCard() {
    vipCardGroup = new THREE.Group();
    vipCardGroup.position.set(0, 0.5, 0);

    const cardWidth = 7.6;
    const cardHeight = 4.8;
    const cardDepth = 0.08;

    // Procedural VIP Card Face Texture
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');

    // Deep Obsidian Velvet card face
    const grad = ctx.createLinearGradient(0, 0, 1024, 640);
    grad.addColorStop(0, '#1E1E2C');
    grad.addColorStop(0.45, '#0E0E18');
    grad.addColorStop(1, '#161624');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);

    // Champagne Gold Frame
    ctx.strokeStyle = '#E5B94C';
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, 964, 580);

    // Monogram & Brand
    ctx.fillStyle = '#E5B94C';
    ctx.font = 'bold 44px "Cormorant Garamond", serif';
    ctx.textAlign = 'left';
    ctx.fillText('CINEMATCH AI • VIP ATELIER', 60, 100);

    // Gold Chip
    ctx.fillStyle = '#C4972E';
    ctx.fillRect(60, 160, 100, 75);
    ctx.strokeStyle = '#FFF0BE';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 160, 100, 75);

    // Cardholder Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('JULIAN VANCE', 60, 480);

    // Archetype
    ctx.fillStyle = '#E5B94C';
    ctx.font = 'bold 24px "Space Grotesk", monospace';
    ctx.fillText('THE CEREBRAL VISIONARY', 60, 530);

    // Member ID & Expiry
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px "Space Grotesk", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('MEMBER: #00012-OBSIDIAN', 960, 480);
    ctx.fillText('COMPATIBILITY: 94%', 960, 530);

    const cardTex = new THREE.CanvasTexture(canvas);
    cardTex.colorSpace = THREE.SRGBColorSpace;

    const cardMat = new THREE.MeshPhysicalMaterial({
      map: cardTex,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    });

    const cardGeom = new THREE.BoxGeometry(cardWidth, cardHeight, cardDepth);
    vipCardMesh = new THREE.Mesh(cardGeom, cardMat);
    vipCardMesh.castShadow = true;
    vipCardGroup.add(vipCardMesh);

    vipCardGroup.visible = false;
    scene.add(vipCardGroup);
  }

  // ---------------------------------------------------------------------------
  // 5. Interactions & Raycasting
  // ---------------------------------------------------------------------------
  function setupEventListeners(onMonolithSelect, onMonolithHover) {
    window.addEventListener('resize', onWindowResize);

    // Mouse movement tracking
    window.addEventListener('mousemove', (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Spotlight tracking
      if (spotLight) {
        spotLight.target.position.set(mouse.x * 12, mouse.y * 8, 0);
        spotLight.target.updateMatrixWorld();
      }

      // 3D VIP Card cursor tilt
      if (vipCardMesh && vipCardGroup.visible) {
        gsap.to(vipCardMesh.rotation, {
          x: -mouse.y * 0.45,
          y: mouse.x * 0.55,
          duration: 0.4,
          ease: 'power2.out'
        });
      }

      // Monolith raycasting when in explore view
      if (isTheaterEntered && currentActiveTab === 'explore' && imaxArcGroup.visible && !isDraggingArc) {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(activeRaycastObjects);

        if (intersects.length > 0) {
          const hitMesh = intersects[0].object;
          const hitMonolith = hitMesh.parent;

          if (hitMonolith && hitMonolith !== selectedMonolith) {
            // Hover effect
            document.body.style.cursor = 'pointer';
            if (onMonolithHover) onMonolithHover(hitMonolith.userData.movie);

            // Shift ambient point light color
            const col = new THREE.Color(hitMonolith.userData.movie.cluster_color || 0xE5B94C);
            gsap.to(dynamicPointLight.color, { r: col.r, g: col.g, b: col.b, duration: 0.5 });
          }
        } else {
          document.body.style.cursor = 'default';
        }
      }
    });

    // Arc Drag Orbit Controls
    container.addEventListener('mousedown', (e) => {
      if (currentActiveTab === 'explore') {
        isDraggingArc = true;
        previousMouseX = e.clientX;
      }
    });

    window.addEventListener('mouseup', () => {
      isDraggingArc = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (isDraggingArc && currentActiveTab === 'explore' && imaxArcGroup.visible) {
        const deltaX = e.clientX - previousMouseX;
        previousMouseX = e.clientX;
        arcTargetRotationY += deltaX * 0.0035;
      }
    });

    // Monolith Click Selection
    container.addEventListener('click', (e) => {
      if (!isTheaterEntered || currentActiveTab !== 'explore' || !imaxArcGroup.visible) return;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(activeRaycastObjects);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const hitMonolith = hitMesh.parent;

        if (hitMonolith) {
          focusMonolith(hitMonolith, onMonolithSelect);
        }
      }
    });
  }

  function focusMonolith(monolith, onMonolithSelect) {
    if (selectedMonolith === monolith) return;

    // Reset previous monolith
    if (selectedMonolith) {
      gsap.to(selectedMonolith.position, {
        x: selectedMonolith.userData.originalPosition.x,
        y: selectedMonolith.userData.originalPosition.y,
        z: selectedMonolith.userData.originalPosition.z,
        duration: 0.8,
        ease: 'power3.out'
      });
      gsap.to(selectedMonolith.rotation, {
        y: selectedMonolith.userData.originalRotation.y,
        duration: 0.8
      });
    }

    selectedMonolith = monolith;

    // Smoothly glide selected monolith center-stage
    gsap.to(monolith.position, {
      x: -4.5, // shifted slightly left of center to allow right-hand cinema drawer
      y: 0,
      z: 11,
      duration: 1.1,
      ease: 'power3.inOut'
    });

    gsap.to(monolith.rotation, {
      x: 0,
      y: 0.25,
      z: 0,
      duration: 1.1,
      ease: 'power3.inOut'
    });

    if (onMonolithSelect) {
      onMonolithSelect(monolith.userData.movie);
    }
  }

  function resetMonolithFocus() {
    if (!selectedMonolith) return;

    gsap.to(selectedMonolith.position, {
      x: selectedMonolith.userData.originalPosition.x,
      y: selectedMonolith.userData.originalPosition.y,
      z: selectedMonolith.userData.originalPosition.z,
      duration: 0.9,
      ease: 'power3.out'
    });

    gsap.to(selectedMonolith.rotation, {
      x: 0,
      y: selectedMonolith.userData.originalRotation.y,
      z: 0,
      duration: 0.9,
      ease: 'power3.out'
    });

    selectedMonolith = null;
  }

  // ---------------------------------------------------------------------------
  // 6. Camera Transitions (Dolly Zooms & View Switching)
  // ---------------------------------------------------------------------------
  function enterTheater(onComplete) {
    isTheaterEntered = true;

    // Dramatic GSAP Dolly Zoom through Projector Lens
    const tl = gsap.timeline({
      onComplete: () => {
        lensAssemblyGroup.visible = false;
        imaxArcGroup.visible = true;
        camera.position.set(0, 0, 18);
        camera.lookAt(0, 0, 0);
        if (onComplete) onComplete();
      }
    });

    tl.to(camera.position, {
      z: -3,
      duration: 1.8,
      ease: 'power3.inOut'
    });

    tl.to(lensAssemblyGroup.scale, {
      x: 2.2,
      y: 2.2,
      z: 2.2,
      duration: 1.8,
      ease: 'power3.inOut'
    }, 0);
  }

  function switchTab(tab) {
    currentActiveTab = tab;
    resetMonolithFocus();

    // Reset visibility
    if (imaxArcGroup) imaxArcGroup.visible = (tab === 'explore');
    if (crystalPrismGroup) crystalPrismGroup.visible = (tab === 'mashup');
    if (vipCardGroup) vipCardGroup.visible = (tab === 'dna');

    if (tab === 'explore') {
      gsap.to(camera.position, { x: 0, y: 0, z: 18, duration: 1.0, ease: 'power2.inOut' });
    } else if (tab === 'mashup') {
      gsap.to(camera.position, { x: 0, y: 1.2, z: 12, duration: 1.0, ease: 'power2.inOut' });
    } else if (tab === 'group') {
      gsap.to(camera.position, { x: 0, y: 0.5, z: 14, duration: 1.0, ease: 'power2.inOut' });
    } else if (tab === 'dna') {
      gsap.to(camera.position, { x: 0, y: 0.4, z: 11, duration: 1.0, ease: 'power2.inOut' });
    }
  }

  function pulseCrystalPrism() {
    if (!crystalPrismGroup) return;

    gsap.fromTo(crystalPrismGroup.scale, 
      { x: 1, y: 1, z: 1 }, 
      { x: 1.25, y: 1.25, z: 1.25, duration: 0.4, yoyo: true, repeat: 1, ease: 'power2.out' }
    );

    gsap.fromTo([leftLightBeam.material, rightLightBeam.material, goldenRefractedBeam.material],
      { opacity: 0.2 },
      { opacity: 1.0, duration: 0.3, yoyo: true, repeat: 3 }
    );
  }

  function onWindowResize() {
    if (!camera || !renderer || !container) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  // ---------------------------------------------------------------------------
  // 7. 60 FPS Animation Loop
  // ---------------------------------------------------------------------------
  function animate() {
    requestAnimationFrame(animate);

    // Inertial Arc Rotation
    arcRotationY += (arcTargetRotationY - arcRotationY) * 0.08;
    if (imaxArcGroup && imaxArcGroup.visible && !selectedMonolith) {
      imaxArcGroup.rotation.y = arcRotationY;
    }

    // Lens idle tilt before entering theater
    if (lensAssemblyGroup && lensAssemblyGroup.visible) {
      lensAssemblyGroup.rotation.y += (mouse.x * 0.35 - lensAssemblyGroup.rotation.y) * 0.05;
      lensAssemblyGroup.rotation.x += (-mouse.y * 0.25 - lensAssemblyGroup.rotation.x) * 0.05;
    }

    // Crystal Prism continuous rotation
    if (crystalPrismGroup && crystalPrismGroup.visible) {
      crystalPrismGroup.rotation.y += 0.008;
    }

    renderer.render(scene, camera);
  }

  return {
    init,
    buildImaxArc,
    enterTheater,
    switchTab,
    resetMonolithFocus,
    pulseCrystalPrism
  };
})();

