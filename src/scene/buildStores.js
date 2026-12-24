import * as THREE from 'three';
import {
  createStorefrontTexture,
  createUnitRoofTexture,
  createFasciaSignTexture,
} from './textures.js';

const WHITE = new THREE.Color('#ffffff');
const BLACK = new THREE.Color('#000000');

/**
 * Exact Extruded Polygon Geometry builder for real official SVG store footprints (v11):
 * - Builds exact THREE.Shape from relative [dx, dz] vertices (converted via (dx, -dz) + rotateX(-PI/2))
 * - Normalizes top-cap UVs cleanly into [0..1] across bounding box so rooftop names & local codes
 *   map 100% upright, crisp, and aspect-true onto curved, radial, L-shaped, and rectangular units!
 */
function buildExtrudedStoreGeometry(polyPts, h, w, d) {
  if (!polyPts || polyPts.length < 3) {
    const fallback = new THREE.BoxGeometry(w, h, d);
    fallback.translate(0, h * 0.5, 0);
    return { geo: fallback, isExtruded: false };
  }

  // Ensure positive (CCW) signed area in shape (sx = dx, sy = -dz) space for outward normals!
  const pts2d = polyPts.map(([dx, dz]) => [dx, -dz]);
  let signedArea = 0;
  for (let i = 0; i < pts2d.length; i++) {
    const [x1, y1] = pts2d[i];
    const [x2, y2] = pts2d[(i + 1) % pts2d.length];
    signedArea += x1 * y2 - x2 * y1;
  }
  if (signedArea < 0) pts2d.reverse();

  const shape = new THREE.Shape();
  shape.moveTo(pts2d[0][0], pts2d[0][1]);
  for (let i = 1; i < pts2d.length; i++) {
    shape.lineTo(pts2d[i][0], pts2d[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: false,
    curveSegments: 1,
  });
  // Map (sx, sy, sz) = (dx, -dz, t in [0..h]) -> (dx, t, +dz)
  geo.rotateX(-Math.PI / 2);

  // Normalize top & bottom cap UVs to [0..1] across store bounding box (minX..maxX, minZ..maxZ)
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const spanX = Math.max(0.01, bb.max.x - bb.min.x);
  const spanZ = Math.max(0.01, bb.max.z - bb.min.z);
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const ny = norm ? norm.getY(i) : 0;
    if (Math.abs(ny) > 0.5) {
      // Cap face (roof or bottom): upright north-top, east-right UV mapping!
      const u = (pos.getX(i) - bb.min.x) / spanX;
      const v = 1.0 - (pos.getZ(i) - bb.min.z) / spanZ;
      uv.setXY(i, u, v);
    } else {
      // Perimeter wall face: tile cleanly vertically
      const u = ((pos.getX(i) + pos.getZ(i)) * 0.14) % 1;
      const v = pos.getY(i) / Math.max(0.5, h);
      uv.setXY(i, u, v);
    }
  }
  uv.needsUpdate = true;
  return { geo, isExtruded: true };
}

/**
 * 3-Level WebGL-optimized 3D retail modules for all 202 official Galerías Guadalajara stores (v11):
 * - Renders EXACT extruded architectural polygons straight from the official galeriasgdl.mx SVG!
 * - Supports per-floor polygon variation (`polyByFloor`) for 2- & 3-level flagships
 *   (Liverpool, Sears, Zara, H&M)!
 * - OPAQUE BY DEFAULT, lazy Night textures, zero shader thrash, synced 3D selection pin!
 */
