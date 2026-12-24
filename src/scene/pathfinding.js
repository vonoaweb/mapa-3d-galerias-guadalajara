import * as THREE from 'three';

const FLOOR_INDEX = { PB: 0, N2: 1, N3: 2 };

/**
 * 3-Level Indoor Dijkstra Pathfinder (PB <-> N2 <-> N3) + leak-free 3D route ribbon (v5)
 */
export class MallPathfinder {
  constructor(mallData, scene) {
    this.mallData = mallData;
    this.nodes = new Map(mallData.navNodes.map((n) => [n.id, n]));
    this.adj = new Map();
    for (const n of mallData.navNodes) this.adj.set(n.id, []);
    for (const [a, b] of mallData.navEdges) {
      const na = this.nodes.get(a);
      const nb = this.nodes.get(b);
      if (!na || !nb) continue;
      const dist =
        na.floor === nb.floor ? Math.hypot(na.x - nb.x, na.z - nb.z) : 18;
      this.adj.get(a).push({ id: b, cost: dist });
      this.adj.get(b).push({ id: a, cost: dist });
    }

    this.routeGroup = new THREE.Group();
    this.routeGroup.name = 'ActiveRoute';
    scene.add(this.routeGroup);

    this._beadGeo = new THREE.SphereGeometry(0.52, 12, 12);
    this._beadMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this._glowMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    this._coreMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.85,
      roughness: 0.25,
    });

    this._originPin = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.85, 28),
      new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.3;
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.6 })
    );
    dot.position.y = 0.78;
    this._originPin.add(ring, dot);

    this._tubeMeshes = [];
    this.pulseBeads = [];
    this.activeRoute = null;
    this.curve = null;
    this.n2Elevation = 6.2;
    this.n3Elevation = 12.4;
    this._tmpVec = new THREE.Vector3();
  }

  getEntrances() {
    return Array.from(this.nodes.values()).filter((n) => n.type === 'entrance');
  }

  findBestAccessNode(floor, frontPt, targetStore) {
    const obstacles = this.mallData.stores.filter(
      (u) =>
        u.id !== targetStore.id &&
        u.priority !== 4 &&
        (u.floors ? u.floors.includes(floor) : u.floor === floor)
    );

    let bestClear = null;
    let bestClearDist = Infinity;
    let bestAny = null;
    let bestAnyDist = Infinity;

    for (const n of this.nodes.values()) {
      if (n.floor !== floor) continue;
      const d = Math.hypot(n.x - frontPt.x, n.z - frontPt.z);
      if (d < bestAnyDist) {
        bestAnyDist = d;
        bestAny = n;
      }
      if (d < bestClearDist && !segmentHitsAnyStore(n.x, n.z, frontPt.x, frontPt.z, obstacles)) {
        bestClearDist = d;
        bestClear = n;
      }
    }
    return bestClear || bestAny;
  }

  computeRoute(originSpec, store, preferredFloor = null) {
    let start = null;
    let originPoint = null;
    let originLabel = '';
    let originFloor = 'PB';

    if (typeof originSpec === 'string' && originSpec.startsWith('store:')) {
      const originStoreId = originSpec.slice(6);
      const originStore = this.mallData.stores.find((s) => s.id === originStoreId);
      if (!originStore || originStore.id === store.id) return null;
      originFloor = originStore.floor;
      originPoint = getStoreFrontPoint(originStore, originFloor);
      start = this.findBestAccessNode(originFloor, originPoint, originStore);
      originLabel = originStore.officialLocal
        ? `${originStore.name} (Loc. ${originStore.officialLocal})`
        : originStore.name;
    } else {
      start = this.nodes.get(originSpec);
      if (start) {
        originFloor = start.floor;
        originLabel = start.label || 'Ingreso';
      }
    }

    const floors = store.floors?.length ? store.floors : [store.floor];
    const targetFloor =
      preferredFloor && floors.includes(preferredFloor)
        ? preferredFloor
        : floors.includes(originFloor)
        ? originFloor
        : store.floor;
    const approach = getStoreFrontPoint(store, targetFloor);
    const endNode = this.findBestAccessNode(targetFloor, approach, store);
    if (!start || !endNode) return null;

    const dist = new Map();
    const prev = new Map();
    const unvisited = new Set(this.nodes.keys());
    for (const k of unvisited) dist.set(k, Infinity);
    dist.set(start.id, 0);

    while (unvisited.size > 0) {
      let u = null;
      let minD = Infinity;
      for (const id of unvisited) {
        const d = dist.get(id);
        if (d < minD) {
          minD = d;
          u = id;
        }
      }
      if (!u || minD === Infinity) break;
      unvisited.delete(u);
      if (u === endNode.id) break;

      for (const edge of this.adj.get(u)) {
        if (!unvisited.has(edge.id)) continue;
        const alt = minD + edge.cost;
        if (alt < dist.get(edge.id)) {
          dist.set(edge.id, alt);
          prev.set(edge.id, u);
        }
      }
    }

    const pathNodes = [];
    let cur = endNode.id;
    while (cur) {
      pathNodes.unshift(this.nodes.get(cur));
      cur = prev.get(cur);
    }
    if (pathNodes[0]?.id !== start.id) return null;

    const waypoints = [];
    if (originPoint) {
      waypoints.push({
        x: originPoint.x,
        z: originPoint.z,
        floor: originFloor,
        type: 'origin_store',
        label: originLabel,
      });
    }

    let floorTransitions = 0;
    let escalatorUsed = null;
    let directionUp = true;
    for (let i = 0; i < pathNodes.length; i++) {
      const n = pathNodes[i];
      const next = pathNodes[i + 1];
      if (next && n.floor !== next.floor && n.type === 'escalator' && next.type === 'escalator') {
        const goingUp = FLOOR_INDEX[next.floor] > FLOOR_INDEX[n.floor];
        directionUp = goingUp;
        floorTransitions++;
        escalatorUsed = n.label || next.label || 'Escaleras eléctricas';
        waypoints.push({
          x: n.x + (goingUp ? -4.0 : 4.0),
          z: n.z,
          floor: n.floor,
          type: 'escalator',
          label: n.label,
        });
        waypoints.push({
          x: next.x + (goingUp ? 4.0 : -4.0),
          z: next.z,
          floor: next.floor,
          type: 'escalator',
          label: next.label,
        });
        const afterNext = pathNodes[i + 2];
        if (afterNext && afterNext.floor !== next.floor && afterNext.type === 'escalator') {
          continue;
        }
        i++;
      } else {
        waypoints.push({
          x: n.x,
          z: n.z,
          floor: n.floor,
          type: n.type,
          label: n.label || null,
        });
      }
    }
    waypoints.push({ x: approach.x, z: approach.z, floor: targetFloor, type: 'dest', label: store.name });

    let totalUnits = 0;
    for (let i = 1; i < waypoints.length; i++) {
      const a = waypoints[i - 1];
      const b = waypoints[i];
      if (a.floor !== b.floor) totalUnits += 12;
      else totalUnits += Math.hypot(b.x - a.x, b.z - a.z);
    }
    const meters = Math.max(15, Math.round(totalUnits * 2));
    const minutes = Math.max(1, Math.round(meters / 65));

    const floorName = (fl) =>
      fl === 'N3' ? '2N (3er Piso)' : fl === 'N2' ? '1N (2do Piso)' : 'PB (Planta Baja)';
    const destLabel = store.officialLocal ? `${store.name} (Loc. ${store.officialLocal})` : store.name;
    const steps = [`Inicio: ${originLabel} · ${floorName(originFloor)}`];
    if (originFloor !== targetFloor) {
      const verb = directionUp ? 'Sube' : 'Baja';
      const levelsTxt = floorTransitions >= 2 ? '2 niveles' : '1 nivel';
      steps.push(`${verb} ${levelsTxt} por ${escalatorUsed || 'escaleras eléctricas'} hacia ${floorName(targetFloor)}`);
    } else {
      steps.push(`Avanza por pasillo interior en ${floorName(targetFloor)}`);
    }
    steps.push(`Destino: ${destLabel} · ${store.zone}`);

    this.activeRoute = {
      origin: originPoint ? { ...originPoint, floor: originFloor, label: originLabel } : start,
      store,
      originFloor,
      targetFloor,
      waypoints,
      meters,
      minutes,
      escalatorUsed,
      floorTransitions,
      directionUp,
      steps,
      changesFloor: originFloor !== targetFloor,
      usesUpperFloors: waypoints.some((w) => w.floor === 'N2' || w.floor === 'N3'),
    };

    this.rebuildGeometry(this.n2Elevation, this.n3Elevation);
    return this.activeRoute;
  }

  samplePoint(t, targetVec) {
    if (!this.curve) return false;
    this.curve.getPointAt(Math.max(0, Math.min(1, t)), targetVec);
    return true;
  }

  _disposeTubes() {
    for (const m of this._tubeMeshes) {
      this.routeGroup.remove(m);
      m.geometry.dispose();
    }
    this._tubeMeshes = [];
    for (const b of this.pulseBeads) this.routeGroup.remove(b);
    this.pulseBeads = [];
    if (this._originPin.parent === this.routeGroup) {
      this.routeGroup.remove(this._originPin);
    }
  }

  clear() {
    this.activeRoute = null;
    this.curve = null;
    this._disposeTubes();
  }

  rebuildGeometry(n2Y, n3Y) {
    this.n2Elevation = n2Y;
    this.n3Elevation = n3Y;
    if (!this.activeRoute) return;

    this._disposeTubes();

    const yForFloor = (fl) => (fl === 'N3' ? n3Y : fl === 'N2' ? n2Y : 0) + 0.72;
    const pts = this.activeRoute.waypoints.map((w) => new THREE.Vector3(w.x, yForFloor(w.floor), w.z));
    if (pts.length < 2) return;

    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.08);
    this.curve = curve;

    const segs = Math.min(200, Math.max(52, pts.length * 12));
    const glowMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, segs, 0.7, 10, false),
      this._glowMat
    );
    const coreMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, segs, 0.3, 10, false),
      this._coreMat
    );
    this.routeGroup.add(glowMesh, coreMesh);
    this._tubeMeshes.push(glowMesh, coreMesh);

    const count = Math.min(18, Math.max(6, Math.round(curve.getLength() / 14)));
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this._beadGeo, this._beadMat);
      m.userData.offset = i / count;
      this.routeGroup.add(m);
      this.pulseBeads.push(m);
    }

    this._originPin.position.copy(pts[0]);
    this.routeGroup.add(this._originPin);
  }

  update(elapsed, currentN2Y, currentN3Y, settled = false) {
    if (!this.activeRoute) return;
    if (this.activeRoute.usesUpperFloors) {
      const delta =
        Math.abs(currentN2Y - this.n2Elevation) + Math.abs(currentN3Y - this.n3Elevation);
      if (delta > 0.6 || (settled && delta > 0.03)) {
        this.rebuildGeometry(currentN2Y, currentN3Y);
      }
    }
    if (!this.curve) return;
    const speed = 0.13;
    for (const bead of this.pulseBeads) {
      const t = (elapsed * speed + bead.userData.offset) % 1;
      this.curve.getPointAt(t, this._tmpVec);
      bead.position.set(this._tmpVec.x, this._tmpVec.y + 0.15, this._tmpVec.z);
    }
  }
}

