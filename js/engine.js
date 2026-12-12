/* --------------------------------------------------------------------------
   2. THREE-DOOR SELECTION & DYNAMIC ATMOSPHERE CONFIGURATION
   -------------------------------------------------------------------------- */
const DOOR_CONFIGS = {
  home: {
    worldLabel: '01. HOME — ALPINE OVERLOOK',
    hintLabel: 'Click door again or scroll/swipe up to fly into Space',
    btnLabel: 'ENTER SPACE VIA DOOR 01',
    bioText: 'Mammadhasanli Ugur is a Computer Science undergraduate at ADA University crafting digital logic circuits, autonomous robotics, and spatial web experiences.',
    actionText: 'Door 01 swings open into the Cosmic Z-Space Tunnel with a cerulean-emerald horizon glow.'
  },
  about: {
    worldLabel: '02. ABOUT — ALTJA RIVER FOREST',
    hintLabel: 'Click door again or scroll/swipe up to fly into Space',
    btnLabel: 'ENTER SPACE VIA DOOR 02',
    bioText: 'Beyond algorithms and Boolean gates, Ugur won 3rd place at Changemakers Hackathon 2025, trains in karate (9+ years), plays guitar, and speaks Azerbaijani, English, and Russian.',
    actionText: 'Door 02 swings open into the Cosmic Z-Space Tunnel with a warm golden-amber nebula glow.'
  },
  projects: {
    worldLabel: '03. PROJECTS — TERRACED RICE FIELDS',
    hintLabel: 'Click door again or scroll/swipe up to fly into Space',
    btnLabel: 'ENTER SPACE VIA DOOR 03',
    bioText: 'From physical breadboard logic gates and Hour of Code workshops to autonomous rovers and WebAudio synthesizers—explore the engineering logbook.',
    actionText: 'Door 03 swings open into the Cosmic Z-Space Tunnel with a twilight indigo-cyan nebula glow.'
  }
};

let selectedDoorKey = 'home';

function syncCosmicAura(doorKey) {
  const auraEl = document.getElementById('cosmic-aura-overlay');
  if (auraEl) {
    auraEl.setAttribute('data-aura', doorKey);
  }
}

window.selectDoor = function (doorKey) {
  if (!DOOR_CONFIGS[doorKey]) return;
  selectedDoorKey = doorKey;
  renderSpatialCardsForDoor(doorKey);

  const portalWall = document.getElementById('portal-wall');
  if (portalWall) {
    portalWall.setAttribute('data-theme', doorKey);
  }
  syncCosmicAura(doorKey);

  // Highlight active door unit & reset door leaf angles
  ['home', 'about', 'projects'].forEach((key) => {
    const unit = document.getElementById(`door-unit-${key}`);
    const pill = document.getElementById(`pill-door-${key}`);
    if (unit) {
      if (key === doorKey) {
        unit.classList.add('is-selected-door');
      } else {
        unit.classList.remove('is-selected-door');
      }
    }
    if (pill) {
      if (key === doorKey) {
        pill.classList.add('bg-acid', 'text-void');
        pill.classList.remove('text-chalk/80');
      } else {
        pill.classList.remove('bg-acid', 'text-void');
        pill.classList.add('text-chalk/80');
      }
    }
  });

  const cfg = DOOR_CONFIGS[doorKey];
  const worldLabel = document.getElementById('active-door-world-label');
  const hintLabel = document.getElementById('active-door-hint-label');
  const btnLabel = document.getElementById('btn-enter-label');
  const bioEl = document.getElementById('editorial-bio-primary');
  const actionEl = document.getElementById('editorial-action-desc');

  if (worldLabel) worldLabel.textContent = cfg.worldLabel;
  if (hintLabel) hintLabel.textContent = cfg.hintLabel;
  if (btnLabel) btnLabel.textContent = cfg.btnLabel;
  if (bioEl) bioEl.textContent = cfg.bioText;
  if (actionEl) actionEl.textContent = cfg.actionText;
};

window.previewDoorTheme = function (doorKey) {
  // Hovering over a door smoothly shifts the full-screen background immediately
  if (window.scrollY < 40) {
    window.selectDoor(doorKey);
  }
};

window.handleDoorClick = function (doorKey) {
  // First click selects the door & shifts the backdrop; clicking the selected door opens & walks inside
  if (selectedDoorKey !== doorKey) {
    window.selectDoor(doorKey);
    return;
  }
  window.enterSelectedDoor();
};