export function buildStores(mallData, pbGroup, n2Group, n3Group) {
  const floorGroupMap = { PB: pbGroup, N2: n2Group, N3: n3Group };
  const storeMeshes = [];
  const pbMeshes = [];
  const n2Meshes = [];
  const n3Meshes = [];
  const storeMap = new Map();

  function pushToFloorList(fl, mesh) {
    storeMeshes.push(mesh);
    if (fl === 'N3') n3Meshes.push(mesh);
    else if (fl === 'N2') n2Meshes.push(mesh);
    else pbMeshes.push(mesh);
  }

  const storefrontTexByCat = {};
  for (const [cat, meta] of Object.entries(mallData.categories)) {
    storefrontTexByCat[cat] = createStorefrontTexture(meta.color);
  }

  const edgeLineMat = new THREE.LineBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.22,
  });

  const awningMat = new THREE.MeshStandardMaterial({
    color: 0x263244,
    roughness: 0.42,
    metalness: 0.35,
  });

  const chromePostMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.22,
    metalness: 0.85,
  });

  const glassCounterMat = new THREE.MeshPhysicalMaterial({
    color: 0xdcf0fc,
    roughness: 0.08,
    metalness: 0.06,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });

  for (const store of mallData.stores) {
    const catMeta = mallData.categories[store.category] || { color: '#48629e', tint: '#e9eef7' };
    const floorsList = store.floors?.length ? store.floors : [store.floor];
    const isKiosk = store.priority === 4;

    const catColor = new THREE.Color(catMeta.color);
    const wallColorDay = new THREE.Color('#f7f5f0').lerp(catColor, 0.16);
    const wallColorNight = new THREE.Color('#222e42').lerp(catColor, 0.26);
    const parapetColorDay = new THREE.Color('#e8e5df').lerp(catColor, 0.38);
    const parapetColorNight = new THREE.Color('#33435c').lerp(catColor, 0.42);
    const wallHighlightDay = new THREE.Color('#ffffff').lerp(catColor, 0.54);
    const wallHighlightNight = new THREE.Color('#1e293b').lerp(catColor, 0.66);

    const wallMat = new THREE.MeshStandardMaterial({
      color: wallColorDay,
      roughness: 0.5,
      metalness: 0.04,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    });
    const parapetMat = new THREE.MeshStandardMaterial({
      color: parapetColorDay,
      roughness: 0.42,
      metalness: 0.08,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: storefrontTexByCat[store.category],
      roughness: 0.22,
      metalness: 0.12,
      emissive: new THREE.Color('#fff5e4'),
      emissiveIntensity: 0.14,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    });

    const topFl = floorsList[floorsList.length - 1];
    const topFlSpec = store.polyByFloor?.[topFl] || store;
    const roofSpec = store.polyByFloor ? { ...store, ...topFlSpec } : store;
    const roofTexDay = createUnitRoofTexture(roofSpec, catMeta.color, false);
    const roofMat = new THREE.MeshStandardMaterial({
      map: roofTexDay,
      emissiveMap: null,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0.0,
      roughness: 0.48,
      metalness: 0.03,
      transparent: false,
      depthWrite: true,
      opacity: 1,
    });

    const levelGroups = [];
    const secondaryGroups = [];
    const heightByFloor = {};
    const centerByFloor = {};

    floorsList.forEach((fl, idx) => {
      const isTopStory = idx === floorsList.length - 1;
      const parent = floorGroupMap[fl] || pbGroup;
      const flSpec = store.polyByFloor?.[fl] || store;

      const unitGroup = new THREE.Group();
      unitGroup.position.set(flSpec.x, 0, flSpec.z);
      unitGroup.name = `Store_${store.id}_${fl}`;

      const secondaryGroup = new THREE.Group();
      unitGroup.add(secondaryGroup);

      const h = isKiosk
        ? 1.15
        : !isTopStory
        ? 5.05
        : store.multiLevel
        ? 4.75
        : store.h || 3.7;
      heightByFloor[fl] = h;
      centerByFloor[fl] = { x: flSpec.x, z: flSpec.z };

      const { geo, isExtruded } = buildExtrudedStoreGeometry(flSpec.poly, h, flSpec.w, flSpec.d);
      const topMatForBase = isKiosk ? parapetMat : roofMat;

      // ExtrudeGeometry uses 2 material groups: [0] = top/bottom caps, [1] = perimeter side walls!
      const mats = isExtruded
        ? [topMatForBase, wallMat]
        : [wallMat, wallMat, topMatForBase, wallMat, wallMat, wallMat];

      const mesh = new THREE.Mesh(geo, mats);
      mesh.position.y = 0.02;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.storeId = store.id;
      mesh.userData.floor = fl;
      unitGroup.add(mesh);
      pushToFloorList(fl, mesh);

      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 22), edgeLineMat);
      edges.position.copy(mesh.position);
      secondaryGroup.add(edges);

      if (isKiosk) {
        const kw = Math.min(flSpec.w, 3.2);
        const kd = Math.min(flSpec.d, 3.2);
        const vitrine = new THREE.Mesh(
          new THREE.BoxGeometry(kw * 0.88, 0.48, kd * 0.88),
          glassCounterMat
        );
        vitrine.position.y = h + 0.25;
        secondaryGroup.add(vitrine);

        const postH = 1.65;
        for (const px of [-kw * 0.38, kw * 0.38]) {
          for (const pz of [-kd * 0.38, kd * 0.38]) {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, postH, 6), chromePostMat);
            post.position.set(px, h + postH / 2, pz);
            secondaryGroup.add(post);
          }
        }
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(kw * 1.04, 0.22, kd * 1.04),
          [parapetMat, parapetMat, roofMat, parapetMat, parapetMat, parapetMat]
        );
        canopy.position.y = h + postH + 0.11;
        canopy.castShadow = true;
        canopy.userData.storeId = store.id;
        canopy.userData.floor = fl;
        unitGroup.add(canopy);
        pushToFloorList(fl, canopy);
      } else {
        // Subtle elevated roof parapet band on landmark anchors
        if (store.slug === 'liverpool') {
          addLiverpoolDetails(secondaryGroup, flSpec, h, isTopStory);
        } else if (store.slug === 'sears') {
          addSearsDetails(secondaryGroup, flSpec, h, isTopStory);
        } else if (store.slug === 'cinepolis') {
          addCinepolisDetails(secondaryGroup, flSpec, h, awningMat);
        }
      }

      parent.add(unitGroup);
      levelGroups.push(unitGroup);
      secondaryGroups.push(secondaryGroup);
    });

    storeMap.set(store.id, {
      store,
      roofSpec,
      catMeta,
      floorsList,
      levelGroups,
      secondaryGroups,
      heightByFloor,
      centerByFloor,
      wallMat,
      parapetMat,
      frontMat,
      roofMat,
      roofTexDay,
      roofTexNight: null,
      wallColorDay,
      wallColorNight,
      parapetColorDay,
      parapetColorNight,
      wallHighlightDay,
      wallHighlightNight,
      catColor,
      targetY: 0,
      targetOpacity: 1,
      isHighlighted: true,
    });
  }

  // Animated 3D Selection Pin + Expanding Halo
  const pinGroup = new THREE.Group();
  pinGroup.visible = false;
  const pinHead = new THREE.Mesh(
    new THREE.ConeGeometry(1.3, 3.0, 20),
    new THREE.MeshStandardMaterial({
      color: 0xb0415c,
      emissive: 0xb0415c,
      emissiveIntensity: 0.5,
      roughness: 0.22,
    })
  );
  pinHead.rotation.x = Math.PI;
  pinHead.position.y = 2.5;

  const pinBulb = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 22, 22),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe11d48,
      emissiveIntensity: 0.32,
      roughness: 0.18,
    })
  );
  pinBulb.position.y = 4.2;

  const pinRing = new THREE.Mesh(
    new THREE.RingGeometry(2.0, 2.8, 36),
    new THREE.MeshBasicMaterial({
      color: 0xb0415c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    })
  );
  pinRing.rotation.x = -Math.PI / 2;
  pinRing.position.y = 0.25;
  pinGroup.add(pinHead, pinBulb, pinRing);

  let hoveredId = null;
  let selectedId = null;
  let filterSet = null;
  let nightMode = false;

  function setMatOpacity(mat, op) {
    mat.opacity = op;
    const needTrans = op < 0.99;
    if (mat.transparent !== needTrans) {
      mat.transparent = needTrans;
      mat.depthWrite = !needTrans;
      mat.needsUpdate = true;
    }
  }

  function ensureNightTex(rec) {
    if (!rec.roofTexNight) {
      rec.roofTexNight = createUnitRoofTexture(rec.roofSpec || rec.store, rec.catMeta.color, true);
    }
    return rec.roofTexNight;
  }

  function refreshRecordStyle(rec) {
    const isSel = rec.store.id === selectedId;
    const isHov = rec.store.id === hoveredId;
    const hasFilter = filterSet !== null;
    const matches = !hasFilter || filterSet.has(rec.store.id);

    rec.isHighlighted = matches;
    rec.targetY = isSel ? 0.9 : isHov ? 0.45 : hasFilter && matches ? 0.35 : 0;
    rec.targetOpacity = isSel || isHov ? 1.0 : matches ? 1.0 : 0.14;

    const showDetails = isSel || isHov || matches;
    for (const sg of rec.secondaryGroups) sg.visible = showDetails;

    const targetMap = nightMode ? ensureNightTex(rec) : rec.roofTexDay;
    if (rec.roofMat.map !== targetMap) rec.roofMat.map = targetMap;

    const targetEmissiveMap = nightMode ? rec.roofTexNight : null;
    if (rec.roofMat.emissiveMap !== targetEmissiveMap) {
      rec.roofMat.emissiveMap = targetEmissiveMap;
      rec.roofMat.needsUpdate = true;
    }

    if (isSel) {
      rec.wallMat.color.copy(rec.catColor);
      rec.wallMat.emissive.copy(rec.catColor);
      rec.wallMat.emissiveIntensity = 0.42;
      rec.parapetMat.color.copy(rec.catColor);
      rec.roofMat.emissive.copy(nightMode ? WHITE : rec.catColor);
      rec.roofMat.emissiveIntensity = nightMode ? 0.88 : 0.24;
    } else if (isHov) {
      rec.wallMat.color.copy(rec.catColor).lerp(WHITE, 0.25);
      rec.wallMat.emissive.copy(rec.catColor);
      rec.wallMat.emissiveIntensity = 0.24;
      rec.parapetMat.color.copy(rec.catColor);
      rec.roofMat.emissive.copy(nightMode ? WHITE : rec.catColor);
      rec.roofMat.emissiveIntensity = nightMode ? 0.72 : 0.14;
    } else if (!matches) {
      rec.wallMat.color.setHex(nightMode ? 0x1e293b : 0xe2e8f0);
      rec.wallMat.emissive.copy(BLACK);
      rec.wallMat.emissiveIntensity = 0;
      rec.parapetMat.color.setHex(nightMode ? 0x1e293b : 0xd5dce6);
      rec.roofMat.emissive.copy(nightMode ? WHITE : BLACK);
      rec.roofMat.emissiveIntensity = nightMode ? 0.10 : 0;
    } else if (hasFilter) {
      rec.wallMat.color.copy(nightMode ? rec.wallHighlightNight : rec.wallHighlightDay);
      rec.wallMat.emissive.copy(rec.catColor);
      rec.wallMat.emissiveIntensity = nightMode ? 0.42 : 0.22;
      rec.parapetMat.color.copy(rec.catColor);
      rec.roofMat.emissive.copy(nightMode ? WHITE : rec.catColor);
      rec.roofMat.emissiveIntensity = nightMode ? 0.82 : 0.18;
    } else {
      rec.wallMat.color.copy(nightMode ? rec.wallColorNight : rec.wallColorDay);
      rec.wallMat.emissive.copy(rec.catColor);
      rec.wallMat.emissiveIntensity = nightMode ? 0.18 : 0.0;
      rec.parapetMat.color.copy(nightMode ? rec.parapetColorNight : rec.parapetColorDay);
      rec.roofMat.emissive.copy(nightMode ? WHITE : BLACK);
      rec.roofMat.emissiveIntensity = nightMode ? 0.62 : 0.0;
    }

    rec.frontMat.emissiveIntensity = nightMode ? (matches ? 0.78 : 0.06) : matches ? 0.16 : 0.02;
  }

  function refreshAll() {
    for (const rec of storeMap.values()) refreshRecordStyle(rec);
  }

  function syncPinParent(activeFloor = 'ALL') {
    if (!selectedId || !storeMap.has(selectedId)) {
      pinGroup.visible = false;
      return;
    }
    const rec = storeMap.get(selectedId);
    const s = rec.store;
    let targetFl = s.floor;
    if (activeFloor !== 'ALL' && rec.floorsList.includes(activeFloor)) {
      targetFl = activeFloor;
    } else if (activeFloor === 'ALL') {
      targetFl = rec.floorsList[rec.floorsList.length - 1];
    }
    const parent = floorGroupMap[targetFl] || pbGroup;
    const h = rec.heightByFloor[targetFl] || 3.7;
    const ctr = rec.centerByFloor[targetFl] || { x: s.x, z: s.z };
    const pinH = s.priority === 4 ? 3.5 : h + 0.9;
    parent.add(pinGroup);
    pinGroup.position.set(ctr.x, pinH, ctr.z);
    pinGroup.visible = true;
  }

  return {
    storeMeshes,
    pbMeshes,
    n2Meshes,
    n3Meshes,
    storeMap,
    setHovered(id) {
      if (hoveredId === id) return;
      const prev = hoveredId;
      hoveredId = id;
      if (prev && storeMap.has(prev)) refreshRecordStyle(storeMap.get(prev));
      if (id && storeMap.has(id)) refreshRecordStyle(storeMap.get(id));
    },
    setSelected(id, activeFloor = 'ALL') {
      const prev = selectedId;
      selectedId = id;
      if (prev && storeMap.has(prev)) refreshRecordStyle(storeMap.get(prev));
      if (id && storeMap.has(id)) {
        refreshRecordStyle(storeMap.get(id));
        syncPinParent(activeFloor);
      } else {
        pinGroup.visible = false;
      }
    },
    syncPinParent,
    setFilter(matchingIdsSet) {
      filterSet = matchingIdsSet;
      refreshAll();
    },
    setTheme(isNight) {
      nightMode = isNight;
      edgeLineMat.color.setHex(isNight ? 0x64748b : 0x64748b);
      edgeLineMat.opacity = isNight ? 0.28 : 0.22;
      refreshAll();
    },
    update(elapsed, dt) {
      const lerpFactor = Math.min(1, dt * 10);
      for (const rec of storeMap.values()) {
        const curY = rec.levelGroups[0].position.y;
        if (Math.abs(curY - rec.targetY) > 0.004) {
          const nextY = curY + (rec.targetY - curY) * lerpFactor;
          for (const lg of rec.levelGroups) lg.position.y = nextY;
        }
        if (Math.abs(rec.wallMat.opacity - rec.targetOpacity) > 0.005) {
          let nextOp = rec.wallMat.opacity + (rec.targetOpacity - rec.wallMat.opacity) * lerpFactor;
          if (Math.abs(nextOp - rec.targetOpacity) <= 0.015) nextOp = rec.targetOpacity;
          setMatOpacity(rec.wallMat, nextOp);
          setMatOpacity(rec.parapetMat, nextOp);
          setMatOpacity(rec.frontMat, nextOp);
          setMatOpacity(rec.roofMat, nextOp);
        }
      }

      if (pinGroup.visible) {
        const bob = Math.sin(elapsed * 4.0) * 0.48;
        pinHead.position.y = 2.5 + bob;
        pinBulb.position.y = 4.2 + bob;
        const pulse = 1 + ((elapsed * 0.9) % 1) * 1.1;
        pinRing.scale.set(pulse, pulse, 1);
        pinRing.material.opacity = Math.max(0, 0.82 * (1 - ((elapsed * 0.9) % 1)));
      }
    },
  };
}

