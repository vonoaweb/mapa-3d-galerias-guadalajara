import * as THREE from 'three';

/**
 * Living World Layer (v12) — 60 FPS GPU-instanced ambient motion:
 * 1) ~52 live cars & SUVs circulating smoothly along real Zapopan avenues +
 *    Camino Suburbia <-> Galerías <-> Glorieta Fuente <-> Av. Rafael Sanzio (with day/night headlights & taillights!)
 * 2) ~105 live shoppers walking continuously across real PB, 1N & 2N indoor corridor graphs
 *    (mounted directly inside pbGroup / n2Group / n3Group so they sync automatically with floor switches & explode!)
 * 3) ~24 live parabolic fountain water droplets over the iconic NE Circular Fountain Plaza!
 */
export function buildLivingWorld(scene, mallData, { pbGroup, n2Group, n3Group }) {
  const dummy = new THREE.Object3D();
  const trafficGroup = new THREE.Group();
  trafficGroup.name = 'Living_Traffic';
  scene.add(trafficGroup);

  // =========================================================================
  // 1. LIVE ANIMATED TRAFFIC (AVENUES + CAMINO SUBURBIA/GALERÍAS + ROUNDABOUT)
  // =========================================================================
  function buildPathTable(pts, closed = true) {
    const segs = [];
    let total = 0;
    const count = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < count; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      if (len < 0.01) continue;
      segs.push({ ax: a[0], az: a[1], bx: b[0], bz: b[1], len, start: total, yaw: Math.atan2(dx, dz) });
      total += len;
    }
    return { segs, total, closed };
  }

  function samplePath(path, dist) {
    const d = ((dist % path.total) + path.total) % path.total;
    for (let i = 0; i < path.segs.length; i++) {
      const s = path.segs[i];
      if (d <= s.start + s.len || i === path.segs.length - 1) {
        const t = Math.max(0, Math.min(1, (d - s.start) / s.len));
        return {
          x: s.ax + (s.bx - s.ax) * t,
          z: s.az + (s.bz - s.az) * t,
          yaw: s.yaw,
        };
      }
    }
    return { x: 0, z: 0, yaw: 0 };
  }

  // Construct exact real roundabout arc around NE Circular Fountain (32.15, -40.93)
  const fcx = 32.15;
  const fcz = -40.93;
  const roundaboutLoop = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    roundaboutLoop.push([fcx + Math.cos(a) * 9.8, fcz + Math.sin(a) * 12.1]);
  }

  // Full Suburbia <-> Galerías <-> Estac. Norte <-> Roundabout <-> Sanzio loop (counter-clockwise / right-hand lanes)
  const suburbiaLoop = [
    [-148.5, -38.2],
    [-60.8,  -38.2],
    [-60.8,  -93.8],
    [ 34.4,  -93.8],
    [ 34.4,  -53.5],
    [ 40.5,  -47.5],
    [ 41.8,  -38.6],
    [ 91.5,  -38.6],
  ];
  const suburbiaReturn = [
    [ 91.5,  -43.2],
    [ 41.8,  -43.2],
    [ 34.4,  -50.8],
    [ 29.8,  -54.0],
    [ 29.8,  -89.2],
    [-56.2,  -89.2],
    [-56.2,  -42.8],
    [-148.5, -42.8],
  ];

  const lanes = [
    // Av. Rafael Sanzio (Northbound & Southbound)
    { path: buildPathTable([[102.2, 152], [102.2, -215]], false), count: 10, speed: 13.5 },
    { path: buildPathTable([[93.8, -215], [93.8, 152]], false),   count: 10, speed: 12.8 },
    // Av. Ignacio L. Vallarta (Eastbound & Westbound)
    { path: buildPathTable([[-225, -216.5], [205, -216.5]], false), count: 5, speed: 16.0 },
    { path: buildPathTable([[205, -227.5], [-225, -227.5]], false), count: 5, speed: 15.2 },
    // C. Claude Debussy (South border)
    { path: buildPathTable([[-135, 98.4], [91, 98.4]], false),   count: 3, speed: 9.2 },
    { path: buildPathTable([[91, 103.6], [-135, 103.6]], false), count: 3, speed: 9.0 },
    // C. Toulouse Lautrec / Av. Tchaikovsky (West border)
    { path: buildPathTable([[-157, -212], [-146.5, -18.8], [-135, 138]], false), count: 3, speed: 10.5 },
    { path: buildPathTable([[-139.2, 138], [-150.5, -18.8], [-162, -212]], false), count: 2, speed: 10.2 },
    // REAL INTERNAL ROAD: Camino Suburbia <-> Galerías <-> Glorieta Fuente <-> Av. Sanzio
    { path: buildPathTable(suburbiaLoop, false),   count: 4, speed: 7.4 },
    { path: buildPathTable(suburbiaReturn, false), count: 4, speed: 7.2 },
    // Cars circling the NE Circular Fountain Roundabout!
    { path: buildPathTable(roundaboutLoop, true),  count: 3, speed: 5.4 },
  ];

  const cars = [];
  lanes.forEach((lane, lIdx) => {
    for (let i = 0; i < lane.count; i++) {
      cars.push({
        path: lane.path,
        dist: (i / lane.count) * lane.path.total + (lIdx * 7.3) % Math.max(1, lane.path.total * 0.2),
        speed: lane.speed * (0.9 + ((i * 19 + lIdx * 11) % 10) * 0.022),
      });
    }
  });

  const carBodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.34 });
  const carGlassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.14, metalness: 0.58 });
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xfff9db,
    emissive: 0xfff3b0,
    emissiveIntensity: 0.32,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 0.45,
  });

  const bodyInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 0.52, 3.15), carBodyMat, cars.length);
  const cabinInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.26, 0.44, 1.55), carGlassMat, cars.length);
  const headInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.2, 0.16, 0.12), headMat, cars.length);
  const tailInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.2, 0.16, 0.12), tailMat, cars.length);
  bodyInst.frustumCulled = false;
  cabinInst.frustumCulled = false;
  headInst.frustumCulled = false;
  tailInst.frustumCulled = false;
  bodyInst.castShadow = true;

  const palette = [
    new THREE.Color('#f8fafc'),
    new THREE.Color('#cbd5e1'),
    new THREE.Color('#3b82f6'),
    new THREE.Color('#ef4444'),
    new THREE.Color('#1e293b'),
    new THREE.Color('#f59e0b'),
    new THREE.Color('#10b981'),
    new THREE.Color('#64748b'),
    new THREE.Color('#e2e8f0'),
    new THREE.Color('#b0415c'),
  ];
  cars.forEach((_, i) => bodyInst.setColorAt(i, palette[i % palette.length]));
  bodyInst.instanceColor.needsUpdate = true;
  trafficGroup.add(bodyInst, cabinInst, headInst, tailInst);

  // =========================================================================
  // 2. LIVE ANIMATED MALL VISITORS WALKING REAL PB / 1N / 2N CORRIDORS!
  // =========================================================================
  const nodesById = new Map(mallData.navNodes.map((n) => [n.id, n]));
  const adjByFloor = { PB: new Map(), N2: new Map(), N3: new Map() };
  for (const n of mallData.navNodes) {
    if (adjByFloor[n.floor]) adjByFloor[n.floor].set(n.id, []);
  }
  for (const [a, b] of mallData.navEdges) {
    const na = nodesById.get(a);
    const nb = nodesById.get(b);
    if (!na || !nb || na.floor !== nb.floor) continue;
    adjByFloor[na.floor].get(a).push(b);
    adjByFloor[nb.floor].get(b).push(a);
  }

  const shirtColors = [
    '#b0415c', '#2563eb', '#0d9488', '#d97706', '#7c3aed',
    '#e11d48', '#475569', '#059669', '#ea580c', '#334155',
    '#db2777', '#0284c7', '#ca8a04', '#4f46e5',
  ].map((c) => new THREE.Color(c));
  const skinColors = ['#f1c27d', '#e0ac69', '#c68642', '#ffdbac', '#8d5524'].map((c) => new THREE.Color(c));

  const bodyGeo = new THREE.CylinderGeometry(0.18, 0.24, 0.96, 8);
  const headGeo = new THREE.SphereGeometry(0.19, 8, 8);
  const personBodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
  const personHeadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.58 });

  function buildFloorShoppers(floorId, parentGroup, count) {
    const adj = adjByFloor[floorId];
    const edgePairs = [];
    for (const [u, nbrs] of adj.entries()) {
      for (const v of nbrs) edgePairs.push([u, v]);
    }
    if (edgePairs.length === 0) return null;

    const walkers = [];
    for (let i = 0; i < count; i++) {
      const [fromId, toId] = edgePairs[(i * 7 + (floorId === 'N2' ? 3 : floorId === 'N3' ? 5 : 0)) % edgePairs.length];
      walkers.push({
        fromId,
        toId,
        t: (i * 0.37) % 1.0,
        speed: 2.1 + ((i * 13) % 9) * 0.16,
        laneOff: (i % 2 === 0 ? 1 : -1) * (0.45 + ((i * 5) % 4) * 0.16),
        phase: i * 1.17,
      });
    }

    const pBody = new THREE.InstancedMesh(bodyGeo, personBodyMat, count);
    const pHead = new THREE.InstancedMesh(headGeo, personHeadMat, count);
    pBody.frustumCulled = false;
    pHead.frustumCulled = false;
    walkers.forEach((_, i) => {
      pBody.setColorAt(i, shirtColors[(i * 3 + floorId.length) % shirtColors.length]);
      pHead.setColorAt(i, skinColors[i % skinColors.length]);
    });
    pBody.instanceColor.needsUpdate = true;
    pHead.instanceColor.needsUpdate = true;

    const g = new THREE.Group();
    g.name = `Living_Shoppers_${floorId}`;
    g.add(pBody, pHead);
    parentGroup.add(g);
    return { floorId, adj, walkers, pBody, pHead };
  }

  const shopperSystems = [
    buildFloorShoppers('PB', pbGroup, 36),
    buildFloorShoppers('N2', n2Group, 35),
    buildFloorShoppers('N3', n3Group, 34),
  ].filter(Boolean);

  // =========================================================================
  // 3. LIVE PARABOLIC WATER SPRAY DROPLETS AT NE CIRCULAR FOUNTAIN
  // =========================================================================
  const dropCount = 24;
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78 });
  const dropInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 6, 6), dropMat, dropCount);
  dropInst.frustumCulled = false;
  trafficGroup.add(dropInst);
  const drops = [];
  for (let i = 0; i < dropCount; i++) {
    drops.push({
      angle: (i / dropCount) * Math.PI * 2,
      speed: 0.65 + (i % 4) * 0.12,
      phase: (i * 0.29) % 1.0,
      maxR: 2.2 + (i % 3) * 1.25,
      maxH: 3.1 + (i % 4) * 0.65,
    });
  }

  let motionEnabled = true;

  function stepCars(dt) {
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (motionEnabled) c.dist += c.speed * dt;
      const p = samplePath(c.path, c.dist);
      const sy = Math.sin(p.yaw);
      const cy = Math.cos(p.yaw);

      dummy.position.set(p.x, 0.34, p.z);
      dummy.rotation.set(0, p.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bodyInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x - sy * 0.12, 0.76, p.z - cy * 0.12);
      dummy.updateMatrix();
      cabinInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x + sy * 1.56, 0.36, p.z + cy * 1.56);
      dummy.updateMatrix();
      headInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x - sy * 1.56, 0.36, p.z - cy * 1.56);
      dummy.updateMatrix();
      tailInst.setMatrixAt(i, dummy.matrix);
    }
    bodyInst.instanceMatrix.needsUpdate = true;
    cabinInst.instanceMatrix.needsUpdate = true;
    headInst.instanceMatrix.needsUpdate = true;
    tailInst.instanceMatrix.needsUpdate = true;
  }

  function stepShoppers(elapsed, dt) {
    for (const sys of shopperSystems) {
      for (let i = 0; i < sys.walkers.length; i++) {
        const w = sys.walkers[i];
        let a = nodesById.get(w.fromId);
        let b = nodesById.get(w.toId);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.max(0.5, Math.hypot(dx, dz));

        if (motionEnabled) {
          w.t += (w.speed * dt) / len;
          if (w.t >= 1.0) {
            w.t -= 1.0;
            const prevFrom = w.fromId;
            w.fromId = w.toId;
            const nbrs = sys.adj.get(w.fromId) || [];
            const forward = nbrs.filter((id) => id !== prevFrom);
            const pool = forward.length > 0 ? forward : nbrs;
            if (pool.length > 0) {
              w.toId = pool[(Math.floor(elapsed * 7 + i * 11) >>> 0) % pool.length];
            }
            a = nodesById.get(w.fromId);
            b = nodesById.get(w.toId);
          }
        }
        const sdx = b.x - a.x;
        const sdz = b.z - a.z;
        const slen = Math.max(0.5, Math.hypot(sdx, sdz));
        const nx = -sdz / slen;
        const nz = sdx / slen;
        const px = a.x + sdx * w.t + nx * w.laneOff;
        const pz = a.z + sdz * w.t + nz * w.laneOff;
        const bob = motionEnabled ? Math.abs(Math.sin(elapsed * 7.2 + w.phase)) * 0.14 : 0;

        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(px, 0.52 + bob, pz);
        dummy.updateMatrix();
        sys.pBody.setMatrixAt(i, dummy.matrix);

        dummy.position.set(px, 1.18 + bob, pz);
        dummy.updateMatrix();
        sys.pHead.setMatrixAt(i, dummy.matrix);
      }
      sys.pBody.instanceMatrix.needsUpdate = true;
      sys.pHead.instanceMatrix.needsUpdate = true;
    }
  }

  function stepDrops(elapsed) {
    for (let i = 0; i < drops.length; i++) {
      const dr = drops[i];
      const u = (elapsed * dr.speed + dr.phase) % 1.0;
      const r = u * dr.maxR;
      const y = 0.75 + 4 * dr.maxH * u * (1 - u);
      dummy.position.set(fcx + Math.cos(dr.angle) * r, y, fcz + Math.sin(dr.angle) * r * 1.24);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.65 + (1 - Math.abs(u - 0.5) * 2) * 0.55);
      dummy.updateMatrix();
      dropInst.setMatrixAt(i, dummy.matrix);
    }
    dropInst.instanceMatrix.needsUpdate = true;
  }

  // Initial pose so frame 0 is already alive & populated
  stepCars(0);
  stepShoppers(0, 0);
  stepDrops(0);

  return {
    update(elapsed, dt) {
      stepCars(dt);
      stepShoppers(elapsed, dt);
      if (motionEnabled) stepDrops(elapsed);
    },
    setTheme(isNight) {
      headMat.emissiveIntensity = isNight ? 3.2 : 0.32;
      tailMat.emissiveIntensity = isNight ? 2.8 : 0.45;
      carBodyMat.roughness = isNight ? 0.24 : 0.3;
      dropMat.opacity = isNight ? 0.52 : 0.78;
    },
    setMotionEnabled(enabled) {
      motionEnabled = Boolean(enabled);
    },
  };
}
