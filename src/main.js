import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './style.css';
import { MALL_DATA } from './data/mallData.js';
import { buildEnvironment } from './scene/buildEnvironment.js';
import { buildMallStructure } from './scene/buildMall.js';
import { buildStores } from './scene/buildStores.js';
import { MallPathfinder } from './scene/pathfinding.js';
import { buildLivingWorld } from './scene/buildLife.js';

async function initApp() {
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 650)),
    ]);
  }

  // ============================================================================
  // 1. RENDERER, STUDIO PBR ENVIRONMENT LIGHTING & SHADOWS
  // ============================================================================
  const container = document.getElementById('canvas-root');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe6eaef);
  scene.fog = new THREE.Fog(0xe6eaef, 420, 880);

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1.5, 1450);
  camera.position.set(-28, 174, 240);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  container.appendChild(renderer.domElement);

  renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const studioEnvTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
  scene.environment = studioEnvTex;
  scene.environmentIntensity = 0.42;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.10;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = false;
  controls.panSpeed = 1.15;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 1.15;
  controls.maxPolarAngle = Math.PI * 0.44;
  controls.minPolarAngle = 0.02;
  controls.minDistance = 18;
  controls.maxDistance = 420;
  controls.mouseButtons = {
    LEFT: THREE.MOUSE.PAN,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: THREE.MOUSE.ROTATE,
  };
  controls.touches = {
    ONE: THREE.TOUCH.PAN,
    TWO: THREE.TOUCH.DOLLY_ROTATE,
  };
  controls.target.set(-42, 7, 4);

  const hemiLight = new THREE.HemisphereLight(0xfafcff, 0xcad3de, 0.85);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfffaf0, 1.32);
  sunLight.position.set(100, 195, 95);
  sunLight.target.position.set(-20, 0, -10);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 25;
  sunLight.shadow.camera.far = 540;
  sunLight.shadow.camera.left = -175;
  sunLight.shadow.camera.right = 155;
  sunLight.shadow.camera.top = 135;
  sunLight.shadow.camera.bottom = -140;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.05;
  scene.add(sunLight, sunLight.target);

  const fillLight = new THREE.DirectionalLight(0xdce9fa, 0.38);
  fillLight.position.set(-150, 95, -120);
  scene.add(fillLight);

  const atriumLight1 = new THREE.PointLight(0xffe4b5, 0.0, 140, 1.35);
  atriumLight1.position.set(-11.5, 17, 2.5);
  const atriumLight2 = new THREE.PointLight(0xffd79a, 0.0, 125, 1.35);
  atriumLight2.position.set(24, 17, -2);
  const atriumLight3 = new THREE.PointLight(0xc4b5fd, 0.0, 120, 1.35);
  atriumLight3.position.set(-96, 17, 0);
  scene.add(atriumLight1, atriumLight2, atriumLight3);

  // ============================================================================
  // 2. BUILD 3-LEVEL MALL ARCHITECTURE (PB + 1N/N2 + 2N/N3 + REAL DESNIVEL), 202 STORES & ROUTING
  // ============================================================================
  const env = buildEnvironment(scene, MALL_DATA);
  const mall = buildMallStructure(scene, MALL_DATA);
  const storesApi = buildStores(MALL_DATA, mall.pbGroup, mall.n2Group, mall.n3Group);
  const pathfinder = new MallPathfinder(MALL_DATA, scene);
  const livingWorld = buildLivingWorld(scene, MALL_DATA, {
    pbGroup: mall.pbGroup,
    n2Group: mall.n2Group,
    n3Group: mall.n3Group,
  });

  // ============================================================================
  // 3. DOM CACHE & STATE MANAGEMENT
  // ============================================================================
  const sidebarEl = document.getElementById('sidebar');
  const collapsedLeftBar = document.getElementById('collapsed-left-bar');
  const reopenBtn = document.getElementById('reopen-sidebar-btn');
  const reopenLabel = document.getElementById('reopen-sidebar-label');
  const collapsedFilterPill = document.getElementById('collapsed-filter-pill');
  const collapsedFilterText = document.getElementById('collapsed-filter-text');
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const chipsContainer = document.getElementById('category-chips');
  const storeListEl = document.getElementById('store-list');
  const resultsLabel = document.getElementById('results-label');
  const detailCard = document.getElementById('detail-card');
  const originSelect = document.getElementById('origin-select');
  const routeSummaryEl = document.getElementById('route-summary');
  const hoverTooltip = document.getElementById('hover-tooltip');
  const plan2dBtn = document.getElementById('plan2d-btn');
  const verifiedOnlyBtn = document.getElementById('verified-only-btn');
  const setOriginBtn = document.getElementById('set-origin-btn');
  const tourRouteBtn = document.getElementById('tour-route-btn');
  const routeStepsList = document.getElementById('route-steps-list');
  const facadeBtn = document.getElementById('facade-btn');
  const labelsBtn = document.getElementById('labels-btn');
  const explodedBtn = document.getElementById('exploded-btn');
  const topControlsEl = document.getElementById('top-controls');
  const floorSwitcherEl = document.getElementById('floor-switcher');
  const labelsLayer = document.getElementById('anchor-labels-layer');
  const compassNeedle = document.getElementById('compass-needle');

  const totalStoreCount = MALL_DATA.stores.length;
  document.getElementById('store-count-badge').textContent = `${totalStoreCount} locales · 3 pisos`;
  reopenLabel.textContent = `Directorio (${totalStoreCount})`;
  document.getElementById('count-pb').textContent = MALL_DATA.stores.filter((s) => (s.floors || [s.floor]).includes('PB')).length;
  document.getElementById('count-n2').textContent = MALL_DATA.stores.filter((s) => (s.floors || [s.floor]).includes('N2')).length;
  document.getElementById('count-n3').textContent = MALL_DATA.stores.filter((s) => (s.floors || [s.floor]).includes('N3')).length;

  const state = {
    activeFloor: 'ALL',
    exploded: false,
    isPlan2D: false,
    verifiedOnly: false,
    customOriginStoreId: null,
    showFacade: true,
    showLabels: true,
    isNight: false,
    searchQuery: '',
    activeCategory: null,
    matchingIds: null,
    selectedStoreId: null,
    hoveredStoreId: null,
    n3TargetY: 12.4,
    n2TargetY: 6.2,
    pbTargetY: 0,
    labelsDirty: true,
  };

  const routeTour = {
    active: false,
    progress: 0,
    duration: 9.0,
    pt: new THREE.Vector3(),
    lookPt: new THREE.Vector3(),
  };

  let dragMode = 'pan';
  let isDraggingCanvas = false;
  let pendingHover = null;
  let hoverNeedsCheck = false;
  let lastHoverCheckMs = 0;
  let uiRectsDirty = true;
  let cachedUiRects = [];

  function syncControlsNoDamping() {
    const prev = controls.enableDamping;
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = prev;
  }

  function clearHoverState() {
    hoverNeedsCheck = false;
    if (state.hoveredStoreId !== null) {
      state.hoveredStoreId = null;
      storesApi.setHovered(null);
    }
    hoverTooltip.classList.add('hidden');
  }

  function stopRouteTour() {
    if (!routeTour.active) return;
    routeTour.active = false;
    tourRouteBtn.textContent = '▶ Recorrer';
    tourRouteBtn.classList.remove('active');
    syncControlsNoDamping();
  }

  const camTween = {
    active: false,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    progress: 0,
    duration: 0.75,
  };

  function clearActivePresetBtn() {
    document.querySelectorAll('.preset-btn.active').forEach((b) => b.classList.remove('active'));
  }

  function flyTo(pos, target, duration = 0.6) {
    syncControlsNoDamping();
    camTween.startPos.copy(camera.position);
    camTween.endPos.copy(pos);
    camTween.startTarget.copy(controls.target);
    camTween.endTarget.copy(target);
    camTween.progress = 0;
    camTween.duration = duration;
    camTween.active = true;
    state.labelsDirty = true;
  }

  controls.addEventListener('start', () => {
    camTween.active = false;
    stopRouteTour();
    clearHoverState();
    if (state.isPlan2D) {
      state.isPlan2D = false;
      plan2dBtn.classList.remove('active');
    }
    clearActivePresetBtn();
  });

  function isDesktopSidebarOpen() {
    return window.innerWidth > 980 && !sidebarEl.classList.contains('collapsed');
  }

  function setSidebarCollapsed(collapsed) {
    if (collapsed && sidebarEl.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    sidebarEl.classList.toggle('collapsed', collapsed);
    sidebarEl.inert = collapsed;
    sidebarEl.setAttribute('aria-hidden', String(collapsed));
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    collapsedLeftBar.classList.toggle('hidden', !collapsed);
    uiRectsDirty = true;
    state.labelsDirty = true;
    syncCollapsedFilterBadge();
  }

  function syncCollapsedFilterBadge() {
    const hasFilter = Boolean(state.activeCategory || state.searchQuery.trim() || state.verifiedOnly);
    if (hasFilter && state.matchingIds) {
      collapsedFilterText.textContent = `Filtro: ${state.matchingIds.size}/${totalStoreCount}`;
      collapsedFilterPill.classList.remove('hidden');
    } else {
      collapsedFilterPill.classList.add('hidden');
    }
    uiRectsDirty = true;
  }

  function togglePlan2D(forceState = null) {
    stopRouteTour();
    state.isPlan2D = forceState !== null ? forceState : !state.isPlan2D;
    plan2dBtn.classList.toggle('active', state.isPlan2D);
    clearActivePresetBtn();

    if (state.isPlan2D) {
      if (state.activeFloor === 'ALL') {
        setFloor('PB', false);
      }
      const flY =
        state.activeFloor === 'N3'
          ? state.n3TargetY
          : state.activeFloor === 'N2'
          ? state.n2TargetY
          : 0;
      const shiftX = isDesktopSidebarOpen() ? -38 : -20;
      flyTo(new THREE.Vector3(shiftX, flY + 258, 8.0), new THREE.Vector3(shiftX, flY, 2.0), 0.72);
    } else {
      flyTo(PRESETS.overview.pos, PRESETS.overview.target, 0.72);
    }
    state.labelsDirty = true;
  }

  // ============================================================================
  // 4. CAMERA PRESETS & 3-LEVEL FLOOR SWITCHER (ALL / 2N / 1N / PB)
  // ============================================================================
  const PRESETS = {
    overview:  { floor: 'ALL', pos: new THREE.Vector3(-28, 174, 240),  target: new THREE.Vector3(-42, 7, 4) },
    corridor:  { floor: 'ALL', pos: new THREE.Vector3(-12, 14.8, 13.0), target: new THREE.Vector3(48, 11.2, 13.0) },
    atrium:    { floor: 'ALL', pos: new THREE.Vector3(-4, 62, 78),     target: new THREE.Vector3(-17.3, 10, 12.7) },
    liverpool: { floor: 'ALL', pos: new THREE.Vector3(124, 66, 78),    target: new THREE.Vector3(60, 9, 14) },
    cinepolis: { floor: 'N3',  pos: new THREE.Vector3(-148, 68, 76),   target: new THREE.Vector3(-108, 13.0, 5) },
    gourmet:   { floor: 'ALL', pos: new THREE.Vector3(74, 56, -12),    target: new THREE.Vector3(16, 6, -56) },
  };

  function syncFacadeVisibility() {
    const facadeAvailable = state.activeFloor === 'ALL' && !state.exploded;
    const visible = state.showFacade && facadeAvailable;
    mall.facadeGroup.visible = visible;
    mall.roofGroup.visible = visible;
    facadeBtn.classList.toggle('active', visible);
    facadeBtn.classList.toggle('unavailable', !facadeAvailable);
  }

  function setFloor(floorId, animateCam = true) {
    state.activeFloor = floorId;
    hoverTooltip.classList.add('hidden');

    if (floorId !== 'ALL') {
      state.exploded = false;
      explodedBtn.classList.remove('active');
      state.n2TargetY = 6.2;
      state.n3TargetY = 12.4;
    }

    document.querySelectorAll('.floor-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.floor === floorId);
    });

    if (floorId === 'ALL') {
      mall.pbGroup.visible = true;
      mall.n2Group.visible = true;
      mall.n3Group.visible = true;
      mall.desnivelGroup.visible = true;
      mall.escalatorGroup.visible = true;
      mall.n2EscalatorGroup.visible = true;
      mall.setUpperSlabOpacity(state.exploded ? 0.86 : 1.0);
      state.n3TargetY = state.exploded ? 36.0 : 12.4;
      state.n2TargetY = state.exploded ? 18.0 : 6.2;
      state.pbTargetY = 0;
      if (animateCam) {
        document.querySelectorAll('.preset-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.preset === 'overview');
        });
        flyTo(PRESETS.overview.pos, PRESETS.overview.target, 0.72);
      }
    } else if (floorId === 'N3') {
      mall.pbGroup.visible = false;
      mall.n2Group.visible = false;
      mall.n3Group.visible = true;
      mall.desnivelGroup.visible = false;
      mall.escalatorGroup.visible = false;
      mall.n2EscalatorGroup.visible = false;
      mall.setUpperSlabOpacity(1.0);
      state.n3TargetY = 12.4;
      state.n2TargetY = 6.2;
      if (animateCam) {
        clearActivePresetBtn();
        if (state.isPlan2D) {
          const shiftX = isDesktopSidebarOpen() ? -38 : -20;
          flyTo(new THREE.Vector3(shiftX, 12.4 + 258, 8.0), new THREE.Vector3(shiftX, 12.4, 2.0), 0.55);
        } else {
          flyTo(new THREE.Vector3(-30, 166, 222), new THREE.Vector3(-56, 13.0, 2), 0.72);
        }
      }
    } else if (floorId === 'N2') {
      mall.pbGroup.visible = false;
      mall.n2Group.visible = true;
      mall.n3Group.visible = false;
      mall.desnivelGroup.visible = false;
      mall.escalatorGroup.visible = false;
      mall.n2EscalatorGroup.visible = true;
      mall.setUpperSlabOpacity(1.0);
      state.n2TargetY = 6.2;
      state.n3TargetY = 12.4;
      if (animateCam) {
        clearActivePresetBtn();
        if (state.isPlan2D) {
          const shiftX = isDesktopSidebarOpen() ? -38 : -20;
          flyTo(new THREE.Vector3(shiftX, 6.2 + 258, 8.0), new THREE.Vector3(shiftX, 6.2, 2.0), 0.55);
        } else {
          flyTo(new THREE.Vector3(-30, 160, 218), new THREE.Vector3(-56, 6.5, 2), 0.72);
        }
      }
    } else if (floorId === 'PB') {
      mall.pbGroup.visible = true;
      mall.n2Group.visible = false;
      mall.n3Group.visible = false;
      mall.desnivelGroup.visible = true;
      mall.escalatorGroup.visible = true;
      mall.n2EscalatorGroup.visible = false;
      mall.setUpperSlabOpacity(1.0);
      state.n2TargetY = 6.2;
      state.n3TargetY = 12.4;
      if (animateCam) {
        clearActivePresetBtn();
        if (state.isPlan2D) {
          const shiftX = isDesktopSidebarOpen() ? -38 : -20;
          flyTo(new THREE.Vector3(shiftX, 258, 8.0), new THREE.Vector3(shiftX, 0, 2.0), 0.55);
        } else {
          flyTo(new THREE.Vector3(-30, 158, 214), new THREE.Vector3(-56, 1, 2), 0.72);
        }
      }
    }

    mall.setViewFlags({ exploded: state.exploded, activeFloor: floorId });
    pathfinder.routeGroup.visible = true;
    storesApi.syncPinParent(floorId);
    syncFacadeVisibility();
    refreshStoreListUI();
    state.labelsDirty = true;
  }

  function toggleExploded(forceOn = null) {
    state.exploded = forceOn !== null ? forceOn : !state.exploded;
    explodedBtn.classList.toggle('active', state.exploded);

    if (state.exploded && state.activeFloor !== 'ALL') {
      setFloor('ALL', false);
    } else {
      mall.setUpperSlabOpacity(state.exploded ? 0.86 : 1.0);
      state.n3TargetY = state.exploded ? 36.0 : 12.4;
      state.n2TargetY = state.exploded ? 18.0 : 6.2;
      mall.setViewFlags({ exploded: state.exploded, activeFloor: state.activeFloor });
      syncFacadeVisibility();
    }

    if (state.exploded && forceOn === null) {
      clearActivePresetBtn();
      flyTo(new THREE.Vector3(38, 146, 242), new THREE.Vector3(-44, 18, 4), 0.82);
    }
    state.labelsDirty = true;
  }

  function toggleTheme() {
    state.isNight = !state.isNight;
    const themeVal = state.isNight ? 'night' : 'day';
    document.documentElement.dataset.theme = themeVal;
    document.body.dataset.theme = themeVal;
    document.getElementById('theme-icon').textContent = state.isNight ? '🌙' : '☀️';
    document.getElementById('theme-label').textContent = state.isNight ? 'Noche' : 'Día';
    document.getElementById('theme-btn').classList.toggle('active', state.isNight);

    const bg = state.isNight ? 0x0b1220 : 0xe6eaef;
    scene.background.setHex(bg);
    scene.fog.color.setHex(bg);
    scene.environmentIntensity = state.isNight ? 0.16 : 0.42;

    hemiLight.intensity = state.isNight ? 0.50 : 0.85;
    hemiLight.color.setHex(state.isNight ? 0x60a5fa : 0xfafcff);
    hemiLight.groundColor.setHex(state.isNight ? 0x0f172a : 0xcad3de);

    sunLight.intensity = state.isNight ? 0.52 : 1.32;
    sunLight.color.setHex(state.isNight ? 0x93c5fd : 0xfffaf0);
    fillLight.intensity = state.isNight ? 0.24 : 0.38;

    atriumLight1.intensity = state.isNight ? 145 : 0;
    atriumLight2.intensity = state.isNight ? 120 : 0;
    atriumLight3.intensity = state.isNight ? 120 : 0;

    env.setTheme(state.isNight);
    mall.setTheme(state.isNight);
    storesApi.setTheme(state.isNight);
    livingWorld.setTheme(state.isNight);
  }

  // ============================================================================
  // 5. NON-OVERLAPPING ZONE, ENTRANCE & STREET LABELS
  // ============================================================================
  const floatingLabels = [];

  function createFloatingLabels() {
    const zonePins = [
      { text: '🍽️ Food Court · 2N (Nivel Terraza)', floor: 'N3', x: 18.4, z: 26.8, yOffset: 3.4 },
      { text: '⛲ Plaza Fuente Gourmet', floor: 'PB', x: 32.2, z: -40.9, yOffset: 4.2 },
      { text: '🌿 Zona Gourmet (PB + 1N)', floor: 'PB', x: 14.0, z: -64.0, yOffset: 9.8 },
      { text: '🏛️ Domo Central', floor: 'PB', x: -17.3, z: 12.7, yOffset: 5.8 },
    ];
    for (const zp of zonePins) {
      const el = document.createElement('div');
      el.className = 'anchor-tag';
      el.textContent = zp.text;
      labelsLayer.appendChild(el);
      floatingLabels.push({ el, kind: 'zone', floor: zp.floor, x: zp.x, z: zp.z, yOffset: zp.yOffset });
    }

    const streetPins = [
      { text: 'Av. Rafael Sanzio', kind: 'street', x: 98, z: 22, yOffset: 1.5 },
      { text: 'Av. Ignacio L. Vallarta', kind: 'street', x: -16, z: -222, yOffset: 1.5 },
      { text: 'Camino Suburbia · Galerías', kind: 'street', x: -98, z: -40.5, yOffset: 1.8 },
      { text: 'C. Toulouse Lautrec', kind: 'street', x: -155, z: -108, yOffset: 1.5 },
      { text: 'C. Claude Debussy', kind: 'street', x: -18, z: 102, yOffset: 1.5 },
      { text: 'P · Estac. Sur Poniente (3N)', kind: 'entrance', x: -73, z: 63, yOffset: 9.8 },
      { text: 'P · Estac. Sur Oriente (3N)', kind: 'entrance', x: 35, z: 63, yOffset: 9.8 },
      { text: 'P · Estac. Norte (3N)', kind: 'entrance', x: -15, z: -72, yOffset: 9.8 },
      { text: '🚪 Ingreso Principal Sur', kind: 'entrance', x: -15.3, z: 39.5, yOffset: 7.4 },
      { text: '🚪 Ingreso Liverpool', kind: 'entrance', x: 86.0, z: 13.5, yOffset: 6.4 },
      { text: 'P · Estac. en Desnivel (Oriente)', kind: 'entrance', x: 52, z: 42.5, yOffset: 1.5, hideHigh: true },
    ];
    for (const sp of streetPins) {
      const el = document.createElement('div');
      el.className = `anchor-tag ${sp.kind === 'street' ? 'street' : 'entrance'}`;
      el.textContent = sp.text;
      labelsLayer.appendChild(el);
      floatingLabels.push({
        el,
        kind: sp.kind,
        floor: 'PB',
        x: sp.x,
        z: sp.z,
        yOffset: sp.yOffset,
        hideHigh: Boolean(sp.hideHigh),
      });
    }
  }

  const projVec = new THREE.Vector3();
  function rectsOverlap(a, b, pad = 6) {
    return !(
      a.right + pad < b.left ||
      a.left - pad > b.right ||
      a.bottom + pad < b.top ||
      a.top - pad > b.bottom
    );
  }

  function refreshUiRects() {
    const rects = [topControlsEl.getBoundingClientRect(), floorSwitcherEl.getBoundingClientRect()];
    const navPadEl = document.getElementById('nav-pad');
    if (navPadEl) rects.push(navPadEl.getBoundingClientRect());
    if (!sidebarEl.classList.contains('collapsed')) {
      rects.push(sidebarEl.getBoundingClientRect());
    } else if (!collapsedLeftBar.classList.contains('hidden')) {
      rects.push(collapsedLeftBar.getBoundingClientRect());
    }
    if (!detailCard.classList.contains('hidden')) {
      rects.push(detailCard.getBoundingClientRect());
    }
    cachedUiRects = rects;
    uiRectsDirty = false;
  }

  function setLabelHidden(item) {
    if (item.visible !== false) {
      item.visible = false;
      item.el.style.opacity = '0';
      item.el.style.visibility = 'hidden';
    }
  }

  function updateAnchorLabelVisibility() {
    if (!state.showLabels) {
      labelsLayer.style.display = 'none';
      return;
    }
    labelsLayer.style.display = 'block';

    const w = window.innerWidth;
    const h = window.innerHeight;
    const camDist = camera.position.distanceTo(controls.target);

    if (uiRectsDirty) refreshUiRects();
    const uiRects = cachedUiRects;

    const placedBoxes = [];

    for (const item of floatingLabels) {
      let show = true;
      if (item.kind === 'zone') {
        if (state.activeFloor !== 'ALL' && item.floor !== state.activeFloor) show = false;
        else if (camera.position.y < 30) show = false;
      } else if (item.kind === 'entrance') {
        show = state.activeFloor === 'PB' || state.activeFloor === 'ALL';
        if (camDist < 90 || camera.position.y < 36) show = false;
        if (item.hideHigh && camera.position.y > 110) show = false;
      } else if (item.kind === 'street') {
        if (camera.position.y < 42 || state.exploded) show = false;
      }

      if (!show) {
        setLabelHidden(item);
        continue;
      }

      const baseY =
        item.floor === 'N3'
          ? mall.n3Group.position.y
          : item.floor === 'N2'
          ? mall.n2Group.position.y
          : mall.pbGroup.position.y;

      projVec.set(item.x, baseY + item.yOffset, item.z);
      projVec.project(camera);

      if (projVec.z > 1 || projVec.z < -1) {
        setLabelHidden(item);
        continue;
      }

      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;

      if (item.w === undefined) {
        item.w = Math.min(180, item.el.textContent.length * 6.8 + 20);
        item.h = 26;
      }
      const bw = item.w;
      const bh = item.h;
      const box = { left: sx - bw * 0.5, right: sx + bw * 0.5, top: sy - bh, bottom: sy };

      if (box.left < 8 || box.right > w - 8 || box.top < 8 || box.bottom > h - 8) {
        setLabelHidden(item);
        continue;
      }
      if (uiRects.some((r) => rectsOverlap(box, r, 8))) {
        setLabelHidden(item);
        continue;
      }
      if (placedBoxes.some((b) => rectsOverlap(box, b, 4))) {
        setLabelHidden(item);
        continue;
      }

      placedBoxes.push(box);
      item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
      if (item.visible !== true) {
        item.visible = true;
        item.el.style.visibility = 'visible';
        item.el.style.opacity = '1';
      }
    }
  }

  // ============================================================================
  // 6. DIRECTORY UI, SEARCH, CATEGORY FILTER & DETAIL CARD
  // ============================================================================
  function normalizeStr(s) {
    return s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function buildCategoryChips() {
    const counts = {};
    for (const s of MALL_DATA.stores) counts[s.category] = (counts[s.category] || 0) + 1;

    for (const [cat, meta] of Object.entries(MALL_DATA.categories)) {
      const count = counts[cat] || 0;
      if (!count) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-chip';
      btn.dataset.category = cat;
      btn.innerHTML = `<span class="dot" style="background:${meta.color}"></span><span>${cat}</span><span style="opacity:.65">${count}</span>`;
      btn.addEventListener('click', () => {
        state.activeCategory = state.activeCategory === cat ? null : cat;
        document.querySelectorAll('.cat-chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.category === state.activeCategory);
        });
        refreshStoreListUI();
      });
      chipsContainer.appendChild(btn);
    }
  }

  function getFilteredStores() {
    const q = normalizeStr(state.searchQuery.trim());
    return MALL_DATA.stores.filter((s) => {
      if (state.verifiedOnly && (!s.officialSource || s.officialSource.startsWith('Catálogo FUNO'))) return false;
      if (state.activeCategory && s.category !== state.activeCategory) return false;
      const fls = s.floors || [s.floor];
      if ((state.activeFloor === 'PB' || state.activeFloor === 'N2' || state.activeFloor === 'N3') && !fls.includes(state.activeFloor) && !q) {
        return false;
      }
      if (q) {
        const hay = normalizeStr(
          `${s.name} ${s.id} ${s.officialLocal || ''} ${s.officialSource || ''} ${s.category} ${s.zone} ${fls.join(' ')} ${
            s.floor === 'N3' ? '2N 3er piso' : s.floor === 'N2' ? '1N 2do piso' : 'PB planta baja'
          }`
        );
        return hay.includes(q);
      }
      return true;
    });
  }

  function resetAllFilters() {
    searchInput.value = '';
    state.searchQuery = '';
    state.activeCategory = null;
    state.verifiedOnly = false;
    verifiedOnlyBtn.classList.remove('active');
    document.querySelectorAll('.cat-chip.active').forEach((c) => c.classList.remove('active'));
    refreshStoreListUI();
  }

  function refreshStoreListUI() {
    const filtered = getFilteredStores();
    const hasFilter = Boolean(state.activeCategory || state.searchQuery.trim() || state.verifiedOnly);

    resetFiltersBtn.classList.toggle('hidden', !hasFilter);
    clearSearchBtn.classList.toggle('hidden', !state.searchQuery.trim());

    if (hasFilter) {
      state.matchingIds = new Set(filtered.map((s) => s.id));
      resultsLabel.textContent = `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`;
      storesApi.setFilter(state.matchingIds);
    } else {
      state.matchingIds = null;
      const scopeMap = {
        PB: 'Planta Baja (1er Piso)',
        N2: 'Primer Nivel · 1N (2do Piso)',
        N3: 'Segundo Nivel · 2N (3er Piso)',
        ALL: 'Todos los locales',
      };
      resultsLabel.textContent = `${scopeMap[state.activeFloor] || 'Todos los locales'} (${filtered.length})`;
      storesApi.setFilter(null);
    }
    syncCollapsedFilterBadge();

    storeListEl.innerHTML = '';

    const sorted = [...filtered].sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.name.localeCompare(b.name, 'es');
    });

    const frag = document.createDocumentFragment();
    for (const s of sorted) {
      const color = MALL_DATA.categories[s.category]?.color || '#48629e';
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `store-row ${s.id === state.selectedStoreId ? 'selected' : ''}`;
      row.dataset.id = s.id;
      const badgeLabel = s.threeLevels
        ? '3 Pisos'
        : s.multiLevel
        ? 'PB+1N'
        : s.floor === 'N3'
        ? '2N'
        : s.floor === 'N2'
        ? '1N'
        : 'PB';
      const localLabel = s.officialLocal ? `Loc. ${s.officialLocal} · ` : '';
      row.innerHTML = `
        <span class="store-swatch" style="background:${color}"></span>
        <div class="store-row-main">
          <div class="store-row-name">${s.name}</div>
          <div class="store-row-sub">${localLabel}${s.category} · ${s.zone}</div>
        </div>
        <span class="store-floor-tag ${s.floor.toLowerCase()}">${badgeLabel}</span>
      `;
      row.addEventListener('click', () => {
        if (window.innerWidth <= 980) setSidebarCollapsed(true);
        selectStore(s.id, true);
      });
      row.addEventListener('mouseenter', () => storesApi.setHovered(s.id));
      row.addEventListener('mouseleave', () => storesApi.setHovered(null));
      frag.appendChild(row);
    }
    storeListEl.appendChild(frag);
  }

  function selectStore(storeId, focusCamera = true) {
    const rec = storesApi.storeMap.get(storeId);
    if (!rec) return;
    const s = rec.store;
    const fls = s.floors || [s.floor];
    state.selectedStoreId = storeId;
    clearActivePresetBtn();

    if (state.activeFloor === 'ALL' && !state.exploded && !s.multiLevel) setFloor(s.floor, false);
    else if (state.activeFloor !== 'ALL' && !fls.includes(state.activeFloor)) setFloor(s.floor, false);

    storesApi.setSelected(storeId, state.activeFloor);

    const catColor = MALL_DATA.categories[s.category]?.color || '#48629e';
    document.getElementById('detail-floor-badge').textContent = s.threeLevels
      ? '3 Pisos · PB + 1N + 2N'
      : s.multiLevel
      ? 'Planta Baja + 1er Nivel (1N)'
      : s.floor === 'N3'
      ? '2N · 3er Piso'
      : s.floor === 'N2'
      ? '1N · 2do Piso'
      : 'PB · Planta Baja';
    document.getElementById('detail-id-badge').textContent = s.officialLocal
      ? `Local ${s.officialLocal}`
      : `Ref. ${s.id}`;
    const catBadge = document.getElementById('detail-cat-badge');
    catBadge.textContent = s.category;
    catBadge.style.background = catColor;

    document.getElementById('detail-name').textContent = s.name;
    const srcEl = document.getElementById('detail-source');
    const isVerified = s.officialSource && !s.officialSource.startsWith('Catálogo FUNO');
    srcEl.className = `detail-source ${isVerified ? 'verified' : ''}`;
    srcEl.textContent = isVerified
      ? `✓ Verificado: ${s.officialSource}`
      : 'Catálogo oficial FUNO 2026 (zona aproximada en plano SVG)';
    document.getElementById('detail-desc').textContent = s.desc;
    document.getElementById('detail-zone').textContent = s.zone;
    document.getElementById('detail-hours').textContent = s.hours;

    detailCard.classList.remove('hidden');
    document.body.classList.add('detail-open');
    uiRectsDirty = true;
    routeSummaryEl.classList.add('hidden');
    stopRouteTour();
    pathfinder.clear();

    document.querySelectorAll('.store-row').forEach((r) => {
      const match = r.dataset.id === storeId;
      r.classList.toggle('selected', match);
      if (match) r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    if (focusCamera) {
      if (state.isPlan2D) {
        state.isPlan2D = false;
        plan2dBtn.classList.remove('active');
      }
      const focusFl =
        state.activeFloor !== 'ALL' && fls.includes(state.activeFloor)
          ? state.activeFloor
          : fls[fls.length - 1];
      const flSpec = s.polyByFloor?.[focusFl] || s;
      const floorY =
        focusFl === 'N3' ? state.n3TargetY : focusFl === 'N2' ? state.n2TargetY : 0;
      const span = Math.max(flSpec.w, flSpec.d, 14);
      const dist = Math.min(84, Math.max(40, span * 2.5));
      const offsetZ = dist * 0.88;
      const offsetX = flSpec.facing === 'W' ? -dist * 0.35 : flSpec.facing === 'E' ? dist * 0.35 : dist * 0.2;
      const sidebarCompX = isDesktopSidebarOpen() ? -dist * 0.16 : 0;
      flyTo(
        new THREE.Vector3(flSpec.x + offsetX + sidebarCompX, floorY + dist * 0.78, flSpec.z + offsetZ),
        new THREE.Vector3(flSpec.x + sidebarCompX, floorY + 2.4, flSpec.z),
        0.78
      );
    }
    state.labelsDirty = true;
  }

  function clearSelection() {
    stopRouteTour();
    state.selectedStoreId = null;
    storesApi.setSelected(null);
    pathfinder.clear();
    detailCard.classList.add('hidden');
    document.body.classList.remove('detail-open');
    uiRectsDirty = true;
    routeSummaryEl.classList.add('hidden');
    document.querySelectorAll('.store-row.selected').forEach((r) => r.classList.remove('selected'));
    state.labelsDirty = true;
  }

  function populateOrigins() {
    const prevVal = originSelect.value;
    originSelect.innerHTML = '';

    if (state.customOriginStoreId && storesApi.storeMap.has(state.customOriginStoreId)) {
      const s = storesApi.storeMap.get(state.customOriginStoreId).store;
      const grpCustom = document.createElement('optgroup');
      grpCustom.label = 'Origen fijado';
      const opt = document.createElement('option');
      opt.value = `store:${s.id}`;
      const flTag = s.floor === 'N3' ? '2N' : s.floor === 'N2' ? '1N' : 'PB';
      opt.textContent = `📍 ${s.name} (${flTag}${s.officialLocal ? ' · ' + s.officialLocal : ''})`;
      grpCustom.appendChild(opt);
      originSelect.appendChild(grpCustom);
    }

    const grpEnt = document.createElement('optgroup');
    grpEnt.label = 'Ingresos de la plaza';
    for (const ent of pathfinder.getEntrances()) {
      const opt = document.createElement('option');
      opt.value = ent.id;
      opt.textContent = ent.label;
      grpEnt.appendChild(opt);
    }
    originSelect.appendChild(grpEnt);

    const anchorSlugs = [
      'liverpool', 'sears', 'sanborns', 'cinepolis', 'zara', 'hm', 'ca',
      'starbucks', 'sephora', 'the-cheescake-factory', 'smart-fit', 'karne-garibaldi',
    ];
    const grpAnchors = document.createElement('optgroup');
    grpAnchors.label = 'Tiendas ancla y referencias';
    for (const slug of anchorSlugs) {
      const st = MALL_DATA.stores.find((s) => s.slug === slug);
      if (!st) continue;
      const opt = document.createElement('option');
      opt.value = `store:${st.id}`;
      const flTag = st.threeLevels ? '3P' : st.floor === 'N3' ? '2N' : st.floor === 'N2' ? '1N' : 'PB';
      opt.textContent = `🏬 ${st.name} (${flTag})`;
      grpAnchors.appendChild(opt);
    }
    originSelect.appendChild(grpAnchors);

    if (state.customOriginStoreId) {
      originSelect.value = `store:${state.customOriginStoreId}`;
    } else if (prevVal && [...originSelect.options].some((o) => o.value === prevVal)) {
      originSelect.value = prevVal;
    }
  }

  // ============================================================================
  // 7. 3-FLOOR RAYCASTING (SLAB OCCLUSION + FILTER-AWARE + CLAMPED TOOLTIP)
  // ============================================================================
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  function hitTest(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const candidates =
      state.activeFloor === 'PB'
        ? storesApi.pbMeshes
        : state.activeFloor === 'N2'
        ? storesApi.n2Meshes
        : state.activeFloor === 'N3'
        ? storesApi.n3Meshes
        : storesApi.storeMeshes;

    let n3SlabDist = Infinity;
    let n2SlabDist = Infinity;
    if (state.activeFloor === 'ALL' && !state.exploded) {
      const h3 = raycaster.intersectObject(mall.n3Slab, false);
      if (h3.length > 0) n3SlabDist = h3[0].distance;
      const h2 = raycaster.intersectObject(mall.n2Slab, false);
      if (h2.length > 0) n2SlabDist = h2[0].distance;
    }

    const hits = raycaster.intersectObjects(candidates, false);
    for (const h of hits) {
      const id = h.object.userData.storeId;
      const meshFl = h.object.userData.floor;
      if (!id) continue;
      const rec = storesApi.storeMap.get(id);
      if (!rec) continue;
      if (state.activeFloor === 'ALL' && !state.exploded && !rec.store.exterior) {
        if (meshFl === 'N2' && h.distance > n3SlabDist + 0.1) continue;
        if (meshFl === 'PB' && h.distance > Math.min(n3SlabDist, n2SlabDist) + 0.1) continue;
      }
      if (state.matchingIds && !state.matchingIds.has(id)) continue;
      return id;
    }
    return null;
  }

  function positionTooltip(clientX, clientY) {
    const pad = 12;
    const tw = hoverTooltip.offsetWidth || 220;
    const th = hoverTooltip.offsetHeight || 52;
    let x = clientX + 16;
    let y = clientY - th * 0.5;
    if (x + tw + pad > window.innerWidth) x = clientX - tw - 16;
    if (x < pad) x = pad;
    if (y + th + pad > window.innerHeight) y = window.innerHeight - th - pad;
    if (y < pad) y = pad;
    hoverTooltip.style.left = `${x}px`;
    hoverTooltip.style.top = `${y}px`;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    isDraggingCanvas = true;
    clearHoverState();
    renderer.domElement.style.cursor = 'grabbing';
    if (window.innerWidth <= 980 && !sidebarEl.classList.contains('collapsed')) {
      setSidebarCollapsed(true);
    }
  });

  window.addEventListener('pointerup', () => {
    if (isDraggingCanvas) {
      isDraggingCanvas = false;
      renderer.domElement.style.cursor = dragMode === 'pan' ? 'grab' : 'move';
    }
  });

  window.addEventListener('pointercancel', () => {
    if (isDraggingCanvas) {
      isDraggingCanvas = false;
      renderer.domElement.style.cursor = dragMode === 'pan' ? 'grab' : 'move';
    }
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    clearHoverState();
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (e.buttons !== 0 || e.pointerType === 'touch' || isDraggingCanvas || e.target !== renderer.domElement) {
      if (hoverNeedsCheck || !hoverTooltip.classList.contains('hidden')) {
        clearHoverState();
      }
      return;
    }
    pendingHover = { x: e.clientX, y: e.clientY };
    hoverNeedsCheck = true;
  });

  function processPendingHover(nowMs) {
    if (
      !hoverNeedsCheck ||
      !pendingHover ||
      isDraggingCanvas ||
      camTween.active ||
      routeTour.active ||
      activeMoves.size > 0 ||
      heldKeys.size > 0
    ) {
      return;
    }
    if (nowMs - lastHoverCheckMs < 32) return;
    lastHoverCheckMs = nowMs;
    hoverNeedsCheck = false;

    const { x, y } = pendingHover;
    const hitId = hitTest(x, y);
    state.hoveredStoreId = hitId;
    storesApi.setHovered(hitId);

    if (hitId) {
      const s = storesApi.storeMap.get(hitId).store;
      const catColor = MALL_DATA.categories[s.category]?.color || '#48629e';
      renderer.domElement.style.cursor = 'pointer';
      document.getElementById('tt-dot').style.background = catColor;
      document.getElementById('tt-name').textContent = s.name;
      const flLabel = s.threeLevels
        ? '3 Pisos (PB+1N+2N)'
        : s.multiLevel
        ? 'PB + 1N'
        : s.floor === 'N3'
        ? '2N · 3er Piso'
        : s.floor === 'N2'
        ? '1N · 2do Piso'
        : 'PB';
      const locStr = s.officialLocal ? `Local ${s.officialLocal}` : `Ref. ${s.id}`;
      document.getElementById('tt-meta').textContent = `${flLabel} · ${locStr} · ${s.category}`;
      hoverTooltip.classList.remove('hidden');
      positionTooltip(x, y);
    } else {
      renderer.domElement.style.cursor = dragMode === 'pan' ? 'grab' : 'move';
      hoverTooltip.classList.add('hidden');
    }
  }

  renderer.domElement.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (moved > 6 || e.button !== 0) return;
    const hitId = hitTest(e.clientX, e.clientY);
    if (hitId) selectStore(hitId, true);
  });

  // ============================================================================
  // 8. WIRE ALL HUD EVENTS
  // ============================================================================
  document.querySelectorAll('.floor-btn').forEach((btn) => {
    btn.addEventListener('click', () => setFloor(btn.dataset.floor, true));
  });

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS[btn.dataset.preset];
      if (!p) return;
      if (state.isPlan2D) {
        state.isPlan2D = false;
        plan2dBtn.classList.remove('active');
      }
      if (state.exploded) {
        state.exploded = false;
        explodedBtn.classList.remove('active');
      }
      setFloor(p.floor, false);
      document.querySelectorAll('.preset-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      flyTo(p.pos, p.target, 0.58);
    });
  });

  plan2dBtn.addEventListener('click', () => togglePlan2D());
  verifiedOnlyBtn.addEventListener('click', () => {
    state.verifiedOnly = !state.verifiedOnly;
    verifiedOnlyBtn.classList.toggle('active', state.verifiedOnly);
    refreshStoreListUI();
  });

  setOriginBtn.addEventListener('click', () => {
    if (!state.selectedStoreId) return;
    state.customOriginStoreId = state.selectedStoreId;
    populateOrigins();
    const s = storesApi.storeMap.get(state.selectedStoreId).store;
    setOriginBtn.textContent = `✓ Origen: ${s.name.slice(0, 14)}`;
    setTimeout(() => {
      setOriginBtn.textContent = 'Fijar como origen';
    }, 2200);
  });

  explodedBtn.addEventListener('click', () => {
    if (state.isPlan2D) {
      state.isPlan2D = false;
      plan2dBtn.classList.remove('active');
    }
    toggleExploded();
  });
  document.getElementById('theme-btn').addEventListener('click', toggleTheme);

  facadeBtn.addEventListener('click', () => {
    if (state.activeFloor !== 'ALL' || state.exploded) {
      state.exploded = false;
      explodedBtn.classList.remove('active');
      state.showFacade = !state.showFacade;
      setFloor('ALL', false);
      syncFacadeVisibility();
      return;
    }
    state.showFacade = !state.showFacade;
    syncFacadeVisibility();
  });

  labelsBtn.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    labelsBtn.classList.toggle('active', state.showLabels);
    state.labelsDirty = true;
  });

  document.getElementById('compass-btn').addEventListener('click', () => {
    if (state.exploded) {
      state.exploded = false;
      explodedBtn.classList.remove('active');
    }
    setFloor('ALL', true);
  });

  document.getElementById('toggle-sidebar-btn').addEventListener('click', () => setSidebarCollapsed(true));
  reopenBtn.addEventListener('click', () => setSidebarCollapsed(false));
  collapsedFilterPill.addEventListener('click', resetAllFilters);

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    refreshStoreListUI();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    refreshStoreListUI();
    searchInput.focus();
  });

  resetFiltersBtn.addEventListener('click', resetAllFilters);
  document.getElementById('close-detail-btn').addEventListener('click', clearSelection);

  document.getElementById('route-btn').addEventListener('click', () => {
    if (!state.selectedStoreId) return;
    stopRouteTour();
    const store = storesApi.storeMap.get(state.selectedStoreId).store;
    const preferredFloor =
      state.activeFloor === 'N3' || state.activeFloor === 'N2' ? state.activeFloor : null;
    const route = pathfinder.computeRoute(originSelect.value, store, preferredFloor);
    if (!route) return;

    clearActivePresetBtn();
    if (state.isPlan2D) {
      state.isPlan2D = false;
      plan2dBtn.classList.remove('active');
    }
    if (route.changesFloor) {
      toggleExploded(true);
    } else {
      setFloor(route.targetFloor, false);
    }
    pathfinder.routeGroup.visible = true;

    document.getElementById('route-dist').textContent = `~${route.meters} m · ${route.minutes} min caminando`;
    routeStepsList.innerHTML = '';
    for (const stepTxt of route.steps) {
      const li = document.createElement('li');
      li.textContent = stepTxt;
      routeStepsList.appendChild(li);
    }
    routeSummaryEl.classList.remove('hidden');

    const origY =
      route.originFloor === 'N3' ? state.n3TargetY : route.originFloor === 'N2' ? state.n2TargetY : 0;
    const destY =
      route.targetFloor === 'N3' ? state.n3TargetY : route.targetFloor === 'N2' ? state.n2TargetY : 0;
    const midX = (route.origin.x + store.x) * 0.5;
    const midZ = (route.origin.z + store.z) * 0.5;
    const midY = (origY + destY) * 0.5;
    const span = Math.hypot(route.origin.x - store.x, route.origin.z - store.z);
    const camDist = Math.min(205, Math.max(106, span * 1.4 + Math.abs(destY - origY) * 0.9));
    const sidebarShiftX = isDesktopSidebarOpen() ? -camDist * 0.16 : 0;

    flyTo(
      new THREE.Vector3(midX + sidebarShiftX + camDist * 0.25, midY + camDist * 0.72, midZ + camDist * 0.94),
      new THREE.Vector3(midX + sidebarShiftX, midY, midZ),
      0.88
    );
    state.labelsDirty = true;
  });

  tourRouteBtn.addEventListener('click', () => {
    if (!pathfinder.activeRoute || !pathfinder.curve) return;
    if (routeTour.active) {
      stopRouteTour();
      return;
    }
    camTween.active = false;
    routeTour.progress = 0;
    routeTour.duration = Math.max(5.5, Math.min(12.0, pathfinder.activeRoute.meters / 24));
    routeTour.active = true;
    tourRouteBtn.textContent = '⏹ Detener';
    tourRouteBtn.classList.add('active');
  });

  document.getElementById('clear-route-btn').addEventListener('click', () => {
    stopRouteTour();
    pathfinder.clear();
    routeSummaryEl.classList.add('hidden');
    state.labelsDirty = true;
  });

  // ============================================================================
  // 8B. EASY GOOGLE-MAPS NAVIGATION: PAN/ROTATE TOGGLE, D-PAD, WASD & DOUBLE-CLICK
  // ============================================================================
  const modePanBtn = document.getElementById('mode-pan-btn');
  const modeRotBtn = document.getElementById('mode-rot-btn');
  const padResetBtn = document.getElementById('pad-reset-btn');
  const activeMoves = new Set();
  const heldKeys = new Set();

  function setDragMode(mode) {
    const isPan = mode === 'pan';
    dragMode = isPan ? 'pan' : 'rotate';
    modePanBtn.classList.toggle('active', isPan);
    modeRotBtn.classList.toggle('active', !isPan);
    controls.mouseButtons = isPan
      ? { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE }
      : { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
    controls.touches = isPan
      ? { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }
      : { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    renderer.domElement.style.cursor = isPan ? 'grab' : 'move';
  }

  modePanBtn.addEventListener('click', () => setDragMode('pan'));
  modeRotBtn.addEventListener('click', () => setDragMode('rotate'));
  padResetBtn.addEventListener('click', () => {
    if (state.exploded) {
      state.exploded = false;
      explodedBtn.classList.remove('active');
    }
    setFloor('ALL', true);
  });

  function clearAllActiveMoves() {
    activeMoves.clear();
    document.querySelectorAll('#nav-pad [data-move].pressing').forEach((b) => b.classList.remove('pressing'));
  }

  document.querySelectorAll('#nav-pad [data-move]').forEach((btn) => {
    const act = btn.dataset.move;
    const stop = () => {
      activeMoves.delete(act);
      btn.classList.remove('pressing');
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      btn.setPointerCapture?.(e.pointerId);
      camTween.active = false;
      stopRouteTour();
      clearHoverState();
      activeMoves.add(act);
      btn.classList.add('pressing');
    });
    btn.addEventListener('pointerup', stop);
    btn.addEventListener('pointerleave', stop);
    btn.addEventListener('pointercancel', stop);
  });

  window.addEventListener('pointerup', clearAllActiveMoves);
  window.addEventListener('pointercancel', clearAllActiveMoves);

  // Double-click any empty spot on the map to zoom smoothly right onto it!
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dblPt = new THREE.Vector3();
  renderer.domElement.addEventListener('dblclick', (e) => {
    if (hitTest(e.clientX, e.clientY)) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const flY =
      state.activeFloor === 'N3' ? state.n3TargetY : state.activeFloor === 'N2' ? state.n2TargetY : 0;
    floorPlane.constant = -flY;
    if (raycaster.ray.intersectPlane(floorPlane, dblPt)) {
      const tx = Math.max(-165, Math.min(130, dblPt.x));
      const tz = Math.max(-195, Math.min(115, dblPt.z));
      const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
      const nextDist = Math.max(28, offset.length() * 0.56);
      offset.setLength(nextDist);
      flyTo(new THREE.Vector3(tx + offset.x, flY + Math.max(16, offset.y), tz + offset.z), new THREE.Vector3(tx, flY, tz), 0.52);
    }
  });

  const panForward = new THREE.Vector3();
  const panRight = new THREE.Vector3();
  const navOffset = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function clampCameraBounds() {
    const maxY = state.exploded ? 38 : 16;
    const cx = Math.max(-165, Math.min(130, controls.target.x));
    const cz = Math.max(-195, Math.min(115, controls.target.z));
    const cy = Math.max(0, Math.min(maxY, controls.target.y));
    if (cx !== controls.target.x || cz !== controls.target.z || cy !== controls.target.y) {
      camera.position.x += cx - controls.target.x;
      camera.position.z += cz - controls.target.z;
      camera.position.y += cy - controls.target.y;
      controls.target.set(cx, cy, cz);
    }
    if (camera.position.y < controls.target.y + 4.5) {
      camera.position.y = controls.target.y + 4.5;
    }
  }

  function applyContinuousNavigation(dt) {
    let moveFwd = 0;
    let moveRight = 0;
    let zoomDir = 0;
    let rotDir = 0;

    if (activeMoves.has('up') || heldKeys.has('w') || heldKeys.has('arrowup')) moveFwd += 1;
    if (activeMoves.has('down') || heldKeys.has('s') || heldKeys.has('arrowdown')) moveFwd -= 1;
    if (activeMoves.has('right') || heldKeys.has('d') || heldKeys.has('arrowright')) moveRight += 1;
    if (activeMoves.has('left') || heldKeys.has('a') || heldKeys.has('arrowleft')) moveRight -= 1;
    if (activeMoves.has('zoomIn') || heldKeys.has('+') || heldKeys.has('=')) zoomDir += 1;
    if (activeMoves.has('zoomOut') || heldKeys.has('-')) zoomDir -= 1;
    if (activeMoves.has('rotLeft') || heldKeys.has('q')) rotDir += 1;
    if (activeMoves.has('rotRight') || heldKeys.has('r')) rotDir -= 1;

    const anyNav = Boolean(moveFwd || moveRight || zoomDir || rotDir);
    if (anyNav) {
      camTween.active = false;
      stopRouteTour();
      clearHoverState();
      if (state.isPlan2D) {
        state.isPlan2D = false;
        plan2dBtn.classList.remove('active');
      }
      clearActivePresetBtn();
    }

    if (moveFwd || moveRight) {
      camera.getWorldDirection(panForward);
      panForward.y = 0;
      if (panForward.lengthSq() < 1e-4) panForward.set(0, 0, -1);
      panForward.normalize();
      panRight.crossVectors(panForward, upAxis).normalize();
      const speed = Math.max(26, camera.position.distanceTo(controls.target) * 0.72) * dt;
      const dx = (panForward.x * moveFwd + panRight.x * moveRight) * speed;
      const dz = (panForward.z * moveFwd + panRight.z * moveRight) * speed;
      camera.position.x += dx;
      camera.position.z += dz;
      controls.target.x += dx;
      controls.target.z += dz;
      state.labelsDirty = true;
    }

    if (zoomDir) {
      navOffset.subVectors(camera.position, controls.target);
      const scale = zoomDir > 0 ? 1 - 1.35 * dt : 1 + 1.35 * dt;
      const nextLen = Math.max(controls.minDistance, Math.min(controls.maxDistance, navOffset.length() * scale));
      navOffset.setLength(nextLen);
      camera.position.copy(controls.target).add(navOffset);
      state.labelsDirty = true;
    }

    if (rotDir) {
      navOffset.subVectors(camera.position, controls.target);
      navOffset.applyAxisAngle(upAxis, rotDir * 1.1 * dt);
      camera.position.copy(controls.target).add(navOffset);
      state.labelsDirty = true;
    }

    if (anyNav) {
      syncControlsNoDamping();
    }
  }

  window.addEventListener('keyup', (e) => {
    heldKeys.delete(e.key.toLowerCase());
  });
  window.addEventListener('blur', () => {
    heldKeys.clear();
    clearAllActiveMoves();
    isDraggingCanvas = false;
  });

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }
    const lk = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'q', 'r', '+', '=', '-', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(lk)) {
      if (lk.startsWith('arrow')) e.preventDefault();
      heldKeys.add(lk);
      return;
    }
    if (e.key === 'Escape') {
      stopRouteTour();
      clearSelection();
    } else if (e.key === '/') {
      e.preventDefault();
      if (sidebarEl.classList.contains('collapsed')) setSidebarCollapsed(false);
      searchInput.focus();
    } else if (e.key === 'p' || e.key === 'P') {
      togglePlan2D();
    } else if (e.key === 'e' || e.key === 'E') {
      toggleExploded();
    } else if (e.key === '0') setFloor('ALL', true);
    else if (e.key === '1') setFloor('PB', true);
    else if (e.key === '2') setFloor('N2', true);
    else if (e.key === '3') setFloor('N3', true);
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    uiRectsDirty = true;
    state.labelsDirty = true;
  });

  // ============================================================================
  // 9. INITIALIZE & THROTTLED ANIMATION LOOP
  // ============================================================================
  buildCategoryChips();
  populateOrigins();
  createFloatingLabels();
  if (window.innerWidth <= 980) setSidebarCollapsed(true);
  refreshStoreListUI();
  syncFacadeVisibility();

  const clock = new THREE.Clock();
  const prevCamPos = new THREE.Vector3(Infinity, Infinity, Infinity);
  const prevTarget = new THREE.Vector3(Infinity, Infinity, Infinity);
  let lastAzDeg = null;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    const yLerp = Math.min(1, dt * 7);
    const n3Delta = state.n3TargetY - mall.n3Group.position.y;
    const n2Delta = state.n2TargetY - mall.n2Group.position.y;
    const pbDelta = state.pbTargetY - mall.pbGroup.position.y;

    let levelsMoving = false;
    if (Math.abs(n3Delta) > 0.005) {
      mall.n3Group.position.y += n3Delta * yLerp;
      levelsMoving = true;
    } else {
      mall.n3Group.position.y = state.n3TargetY;
    }
    if (Math.abs(n2Delta) > 0.005) {
      mall.n2Group.position.y += n2Delta * yLerp;
      levelsMoving = true;
    } else {
      mall.n2Group.position.y = state.n2TargetY;
    }
    if (Math.abs(pbDelta) > 0.005) {
      mall.pbGroup.position.y += pbDelta * yLerp;
      levelsMoving = true;
    } else {
      mall.pbGroup.position.y = state.pbTargetY;
    }

    const atriumY = mall.n3Group.position.y + 4.8;
    atriumLight1.position.y = atriumY;
    atriumLight2.position.y = atriumY;
    atriumLight3.position.y = atriumY;

    if (camTween.active) {
      camTween.progress += dt / camTween.duration;
      const t = Math.min(1, camTween.progress);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
      controls.target.lerpVectors(camTween.startTarget, camTween.endTarget, ease);
      camera.lookAt(controls.target);
      if (t >= 1) {
        camTween.active = false;
        syncControlsNoDamping();
      }
    } else if (routeTour.active && pathfinder.activeRoute) {
      routeTour.progress += dt / routeTour.duration;
      const t = Math.min(1, routeTour.progress);
      const tLook = Math.min(1, t + 0.08);
      if (pathfinder.samplePoint(t, routeTour.pt) && pathfinder.samplePoint(tLook, routeTour.lookPt)) {
        const followPos = new THREE.Vector3(
          routeTour.pt.x + 22,
          routeTour.pt.y + 30,
          routeTour.pt.z + 36
        );
        camera.position.lerp(followPos, Math.min(1, dt * 4.5));
        controls.target.lerp(routeTour.lookPt, Math.min(1, dt * 6.0));
        camera.lookAt(controls.target);
      }
      if (t >= 1) stopRouteTour();
    } else {
      applyContinuousNavigation(dt);
      controls.update();
      clampCameraBounds();
    }

    processPendingHover(performance.now());

    env.update(elapsed);
    mall.update(elapsed);
    storesApi.update(elapsed, dt);
    livingWorld.update(elapsed, dt);
    pathfinder.update(elapsed, mall.n2Group.position.y, mall.n3Group.position.y, !levelsMoving);

    renderer.render(scene, camera);

    const camMoved =
      prevCamPos.distanceToSquared(camera.position) > 1e-4 ||
      prevTarget.distanceToSquared(controls.target) > 1e-4;
    if (camMoved || levelsMoving || state.labelsDirty) {
      prevCamPos.copy(camera.position);
      prevTarget.copy(controls.target);
      state.labelsDirty = false;

      const azDeg = Math.round(
        (Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z) * 180) / Math.PI
      );
      if (azDeg !== lastAzDeg) {
        lastAzDeg = azDeg;
        compassNeedle.style.transform = `rotate(${azDeg}deg)`;
      }
      updateAnchorLabelVisibility();
    }
  }

  animate();
}

initApp();