function addLiverpoolDetails(group, flSpec, h, isTop) {
  const terracottaPanelMat = new THREE.MeshStandardMaterial({ color: 0xc99c72, roughness: 0.62, metalness: 0.04 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b2c22, roughness: 0.35, metalness: 0.45 });

  if (isTop) {
    const livSignTex = createFasciaSignTexture('LIVERPOOL', '#c99c72');
    const livSignMat = new THREE.MeshStandardMaterial({
      map: livSignTex,
      emissiveMap: livSignTex,
      emissive: new THREE.Color(0xfff1e0),
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    const signNorth = new THREE.Mesh(new THREE.PlaneGeometry(12.0, 2.0), livSignMat);
    signNorth.position.set(0, h * 0.66, -flSpec.d * 0.5 - 0.35);
    signNorth.rotation.y = Math.PI;
    const signEast = new THREE.Mesh(new THREE.PlaneGeometry(13.0, 2.0), livSignMat);
    signEast.position.set(flSpec.w * 0.5 + 0.35, h * 0.66, -4.0);
    signEast.rotation.y = Math.PI / 2;

    // Monumental interior warm terracotta arched Liverpool portal facing West down Plaza Oriente!
    const archBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, h * 0.96, 18.0), terracottaPanelMat);
    archBack.position.set(-flSpec.w * 0.5 + 1.8, h * 0.5, 0);
    const interiorSign = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 1.8), livSignMat);
    interiorSign.position.set(-flSpec.w * 0.5 + 1.55, h * 0.68, 0);
    interiorSign.rotation.y = -Math.PI / 2;
    const bronzeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 18.0), bronzeMat);
    bronzeTrim.position.set(-flSpec.w * 0.5 + 1.75, 0.12, 0);
    group.add(signNorth, signEast, archBack, interiorSign, bronzeTrim);
  }
}