window.enterSelectedDoor = function () {
  const scrollTrack = document.getElementById('scroll-track');
  if (!scrollTrack) return;
  const targetY = (scrollTrack.offsetHeight - window.innerHeight) * 0.34;
  window.scrollTo({ top: targetY, behavior: 'smooth' });
};

/* --------------------------------------------------------------------------
   3. BUILD 3D SPACE CARDS & PROJECTS GRID ON LOAD
   -------------------------------------------------------------------------- */
let spatialCardElements = [];

function renderSpatialCardsForDoor(doorKey) {
  const zSpaceWorld = document.getElementById('z-space-world');
  if (!zSpaceWorld) return;
  zSpaceWorld.innerHTML = '';
  spatialCardElements = [];

  const cards = DOOR_CARDS[doorKey] || DOOR_CARDS.home;
  cards.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'spatial-card' + (item.isCenterProfile ? ' border-acid/60 text-center' : '');
    card.innerHTML = `
      <div class="flex items-center justify-between font-mono text-[10px] text-acid uppercase tracking-widest mb-2">
        <span>${item.category}</span>
        <span>[0${index + 1}]</span>
      </div>
      <h3 class="font-display font-bold text-lg sm:text-xl text-chalk leading-snug">
        ${item.title}
      </h3>
      <div class="my-3 rounded-lg overflow-hidden border border-white/10">
        ${item.svgBanner}
      </div>
      <p class="text-xs text-chalk/80 leading-relaxed">
        ${item.shortDesc}
      </p>
      <div class="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-acid">
        <span>TAP TO INSPECT</span>
        <span>Z: ${Math.abs(item.zPos)}m</span>
      </div>
    `;
    card.addEventListener('click', () => window.openDetailModal(item));
    zSpaceWorld.appendChild(card);
    spatialCardElements.push({ el: card, data: item });
  });
}

function initCards() {
  renderSpatialCardsForDoor(selectedDoorKey);

  const projectsGridContainer = document.getElementById('projects-grid-container');
  if (!projectsGridContainer) return;

  DOOR_CARDS.projects.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'bg-panel border border-white/15 hover:border-acid/70 rounded-2xl overflow-hidden transition-all flex flex-col justify-between';
    article.innerHTML = `
      <div>
        <div class="border-b border-white/10">
          ${item.svgBanner}
        </div>
        <div class="p-6">
          <span class="font-mono text-xs text-acid uppercase tracking-widest">${item.category}</span>
          <h3 class="font-display font-extrabold text-2xl mt-1 text-chalk">${item.title}</h3>
          <p class="mt-3 text-sm text-chalk/80 leading-relaxed">${item.fullDesc}</p>
        </div>
      </div>
      <div class="px-6 pb-6 flex flex-wrap gap-2">
        ${item.tags.map(t => `<span class="px-2.5 py-1 rounded-lg bg-void border border-white/10 font-mono text-[11px] text-chalk/80">${t}</span>`).join('')}
      </div>
    `;
    projectsGridContainer.appendChild(article);
  });
}

/* --------------------------------------------------------------------------
   4. 3D SELECTED DOOR SWING & WALK-THROUGH COSMIC TUNNEL ENGINE
   -------------------------------------------------------------------------- */
let currentScrollProgress = 0;
let targetScrollProgress = 0;
let warpSpeedMultiplier = 1;