function getStoreFrontPoint(store, floor = null) {
  const flSpec = floor && store.polyByFloor?.[floor] ? store.polyByFloor[floor] : store;
  if (typeof flSpec.entryX === 'number' && typeof flSpec.entryZ === 'number') {
    return { x: flSpec.entryX, z: flSpec.entryZ };
  }
  const pad = 1.6;
  if (flSpec.facing === 'N') return { x: flSpec.x, z: flSpec.z - flSpec.d * 0.5 - pad };
  if (flSpec.facing === 'S') return { x: flSpec.x, z: flSpec.z + flSpec.d * 0.5 + pad };
  if (flSpec.facing === 'W') return { x: flSpec.x - flSpec.w * 0.5 - pad, z: flSpec.z };
  if (flSpec.facing === 'E') return { x: flSpec.x + flSpec.w * 0.5 + pad, z: flSpec.z };
  return { x: flSpec.x, z: flSpec.z + flSpec.d * 0.5 + pad };
}

function segmentHitsAnyStore(x1, z1, x2, z2, stores) {
  for (const u of stores) {
    const xmin = u.x - u.w * 0.5 + 0.2;
    const xmax = u.x + u.w * 0.5 - 0.2;
    const zmin = u.z - u.d * 0.5 + 0.2;
    const zmax = u.z + u.d * 0.5 - 0.2;
    let t0 = 0;
    let t1 = 1;
    const dx = x2 - x1;
    const dz = z2 - z1;
    const checks = [
      [-dx, x1 - xmin],
      [dx, xmax - x1],
      [-dz, z1 - zmin],
      [dz, zmax - z1],
    ];
    let hit = true;
    for (const [p, q] of checks) {
      if (Math.abs(p) < 1e-8) {
        if (q < 0) {
          hit = false;
          break;
        }
      } else {
        const r = q / p;
        if (p < 0) {
          if (r > t1) { hit = false; break; }
          if (r > t0) t0 = r;
        } else {
          if (r < t0) { hit = false; break; }
          if (r < t1) t1 = r;
        }
      }
    }
    if (hit && t0 <= t1) return true;
  }
  return false;
}