function addSearsDetails(group, flSpec, h, isTop) {
  if (isTop) {
    const searsTex = createFasciaSignTexture('SEARS', '#c81e3a');
    const searsSign = new THREE.Mesh(
      new THREE.PlaneGeometry(10.8, 1.9),
      new THREE.MeshStandardMaterial({
        map: searsTex,
        emissiveMap: searsTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.36,
        roughness: 0.3,
      })
    );
    searsSign.position.set(0, h * 0.68, -flSpec.d * 0.5 - 0.32);
    searsSign.rotation.y = Math.PI;
    group.add(searsSign);
  }
}

function addCinepolisDetails(group, flSpec, h, awningMat) {
  const champagneGold = new THREE.MeshStandardMaterial({
    color: 0xd9a84e,
    emissive: 0xb47d24,
    emissiveIntensity: 0.28,
    roughness: 0.28,
    metalness: 0.72,
  });
  const hallMat = new THREE.MeshStandardMaterial({ color: 0x3b3766, roughness: 0.52 });
  for (let z = -18.0; z <= 18.0; z += 7.2) {
    const hall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 5.2), hallMat);
    hall.position.set(-flSpec.w * 0.5 + 2.0, h + 0.48, z);
    hall.castShadow = true;
    group.add(hall);
  }
  const marquee = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.4, 0.56, 24, 1, false, 0, Math.PI),
    awningMat
  );
  marquee.position.set(flSpec.w * 0.5, 2.95, 0);
  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(3.44, 0.14, 8, 24, Math.PI), champagneGold);
  goldRing.rotation.x = Math.PI / 2;
  goldRing.rotation.z = -Math.PI / 2;
  goldRing.position.set(flSpec.w * 0.5, 2.95, 0);
  group.add(marquee, goldRing);
}