function updateSpatialEngine() {
  const scrollTrack = document.getElementById('scroll-track');
  const portalFrame = document.getElementById('portal-frame');
  const portalWall = document.getElementById('portal-wall');
  const threeDoorsCluster = document.getElementById('three-doors-cluster');
  const edgeTopLeft = document.getElementById('edge-top-left');
  const edgeTopRight = document.getElementById('edge-top-right');
  const edgeBottomLeft = document.getElementById('edge-bottom-left');
  const edgeBottomRight = document.getElementById('edge-bottom-right');
  const hudZoneLabel = document.getElementById('hud-zone-label');
  const hudProgressBar = document.getElementById('hud-progress-bar');
  const hudDepthMeter = document.getElementById('hud-depth-meter');

  if (!scrollTrack || !portalFrame || !portalWall) {
    requestAnimationFrame(updateSpatialEngine);
    return;
  }

  currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.1;

  const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  targetScrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

  // Phase 1A (0.00 -> 0.16): Selected door swings open in 3D
  const doorSwingPhase = Math.min(1, currentScrollProgress / 0.16);
  const swingAngle = doorSwingPhase * 108;

  ['home', 'about', 'projects'].forEach((key) => {
    const leaf = document.getElementById(`door-leaf-${key}`);
    if (!leaf) return;
    leaf.style.transform = key === selectedDoorKey ? `rotateY(${swingAngle}deg)` : 'rotateY(0deg)';
  });

  // Phase 1B (0.08 -> 0.28): Camera zooms straight through the chosen doorway into space
  const walkThroughPhase = Math.min(1, Math.max(0, (currentScrollProgress - 0.08) / 0.20));
  const portalZoomScale = 1 + Math.pow(walkThroughPhase, 1.7) * 6.8;
  const wallOpacity = Math.max(0, 1 - Math.pow(walkThroughPhase, 1.35));

  const originX = selectedDoorKey === 'home' ? '34%' : selectedDoorKey === 'projects' ? '66%' : '50%';
  portalWall.style.transformOrigin = `${originX} 50%`;
  portalWall.style.transform = `scale(${portalZoomScale})`;
  portalWall.style.opacity = wallOpacity.toFixed(3);

  // Peripheral Editorial Text Drifts Outward as You Step Inside
  const edgeDrift = Math.min(1, currentScrollProgress / 0.18);
  const driftPx = edgeDrift * 95;
  const edgeOpacity = Math.max(0, 1 - edgeDrift * 1.45);

  if (edgeTopLeft) {
    edgeTopLeft.style.transform = `translate3d(-${driftPx}px, -${driftPx * 0.5}px, 0)`;
    edgeTopLeft.style.opacity = edgeOpacity.toFixed(3);
  }
  if (edgeTopRight) {
    edgeTopRight.style.transform = `translate3d(${driftPx}px, -${driftPx * 0.5}px, 0)`;
    edgeTopRight.style.opacity = edgeOpacity.toFixed(3);
  }
  if (edgeBottomLeft) {
    edgeBottomLeft.style.transform = `translate3d(-${driftPx}px, ${driftPx * 0.5}px, 0)`;
    edgeBottomLeft.style.opacity = edgeOpacity.toFixed(3);
  }
  if (edgeBottomRight) {
    edgeBottomRight.style.transform = `translate3d(${driftPx}px, ${driftPx * 0.5}px, 0)`;
    edgeBottomRight.style.opacity = edgeOpacity.toFixed(3);
  }

  const passedThreshold = walkThroughPhase > 0.75;
  portalFrame.style.pointerEvents = passedThreshold ? 'none' : 'auto';
  if (threeDoorsCluster) {
    threeDoorsCluster.style.pointerEvents = passedThreshold ? 'none' : 'auto';
  }

  // Phase 2 (0.14 -> 1.00): Fly forward through Cosmic Z-Space Tunnel for ANY door
  const cameraZ = currentScrollProgress * 3050;

  spatialCardElements.forEach(({ el, data }) => {
    const relativeZ = data.zPos + cameraZ;

    if (relativeZ > 420 || relativeZ < -3200) {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      return;
    }

    let alpha = 1;
    if (relativeZ < -1800) {
      alpha = Math.max(0, (relativeZ + 3200) / 1400);
    } else if (relativeZ > 120) {
      alpha = Math.max(0, 1 - (relativeZ - 120) / 300);
    }

    const isMobile = window.innerWidth < 640;
    const spreadFactor = isMobile ? 0.45 : 1;
    const xVw = data.xOffset * spreadFactor;
    const yVh = data.yOffset * spreadFactor;

    el.style.opacity = alpha.toFixed(3);
    el.style.pointerEvents = alpha > 0.45 && passedThreshold ? 'auto' : 'none';
    el.style.transform = `translate3d(calc(-50% + ${xVw}vw), calc(-50% + ${yVh}vh), ${relativeZ}px)`;
  });

  const pct = Math.round(currentScrollProgress * 100);
  if (hudProgressBar) hudProgressBar.style.width = `${pct}%`;
  if (hudDepthMeter) hudDepthMeter.textContent = `${Math.round(cameraZ / 10)}m`;

  if (hudZoneLabel) {
    const doorNum = selectedDoorKey === 'home' ? '01' : selectedDoorKey === 'about' ? '02' : '03';
    if (!passedThreshold) {
      hudZoneLabel.textContent = `DOOR ${doorNum} // ${selectedDoorKey.toUpperCase()} SELECTED`;
    } else if (currentScrollProgress < 0.55) {
      hudZoneLabel.textContent = `SPACE // DOOR ${doorNum} ORBIT`;
    } else {
      hudZoneLabel.textContent = `SPACE // DOOR ${doorNum} DEEP ARCHIVE`;
    }
  }

  requestAnimationFrame(updateSpatialEngine);
}

/* --------------------------------------------------------------------------
   5. DEEP SPACE STARFIELD CANVAS (Null-Guarded)
   -------------------------------------------------------------------------- */
const starCanvas = document.getElementById('starfield-canvas');
const starCtx = starCanvas ? starCanvas.getContext('2d') : null;
let stars = [];
let lastScrollY = window.scrollY;

function resizeStarCanvas() {
  if (!starCanvas) return;
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}

function initStars() {
  stars = Array.from({ length: 180 }, () => ({
    x: (Math.random() - 0.5) * 2000,
    y: (Math.random() - 0.5) * 2000,
    z: Math.random() * 1800 + 100,
    isAcid: Math.random() > 0.82
  }));
}

function renderStarfield() {
  if (!starCanvas || !starCtx) return;

  const scrollDelta = Math.abs(window.scrollY - lastScrollY);
  lastScrollY = window.scrollY;
  warpSpeedMultiplier += ((1.5 + Math.min(35, scrollDelta * 0.45)) - warpSpeedMultiplier) * 0.12;

  starCtx.fillStyle = 'rgba(8, 8, 10, 0.45)';
  starCtx.fillRect(0, 0, starCanvas.width, starCanvas.height);

  const cx = starCanvas.width / 2;
  const cy = starCanvas.height / 2;

  for (const s of stars) {
    s.z -= warpSpeedMultiplier;
    if (s.z <= 10) {
      s.z = 1800;
      s.x = (Math.random() - 0.5) * 2000;
      s.y = (Math.random() - 0.5) * 2000;
    }

    const k = 420 / s.z;
    const px = cx + s.x * k;
    const py = cy + s.y * k;
    const size = Math.max(0.8, (1 - s.z / 1800) * 3.2);

    starCtx.beginPath();
    starCtx.fillStyle = s.isAcid ? '#c8ff00' : 'rgba(244, 244, 240, 0.75)';
    starCtx.arc(px, py, size, 0, Math.PI * 2);
    starCtx.fill();
  }

  requestAnimationFrame(renderStarfield);
}

/* --------------------------------------------------------------------------
   6. VIEW NAVIGATION & DETAIL MODAL CONTROLLER
   -------------------------------------------------------------------------- */
window.switchView = function (viewName) {
  const views = ['portal', 'about', 'projects'];
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    const navBtn = document.getElementById(`nav-${v}`);
    if (!el || !navBtn) return;

    if (v === viewName) {
      el.classList.remove('hidden');
      navBtn.classList.add('bg-acid', 'text-void', 'font-bold');
      navBtn.classList.remove('text-chalk/80');
    } else {
      el.classList.add('hidden');
      navBtn.classList.remove('bg-acid', 'text-void', 'font-bold');
      navBtn.classList.add('text-chalk/80');
    }
  });

  if (viewName === 'portal') {
    currentScrollProgress = 0;
    targetScrollProgress = 0;
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
};

window.openDetailModal = function (item) {
  const modal = document.getElementById('detail-modal');
  if (!modal) return;
  document.getElementById('modal-category').textContent = item.category;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-visual').innerHTML = item.svgBanner;
  document.getElementById('modal-description').textContent = item.fullDesc;
  document.getElementById('modal-tags').innerHTML = item.tags
    .map(t => `<span class="px-2.5 py-1 rounded-lg bg-void border border-white/15 font-mono text-xs text-acid">${t}</span>`)
    .join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
};

window.closeDetailModal = function () {
  const modal = document.getElementById('detail-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};

/* --------------------------------------------------------------------------
   8. INITIALIZATION ON WINDOW LOAD
   -------------------------------------------------------------------------- */
window.addEventListener('resize', resizeStarCanvas);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') window.closeDetailModal();
  if (e.key === '1') window.selectDoor('home');
  if (e.key === '2') window.selectDoor('about');
  if (e.key === '3') window.selectDoor('projects');
});

window.onload = function () {
  resizeStarCanvas();
  initStars();
  initCards();
  window.selectDoor('home');
  renderStarfield();
  updateSpatialEngine();
};
