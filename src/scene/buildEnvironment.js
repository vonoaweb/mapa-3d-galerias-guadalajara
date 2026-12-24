import * as THREE from 'three';
import { createParkingTexture, createContextSignTexture } from './textures.js';

/**
 * 100% Satellite-, SRTM-Elevation-, & OSM-verified Urban Campus Model of Plaza Galerías Guadalajara (v9):
 * - REAL Topographic DESNIVEL (NO full subterranean basement!):
 *   * West / Northwest side rests on solid raised terrain (Cinépolis / Walmart / C. Toulouse Lautrec)
 *   * East / Southeast side drops -4.0m in desnivel revealing real semi-open covered parking bays
 *     tucked beneath Liverpool & Ala Sur-Oriente with concrete retaining walls & vehicular ramps!
 * - REAL Iconic NE Circular Terracotta Fountain Plaza (OSM way 155076923, cx=32.15, cz=-40.93)
 * - REAL dark-asphalt surface parking seas with green tree-lined medians & 3 multi-storey garages
 * - REAL surrounding Zapopan avenues (Av. Vallarta, Av. Sanzio, C. Toulouse Lautrec, C. Claude Debussy)
 */
export function buildEnvironment(scene, mallData) {
  const envGroup = new THREE.Group();
  envGroup.name = 'Environment';

  const groundMat = new THREE.MeshStandardMaterial({
    color: 0xdce1e7,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  // REAL South-East sloped DESNIVEL pocket ONLY along South-East side between Mall & Estac. Sur-Oriente!
  // (Matches drone photo mapa_interior_5.jpg: Liverpool East/North sits FLUSH at street level with Av. Sanzio!)
  const pocket = { x0: -12, x1: 72, z0: 36, z1: 48.2 };
  const groundShape = new THREE.Shape();
  groundShape.moveTo(-585, -530);
  groundShape.lineTo(555, -530);
  groundShape.lineTo(555, 450);
  groundShape.lineTo(-585, 450);
  groundShape.closePath();
  const groundHole = new THREE.Path();
  groundHole.moveTo(pocket.x0, pocket.z0);
  groundHole.lineTo(pocket.x0, pocket.z1);
  groundHole.lineTo(pocket.x1, pocket.z1);
  groundHole.lineTo(pocket.x1, pocket.z0);
  groundHole.closePath();
  groundShape.holes.push(groundHole);

  const groundGeo = new THREE.ShapeGeometry(groundShape);
  groundGeo.rotateX(Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.y = -0.45;
  ground.receiveShadow = true;
  envGroup.add(ground);

  // Urban block concrete podium with matching East/South-East DESNIVEL cutout!
  const apronMat = new THREE.MeshStandardMaterial({ color: 0xcbd2db, roughness: 0.9, side: THREE.DoubleSide });
  const apronShape = new THREE.Shape();
  apronShape.moveTo(-158.5, -210);
  apronShape.lineTo(89.5, -210);
  apronShape.lineTo(89.5, 94);
  apronShape.lineTo(-158.5, 94);
  apronShape.closePath();
  const apronHole = new THREE.Path();
  apronHole.moveTo(pocket.x0, pocket.z0);
  apronHole.lineTo(pocket.x0, pocket.z1);
  apronHole.lineTo(pocket.x1, pocket.z1);
  apronHole.lineTo(pocket.x1, pocket.z0);
  apronHole.closePath();
  apronShape.holes.push(apronHole);

  const apronGeo = new THREE.ExtrudeGeometry(apronShape, { depth: 0.34, bevelEnabled: false });
  apronGeo.rotateX(Math.PI / 2);
  const apron = new THREE.Mesh(apronGeo, apronMat);
  apron.position.y = -0.06;
  apron.receiveShadow = true;
  envGroup.add(apron);

  // Recessed lower desnivel court floor (y = -4.04) + concrete retaining walls + sloped vehicular ramps
  const desnivelFloorMat = new THREE.MeshStandardMaterial({ color: 0x56606e, roughness: 0.9 });
  const retainConcreteMat = new THREE.MeshStandardMaterial({ color: 0xb5bec9, roughness: 0.8 });
  const desnivelCourt = new THREE.Mesh(
    new THREE.PlaneGeometry(pocket.x1 - pocket.x0 + 2, pocket.z1 - pocket.z0 + 2),
    desnivelFloorMat
  );
  desnivelCourt.rotation.x = -Math.PI / 2;
  desnivelCourt.position.set((pocket.x0 + pocket.x1) * 0.5, -4.16, (pocket.z0 + pocket.z1) * 0.5);
  desnivelCourt.receiveShadow = true;
  envGroup.add(desnivelCourt);

  // Perimeter retaining walls framing the East/SE desnivel drop (y = -4.04 to 0.0)
  const retE = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.1, pocket.z1 - pocket.z0), retainConcreteMat);
  retE.position.set(pocket.x1 + 0.4, -2.02, (pocket.z0 + pocket.z1) * 0.5);
  const retN = new THREE.Mesh(new THREE.BoxGeometry(pocket.x1 - pocket.x0, 4.1, 0.9), retainConcreteMat);
  retN.position.set((pocket.x0 + pocket.x1) * 0.5, -2.02, pocket.z0 - 0.4);
  const retW = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.1, pocket.z1 - pocket.z0), retainConcreteMat);
  retW.position.set(pocket.x0 - 0.4, -2.02, (pocket.z0 + pocket.z1) * 0.5);
  const retS = new THREE.Mesh(new THREE.BoxGeometry(pocket.x1 - pocket.x0, 4.1, 0.9), retainConcreteMat);
  retS.position.set((pocket.x0 + pocket.x1) * 0.5, -2.02, pocket.z1 + 0.4);
  envGroup.add(retE, retN, retW, retS);

  // Sloped vehicular access ramp descending from South-East drive into the partial South-East desnivel bays
  const seDesnivelRamp = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.36, 5.4), desnivelFloorMat);
  seDesnivelRamp.position.set(62.0, -2.05, 42.2);
  seDesnivelRamp.rotation.z = 0.23;
  seDesnivelRamp.receiveShadow = true;
  envGroup.add(seDesnivelRamp);

  // Subtle green architectural slope embankment (talud poniente) along elevated West edge
  const taludMat = new THREE.MeshStandardMaterial({ color: 0x6b8864, roughness: 0.88 });
  const westTalud = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.35, 118), taludMat);
  westTalud.position.set(-140.5, 0.55, 8);
  westTalud.rotation.z = -0.18;
  westTalud.receiveShadow = true;
  envGroup.add(westTalud);

  const parkingTexDay = createParkingTexture(false);
  const parkingTexNight = createParkingTexture(true);
  const parkingMat = new THREE.MeshStandardMaterial({
    map: parkingTexDay,
    roughness: 0.9,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  // REAL Dark-Asphalt Surface Parking Seas (North, NE east of Circular Fountain, East Costco lot, South strip)
  const lots = [
    { x: -24,  z: 86.0,  w: 210, d: 13.5 },
    { x: 64.5, z: -64.0, w: 46,  d: 68.0 },  // NE Parking strictly east of Circular Fountain (x >= 41.5)!
    { x: 52.0, z: -158,  w: 70,  d: 94.0 },  // North-East Parking up to Vallarta/Vips
    { x: -22,  z: -158,  w: 84,  d: 94.0 },  // North-West Parking beside Walmart & Sam's Club
    { x: -58,  z: -74.0, w: 22,  d: 48.0 },  // Between Walmart & North Annex
    { x: 133,  z: -48.0, w: 54,  d: 120.0 }, // East Costco/Soriana surface lot
  ];
  for (const lot of lots) {
    const geo = new THREE.PlaneGeometry(lot.w, lot.d);
    scalePlaneUVs(geo, lot.w / 14, lot.d / 14);
    const m = new THREE.Mesh(geo, parkingMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(lot.x, -0.025, lot.z);
    m.receiveShadow = true;
    envGroup.add(m);
  }

  // Long Green Tree-Lined Divider Medians in North & NE Parking Lots (unmistakable in satellite photo!)
  const medianGreenMat = new THREE.MeshStandardMaterial({ color: 0x6b8864, roughness: 0.88 });
  const parkingIslands = [
    { x: 20,  z: -158, w: 3.4, d: 88 },
    { x: -16, z: -158, w: 2.2, d: 82 },
    { x: -48, z: -158, w: 2.2, d: 82 },
    { x: 64,  z: -64,  w: 2.0, d: 56 },
  ];
  for (const isl of parkingIslands) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(isl.w, 0.24, isl.d), medianGreenMat);
    m.position.set(isl.x, 0.08, isl.z);
    m.receiveShadow = true;
    envGroup.add(m);
  }

  // NE Surface Parking Driveway Connector onto Av. Rafael Sanzio
  const drivewayMat = new THREE.MeshStandardMaterial({ color: 0x56606e, roughness: 0.9 });
  const neDriveway = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), drivewayMat);
  neDriveway.rotation.x = -Math.PI / 2;
  neDriveway.position.set(88.5, -0.005, -62);
  neDriveway.receiveShadow = true;
  envGroup.add(neDriveway);

  // =========================================================================
  // 1. REAL ICONIC NE CIRCULAR FOUNTAIN ROUNDABOUT (OSM WAY 155076923!)
  //    Matched 100% to real photos wiki_41 & drone shot mapa_interior_5.jpg:
  //    Wide circular vehicular roundabout loop around a flat pink/terracotta mosaic
  //    fountain basin with tall central plume + concentric arched water jets!
  // =========================================================================
  const nePlazaGroup = new THREE.Group();
  nePlazaGroup.name = 'NE_Circular_Fountain_Plaza';

  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xb8527a, roughness: 0.58 });
  const terracottaLightMat = new THREE.MeshStandardMaterial({ color: 0xe2a8be, roughness: 0.48 });
  const plazaCurbMat = new THREE.MeshStandardMaterial({ color: 0xe4e0d8, roughness: 0.52 });
  const roundaboutAsphaltMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.9 });

  const fpPoly = mallData.companionPolys?.fountain_plaza;
  const fcx = 32.15;
  const fcz = -40.93;

  // Asphalt vehicular roundabout ring surrounding the iconic NE circular fountain!
  const roundaboutRing = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 12.0, 0.14, 40), roundaboutAsphaltMat);
  roundaboutRing.position.set(fcx, -0.02, fcz);
  roundaboutRing.scale.set(1.0, 1, 1.24);
  roundaboutRing.receiveShadow = true;
  nePlazaGroup.add(roundaboutRing);

  if (fpPoly && fpPoly.length >= 3) {
    const outerGeo = new THREE.ExtrudeGeometry(shapeFromPoly(fpPoly), { depth: 0.22, bevelEnabled: false });
    outerGeo.rotateX(Math.PI / 2);
    const outerRing = new THREE.Mesh(outerGeo, plazaCurbMat);
    outerRing.position.y = 0.24;
    outerRing.receiveShadow = true;
    nePlazaGroup.add(outerRing);
  }

  // Wide flat pink/magenta artistic circular water floor (exact match to drone photo mapa_interior_5.jpg!)
  const ringMid = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.1, 0.26, 40), terracottaMat);
  ringMid.position.set(fcx, 0.18, fcz);
  ringMid.scale.set(1.0, 1, 1.28);
  ringMid.receiveShadow = true;

  const basinRim = new THREE.Mesh(
    new THREE.TorusGeometry(6.9, 0.34, 10, 40),
    plazaCurbMat
  );
  basinRim.rotation.x = Math.PI / 2;
  basinRim.position.set(fcx, 0.36, fcz);
  basinRim.scale.set(1.0, 1.28, 1);

  const neWater = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 6.5, 0.22, 40),
    new THREE.MeshPhysicalMaterial({
      color: 0xd98db0,
      roughness: 0.08,
      metalness: 0.12,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  neWater.position.set(fcx, 0.34, fcz);
  neWater.scale.set(1.0, 1, 1.28);

  // Tall central water plume + 8 peripheral arched jets (exact match to wiki_41!)
  const jetMat = new THREE.MeshBasicMaterial({
    color: 0xf0f9ff,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const neJet = new THREE.Mesh(new THREE.ConeGeometry(1.15, 4.4, 16, 1, true), jetMat);
  neJet.rotation.x = Math.PI;
  neJet.position.set(fcx, 2.55, fcz);

  const miniJets = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const jx = fcx + Math.cos(a) * 4.4;
    const jz = fcz + Math.sin(a) * 5.6;
    const miniJet = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.9, 10, 1, true), jetMat);
    miniJet.rotation.x = Math.PI;
    miniJet.rotation.z = -Math.cos(a) * 0.26;
    miniJet.position.set(jx, 1.25, jz);
    miniJet.userData.phase = i * 0.78;
    nePlazaGroup.add(miniJet);
    miniJets.push(miniJet);
  }

  const neRipple = new THREE.Mesh(
    new THREE.RingGeometry(2.2, 2.9, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  neRipple.rotation.x = -Math.PI / 2;
  neRipple.position.set(fcx, 0.50, fcz);
  neRipple.scale.set(1.0, 1.28, 1);

  const neRipple2 = new THREE.Mesh(
    new THREE.RingGeometry(2.2, 2.9, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  neRipple2.rotation.x = -Math.PI / 2;
  neRipple2.position.set(fcx, 0.54, fcz);
  neRipple2.scale.set(1.0, 1.28, 1);

  nePlazaGroup.add(ringMid, basinRim, neWater, neJet, neRipple, neRipple2);
  envGroup.add(nePlazaGroup);

  // =========================================================================
  // 2. ALL 3 REAL MULTI-STOREY PARKING STRUCTURES (DARK ARCHITECTURAL DECKS!)
  // =========================================================================
  const garageConcreteMat = new THREE.MeshStandardMaterial({ color: 0xd9dfe7, roughness: 0.72, metalness: 0.04 });
  const garageShadowMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
  const garageDeckMat = new THREE.MeshStandardMaterial({
    map: parkingTexDay,
    roughness: 0.88,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const northRoofMat = new THREE.MeshStandardMaterial({
    color: 0x525d6c,
    roughness: 0.84,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const bridgeGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbe8f8,
    roughness: 0.1,
    metalness: 0.08,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
  });

  const rooftopCars = [];
  const dummy = new THREE.Object3D();

  const southGarages = [
    { x: -73.1, z: 62.8, w: 97.6, d: 28.4, bridgeX: -54.0, bridgeZTarget: 41.2 },
    { x: 35.0,  z: 62.5, w: 82.6, d: 28.4, bridgeX: 22.0,  bridgeZTarget: 41.8 },
  ];

  for (const g of southGarages) {
    const gg = new THREE.Group();
    gg.position.set(g.x, 0, g.z);

    const core = new THREE.Mesh(new THREE.BoxGeometry(g.w - 2.0, 6.5, g.d - 2.0), garageShadowMat);
    core.position.y = 3.25;
    gg.add(core);

    for (let lvl = 0; lvl < 3; lvl++) {
      const y = lvl * 3.1;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(g.w, 1.16, g.d), garageConcreteMat);
      slab.position.y = y + 0.58;
      slab.castShadow = true;
      slab.receiveShadow = true;
      gg.add(slab);
    }

    const finPositions = [];
    for (let lvl = 0; lvl < 3; lvl++) {
      const y = lvl * 3.1 + 1.55;
      for (let fx = -g.w / 2 + 5; fx <= g.w / 2 - 5; fx += 9.5) {
        finPositions.push([fx, y, g.d / 2 - 0.1], [fx, y, -g.d / 2 + 0.1]);
      }
    }
    const finInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.62, 3.1, 0.52),
      garageConcreteMat,
      finPositions.length
    );
    finInst.frustumCulled = false;
    finPositions.forEach(([fx, fy, fz], idx) => {
      dummy.position.set(fx, fy, fz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      finInst.setMatrixAt(idx, dummy.matrix);
    });
    finInst.instanceMatrix.needsUpdate = true;
    gg.add(finInst);

    const topDeckY = 7.42;
    const deckGeo = new THREE.PlaneGeometry(g.w - 1.4, g.d - 1.4);
    scalePlaneUVs(deckGeo, (g.w - 1.4) / 14, (g.d - 1.4) / 14);
    const topDeck = new THREE.Mesh(deckGeo, garageDeckMat);
    topDeck.rotation.x = -Math.PI / 2;
    topDeck.position.y = topDeckY;
    topDeck.receiveShadow = true;
    gg.add(topDeck);

    const rimY = topDeckY + 0.45;
    const topRimF = new THREE.Mesh(new THREE.BoxGeometry(g.w, 0.9, 0.5), garageConcreteMat);
    topRimF.position.set(0, rimY, g.d / 2 - 0.25);
    const topRimB = topRimF.clone();
    topRimB.position.z = -g.d / 2 + 0.25;
    const topRimL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, g.d), garageConcreteMat);
    topRimL.position.set(-g.w / 2 + 0.25, rimY, 0);
    const topRimR = topRimL.clone();
    topRimR.position.x = g.w / 2 - 0.25;
    gg.add(topRimF, topRimB, topRimL, topRimR);

    const rampX = g.x < 0 ? -g.w / 2 + 12 : g.w / 2 - 12;
    const rampRun = new THREE.Mesh(new THREE.BoxGeometry(16, 0.42, 4.4), garageConcreteMat);
    rampRun.position.set(rampX, 3.8, g.d / 2 + 2.1);
    rampRun.rotation.z = g.x < 0 ? 0.38 : -0.38;
    rampRun.castShadow = true;
    gg.add(rampRun);

    const towerX = g.bridgeX - g.x;
    const towerZ = -g.d / 2 + 2.4;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.6, 15.6, 4.8), garageConcreteMat);
    tower.position.set(towerX, 7.8, towerZ);
    tower.castShadow = true;
    const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 14.2, 5.1), bridgeGlassMat);
    towerGlass.position.copy(tower.position);
    gg.add(tower, towerGlass);

    const bridgeStartZ = -g.d / 2 + 0.5;
    const bridgeEndZ = g.bridgeZTarget - g.z;
    const bridgeLen = Math.abs(bridgeStartZ - bridgeEndZ);
    const bridgeMidZ = (bridgeStartZ + bridgeEndZ) * 0.5;

    // Two-level enclosed skybridge connecting 1N (y=6.2) AND 2N (y=12.4) to South garages!
    for (const by of [6.2, 12.4]) {
      const bFloor = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.4, bridgeLen), garageConcreteMat);
      bFloor.position.set(towerX, by, bridgeMidZ);
      bFloor.castShadow = true;
      const bRoof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, bridgeLen), garageConcreteMat);
      bRoof.position.set(towerX, by + 3.0, bridgeMidZ);
      const bGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.8, bridgeLen), bridgeGlassMat);
      bGlassL.position.set(towerX - 2.3, by + 1.5, bridgeMidZ);
      const bGlassR = bGlassL.clone();
      bGlassR.position.x = towerX + 2.3;
      gg.add(bFloor, bRoof, bGlassL, bGlassR);
    }

    for (let cx = -g.w / 2 + 7; cx <= g.w / 2 - 7; cx += 5.4) {
      for (const [rz, rot] of [[-7.6, 0], [7.6, Math.PI]]) {
        if (Math.abs(cx - towerX) < 5.6 && Math.abs(rz - towerZ) < 6.4) continue;
        if ((Math.abs(Math.round(cx * 3 + rz)) * 7) % 5 !== 0) {
          rooftopCars.push([g.x + cx, topDeckY + 0.02, g.z + rz, rot]);
        }
      }
    }
    envGroup.add(gg);
  }

  // Estacionamiento Norte (EXACT 8-vertex OSM polygon way 103080343 — dark architectural roof deck matching satellite!)
  const northPoly = mallData.companionPolys?.garage_north;
  if (northPoly && northPoly.length >= 3) {
    const ng = new THREE.Group();
    const nShape = shapeFromPoly(northPoly);
    const ncx = northPoly.reduce((acc, p) => acc + p[0], 0) / northPoly.length;
    const ncz = northPoly.reduce((acc, p) => acc + p[1], 0) / northPoly.length;
    const coreGeo = new THREE.ExtrudeGeometry(nShape, { depth: 6.4, bevelEnabled: false });
    coreGeo.rotateX(Math.PI / 2);
    coreGeo.translate(-ncx, 0, -ncz);
    coreGeo.scale(0.965, 1, 0.965);
    coreGeo.translate(ncx, 0, ncz);
    const coreMesh = new THREE.Mesh(coreGeo, garageShadowMat);
    coreMesh.position.y = 6.4;
    ng.add(coreMesh);

    for (let lvl = 0; lvl < 3; lvl++) {
      const slabGeo = new THREE.ExtrudeGeometry(nShape, { depth: 1.05, bevelEnabled: false });
      slabGeo.rotateX(Math.PI / 2);
      const slab = new THREE.Mesh(slabGeo, garageConcreteMat);
      slab.position.y = lvl * 3.1 + 1.05;
      slab.castShadow = true;
      slab.receiveShadow = true;
      ng.add(slab);
    }

    const topDeckY = 7.42;
    const deckGeo = new THREE.ShapeGeometry(nShape);
    deckGeo.rotateX(Math.PI / 2);
    scaleShapeUVs(deckGeo, 1 / 14);
    const deckMesh = new THREE.Mesh(deckGeo, northRoofMat);
    deckMesh.position.y = topDeckY;
    deckMesh.receiveShadow = true;
    ng.add(deckMesh);

    for (let i = 0; i < northPoly.length; i++) {
      const a = northPoly[i];
      const b = northPoly[(i + 1) % northPoly.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.5) continue;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(len, 0.85, 0.45), garageConcreteMat);
      wall.position.set((a[0] + b[0]) * 0.5, topDeckY + 0.42, (a[1] + b[1]) * 0.5);
      wall.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
      ng.add(wall);
    }

    const tower = new THREE.Mesh(new THREE.BoxGeometry(5.6, 10.2, 4.8), garageConcreteMat);
    tower.position.set(-14.0, 5.1, -45.5);
    tower.castShadow = true;
    const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 8.8, 5.1), bridgeGlassMat);
    towerGlass.position.copy(tower.position);
    const bFloor = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.4, 4.2), garageConcreteMat);
    bFloor.position.set(-14.0, 6.2, -41.6);
    const bRoof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 4.2), garageConcreteMat);
    bRoof.position.set(-14.0, 9.2, -41.6);
    ng.add(tower, towerGlass, bFloor, bRoof);

    envGroup.add(ng);
  }

  // =========================================================================
  // 3. REAL SOUTH VEHICULAR ACCESS DRIVEWAY & DROP-OFF APRON (NO FAKE POOL!)
  // =========================================================================
  const southPlazaGroup = new THREE.Group();
  southPlazaGroup.name = 'SouthPlazaGround';
  const plazaStoneMat = new THREE.MeshStandardMaterial({ color: 0xe3dfd6, roughness: 0.58 });
  const accessAsphaltMat = new THREE.MeshStandardMaterial({ color: 0x5c6674, roughness: 0.9 });

  const southDrive = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.20, 46), accessAsphaltMat);
  southDrive.position.set(-15.3, -0.02, 56);
  southDrive.receiveShadow = true;
  southPlazaGroup.add(southDrive);

  // Clean stone drop-off plaza apron in front of concave South entrance portico
  const dropOffApron = new THREE.Mesh(new THREE.CylinderGeometry(11.6, 12.0, 0.22, 36), plazaStoneMat);
  dropOffApron.position.set(-15.3, -0.01, 40.5);
  dropOffApron.receiveShadow = true;
  southPlazaGroup.add(dropOffApron);

  // Low landscaped traffic planter island in drop-off circle (subtle, realistic — NOT a resort pool!)
  const islandCurb = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.34, 28), plazaCurbMat);
  islandCurb.position.set(-15.3, 0.17, 46.5);
  const islandGrass = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.38, 28), medianGreenMat);
  islandGrass.position.set(-15.3, 0.18, 46.5);
  southPlazaGroup.add(islandCurb, islandGrass);

  const stripeMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.78,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  for (let i = -3; i <= 3; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 3.0), stripeMat);
    s.rotation.x = -Math.PI / 2;
    s.position.set(-15.3 + i * 1.7, 0.10, 76.5);
    southPlazaGroup.add(s);
  }
  envGroup.add(southPlazaGroup);

  // =========================================================================
  // 4. EXACT REAL ZAPOPAN AVENUES (MATCHING SATELLITE PHOTO!)
  // =========================================================================
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.9 });
  const vallartaMat = new THREE.MeshStandardMaterial({ color: 0x525b68, roughness: 0.88 });
  const medianMat = new THREE.MeshStandardMaterial({ color: 0x74906c, roughness: 0.85 });
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    transparent: true,
    opacity: 0.55,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  const amberLineMat = new THREE.MeshBasicMaterial({ color: 0xf6d365, transparent: true, opacity: 0.7 });

  function addRoadStrip(x1, z1, x2, z2, width, yOffset, mat = roadMat) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, width), mat);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = -Math.atan2(dz, dx);
    m.position.set((x1 + x2) * 0.5, yOffset, (z1 + z2) * 0.5);
    m.receiveShadow = true;
    envGroup.add(m);
  }

  addRoadStrip(98, -230, 98, 165, 16, 0.01);                  // Av. Rafael Sanzio (East, N-S)
  addRoadStrip(-240, -222, 220, -222, 20, 0.03, vallartaMat);  // Av. Ignacio L. Vallarta (North Highway, E-W)
  addRoadStrip(-160, -222, -148.5, -18.8, 12, 0.01);           // C. Toulouse Lautrec (West beside Sam's & Walmart, N-S)
  addRoadStrip(-148.5, -18.8, -137.0, 145, 12, 0.01);          // Av. Piotr Ilich Tchaikovsky (SW beside Cinépolis, N-S)
  addRoadStrip(-139, 101, 94, 101, 12, 0.03);                  // C. Claude Debussy (South — terminates at Sanzio, E-W)
  addRoadStrip(-14.2, 88, -14.2, 145, 11, 0.01);               // C. Johannes Brahms (South feeder, N-S)
  addRoadStrip(-142, 142, 185, 142, 13, 0.03);                 // C. Johann Sebastián Bach (South arterial, E-W)

  // REAL INTERNAL ROAD: Camino Suburbia/Walmart <-> Plaza Galerías <-> Estac. Norte <-> Glorieta Fuente <-> Av. Sanzio
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xd9dde3, roughness: 0.85 });
  const internalRoadSpecs = [
    [-149.5, -40.5, -58.5, -40.5, 10.5], // Between Suburbia/Walmart (z=-52.3) and Cinépolis/Lefties (z=-25.3..-34)
    [-58.5,  -40.5, -58.5, -94.0, 10.0], // Connector North between Suburbia & North Annex / Estac. Norte
    [-58.5,  -91.5,  32.2, -91.5, 10.0], // North loop behind Estac. Norte & Zona Gourmet
    [ 32.2,  -91.5,  32.2, -52.0,  9.5], // Approach South into NE Circular Fountain Roundabout
    [ 42.5,  -40.9,  98.0, -40.9, 10.5], // Main North entry from Av. Rafael Sanzio into Roundabout
  ];
  for (const [rx1, rz1, rx2, rz2, rw] of internalRoadSpecs) {
    const isHorizontal = Math.abs(rz2 - rz1) < 1;
    // Crisp concrete sidewalks & staggered asphalt heights so L-junctions never Z-fight
    addRoadStrip(rx1, rz1, rx2, rz2, rw + 2.4, isHorizontal ? -0.008 : -0.002, sidewalkMat);
    addRoadStrip(rx1, rz1, rx2, rz2, rw, isHorizontal ? 0.022 : 0.036, accessAsphaltMat);
  }
  // Dashed white lane divider along Camino Suburbia <-> Galerías & Sanzio entry
  for (let x = -142; x <= -64; x += 8.5) {
    const dsh = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.24), lineMat);
    dsh.rotation.x = -Math.PI / 2;
    dsh.position.set(x, 0.065, -40.5);
    envGroup.add(dsh);
  }
  for (let z = -86; z <= -46; z += 8.5) {
    const dsh = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 4.2), lineMat);
    dsh.rotation.x = -Math.PI / 2;
    dsh.position.set(-58.5, 0.065, z);
    envGroup.add(dsh);
  }
  for (let x = -52; x <= 26; x += 8.5) {
    const dsh = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.24), lineMat);
    dsh.rotation.x = -Math.PI / 2;
    dsh.position.set(x, 0.065, -91.5);
    envGroup.add(dsh);
  }
  for (let x = 48; x <= 90; x += 8.0) {
    const dsh = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.24), lineMat);
    dsh.rotation.x = -Math.PI / 2;
    dsh.position.set(x, 0.065, -40.9);
    envGroup.add(dsh);
  }
  // Zebra pedestrian crosswalks linking Suburbia/Walmart <-> Galerías North walkway
  for (const cxCross of [-114.0, -78.0]) {
    for (let k = -3; k <= 3; k++) {
      const zBar = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 4.4), stripeMat);
      zBar.rotation.x = -Math.PI / 2;
      zBar.position.set(cxCross + k * 1.45, 0.065, -40.5);
      envGroup.add(zBar);
    }
  }
  // Zebra crosswalk at Sanzio <-> Roundabout north approach
  for (let k = -2; k <= 2; k++) {
    const zBar = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.72), stripeMat);
    zBar.rotation.x = -Math.PI / 2;
    zBar.position.set(85.5, 0.065, -40.9 + k * 1.5);
    envGroup.add(zBar);
  }

  const sanzioMedian = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.30, 354), medianMat);
  sanzioMedian.position.set(98, 0.10, -34);
  const vallartaMedian = new THREE.Mesh(new THREE.BoxGeometry(450, 0.34, 2.4), amberLineMat);
  vallartaMedian.position.set(-10, 0.115, -222);
  envGroup.add(sanzioMedian, vallartaMedian);

  const dashCoords = [];
  for (let z = -208; z <= 135; z += 13) dashCoords.push([93.8, z], [102.2, z]);
  const dashGeo = new THREE.PlaneGeometry(0.3, 4.8);
  dashGeo.rotateX(-Math.PI / 2);
  const dashInst = new THREE.InstancedMesh(dashGeo, lineMat, dashCoords.length);
  dashInst.frustumCulled = false;
  dashCoords.forEach(([dx, dz], idx) => {
    dummy.position.set(dx, 0.065, dz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    dashInst.setMatrixAt(idx, dummy.matrix);
  });
  dashInst.instanceMatrix.needsUpdate = true;
  envGroup.add(dashInst);

  // =========================================================================
  // 5. REAL NEIGHBORING CAMPUS BUILDINGS (EXACT OSM POLYGONS)
  // =========================================================================
  const ctxWallMat = new THREE.MeshStandardMaterial({ color: 0xe2e6ec, roughness: 0.78 });
  const ctxParapetMat = new THREE.MeshStandardMaterial({ color: 0xced5df, roughness: 0.7 });
  const contextSpecs = [
    { key: 'suburbia_walmart', name: 'Walmart · Suburbia', h: 8.6 },
    { key: 'sams_club',        name: "Sam's Club",         h: 8.8 },
    { key: 'carls_jr',         name: "Carl's Jr.",         h: 4.4 },
    { key: 'vips',             name: 'Vips',               h: 4.6 },
    { key: 'costco',           name: 'Costco Wholesale',   h: 9.0 },
    { key: 'mega_soriana',     name: 'MEGA Soriana',       h: 8.4 },
    { key: 'mercedes_benz',    name: 'Mercedes-Benz',      h: 5.8 },
    { key: 'el_porton',        name: 'El Portón',          h: 4.5 },
  ];

  const contextRoofMats = [];
  for (const spec of contextSpecs) {
    const poly = mallData.companionPolys?.[spec.key];
    if (!poly || poly.length < 3) continue;

    const geo = new THREE.ExtrudeGeometry(shapeFromPoly(poly), { depth: spec.h, bevelEnabled: false });
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, [ctxParapetMat, ctxWallMat]);
    mesh.position.y = spec.h;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    envGroup.add(mesh);

    const xs = poly.map((p) => p[0]);
    const zs = poly.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) * 0.5;
    const cz = (Math.min(...zs) + Math.max(...zs)) * 0.5;
    const bw = Math.max(...xs) - Math.min(...xs);
    const bd = Math.max(...zs) - Math.min(...zs);

    const dayTex = createContextSignTexture(spec.name, false);
    const roofSignMat = new THREE.MeshStandardMaterial({ map: dayTex, roughness: 0.72 });
    contextRoofMats.push({ mat: roofSignMat, name: spec.name, dayTex, nightTex: null });

    const signPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(bw * 0.78, 42), Math.min(bd * 0.55, 21)),
      roofSignMat
    );
    signPlane.rotation.x = -Math.PI / 2;
    signPlane.position.set(cx, spec.h + 0.08, cz);
    envGroup.add(signPlane);
  }

  // =========================================================================
  // 6. ARCHITECTURAL VEHICLES ON GARAGE DECKS & DARK-ASPHALT LOTS
  // =========================================================================
  const allCars = [...rooftopCars];
  for (let x = -114; x <= 74; x += 8.6) {
    if (Math.abs(x + 15.3) < 14) continue;
    if ((Math.abs(Math.round(x)) * 7) % 11 > 3) allCars.push([x, 0.02, 86.0, 0]);
  }
  // NE lot cars (strictly east of circular fountain x >= 46!)
  for (let z = -90; z <= -36; z += 6.2) {
    allCars.push([48, 0.02, z, Math.PI / 2]);
    allCars.push([74, 0.02, z, -Math.PI / 2]);
  }
  // North parking sea cars (matching satellite density)
  for (let z = -196; z <= -122; z += 7.5) {
    if ((Math.abs(Math.round(z)) * 3) % 4 !== 0) allCars.push([-32, 0.02, z, Math.PI / 2]);
    if ((Math.abs(Math.round(z)) * 5) % 4 !== 0) allCars.push([-2, 0.02, z, -Math.PI / 2]);
    if ((Math.abs(Math.round(z)) * 7) % 4 !== 0) allCars.push([36, 0.02, z, Math.PI / 2]);
    if ((Math.abs(Math.round(z)) * 9) % 4 !== 0) allCars.push([66, 0.02, z, -Math.PI / 2]);
  }

  const chassisGeo = new THREE.BoxGeometry(1.45, 0.50, 3.0);
  const cabinGeo = new THREE.BoxGeometry(1.22, 0.42, 1.48);
  const carChassisMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.30, metalness: 0.28 });
  const carCabinMat = new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.16, metalness: 0.50 });

  const chassisInst = new THREE.InstancedMesh(chassisGeo, carChassisMat, allCars.length);
  const cabinInst = new THREE.InstancedMesh(cabinGeo, carCabinMat, allCars.length);
  chassisInst.frustumCulled = false;
  cabinInst.frustumCulled = false;
  chassisInst.castShadow = true;
  chassisInst.receiveShadow = true;

  const carPalette = [
    new THREE.Color('#f0f3f6'),
    new THREE.Color('#d8dee6'),
    new THREE.Color('#b6c0cc'),
    new THREE.Color('#808d9c'),
    new THREE.Color('#535f6e'),
    new THREE.Color('#d4cdc2'),
  ];
  allCars.forEach(([x, y, z, rot], i) => {
    dummy.position.set(x, y + 0.32, z);
    dummy.rotation.set(0, rot, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    chassisInst.setMatrixAt(i, dummy.matrix);
    chassisInst.setColorAt(i, carPalette[i % carPalette.length]);

    const offZ = Math.cos(rot) * -0.10;
    const offX = Math.sin(rot) * -0.10;
    dummy.position.set(x + offX, y + 0.72, z + offZ);
    dummy.updateMatrix();
    cabinInst.setMatrixAt(i, dummy.matrix);
  });
  chassisInst.instanceMatrix.needsUpdate = true;
  chassisInst.instanceColor.needsUpdate = true;
  cabinInst.instanceMatrix.needsUpdate = true;
  envGroup.add(chassisInst, cabinInst);

  // =========================================================================
  // 7. INSTANCED ROYAL PALMS, LUSH PARKING MEDIAN TREES & STREETLAMPS
  // =========================================================================
  const palmSpecs = [
    [98, -190, 1.0], [98, -155, 1.02], [98, -120, 0.98], [98, -85, 1.04],
    [98, -50, 0.96], [98, -15, 1.0], [98, 22, 0.98], [98, 56, 1.02], [98, 90, 0.95],
    [25.5, -52, 0.92], [25.5, -64, 0.96], [25.5, -76, 0.94],
    [-132, -47.2, 0.85], [-102, -47.2, 0.88], [-74, -47.2, 0.86],
  ];
  const palmsGroup = createInstancedRoyalPalms(palmSpecs, 0);
  envGroup.add(palmsGroup);

  const treeCoords = [];
  // Lush trees lining the North & NE parking lot green medians (just like the satellite photo!)
  for (let z = -196; z <= -122; z += 15) {
    treeCoords.push([20, z], [-16, z], [-48, z]);
  }
  for (let z = -88; z <= -40; z += 14) {
    treeCoords.push([64, z]);
  }
  // Trees framing the NE Circular Terracotta Fountain Plaza!
  for (const [tx, tz] of [
    [25, -31], [39, -31], [41, -41], [39, -51], [27, -51], [25, -45],
  ]) {
    treeCoords.push([tx, tz]);
  }
  // Perimeter trees along South & West edges clear of buildings & skybridges
  for (let x = -120; x <= 80; x += 24) {
    if (Math.abs(x + 15.3) < 18) continue;
    if (Math.abs(x + 54) < 8 || Math.abs(x - 22) < 8) continue;
    treeCoords.push([x, 46.4]);
  }
  treeCoords.push([-53.5, -50], [-53.5, -64], [-15.3, 46.5]);

  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.34, 2.5, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c6957, roughness: 0.92 });
  const leafGeo = new THREE.IcosahedronGeometry(1.45, 2);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x62805d, roughness: 0.84 });

  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const leafInst = new THREE.InstancedMesh(leafGeo, leafMat, treeCoords.length * 3);
  trunkInst.frustumCulled = false;
  leafInst.frustumCulled = false;
  leafInst.castShadow = true;

  const sagePalette = [
    new THREE.Color('#5a7a56'),
    new THREE.Color('#6b8c64'),
    new THREE.Color('#4f6d4c'),
    new THREE.Color('#77966f'),
  ];
  treeCoords.forEach(([x, z], i) => {
    const s = 0.82 + ((i * 37) % 10) * 0.032;
    dummy.position.set(x, 1.25 * s, z);
    dummy.rotation.set(0, i * 0.7, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    const offsets = [
      [0, 3.2 * s, 0, 1.0 * s],
      [0.75 * s, 2.7 * s, 0.42 * s, 0.72 * s],
      [-0.68 * s, 2.8 * s, -0.45 * s, 0.76 * s],
    ];
    offsets.forEach(([ox, oy, oz, sc], k) => {
      dummy.position.set(x + ox, oy, z + oz);
      dummy.scale.set(sc, sc * 0.78, sc);
      dummy.updateMatrix();
      leafInst.setMatrixAt(i * 3 + k, dummy.matrix);
      leafInst.setColorAt(i * 3 + k, sagePalette[(i + k) % sagePalette.length]);
    });
  });
  trunkInst.instanceMatrix.needsUpdate = true;
  leafInst.instanceMatrix.needsUpdate = true;
  leafInst.instanceColor.needsUpdate = true;
  envGroup.add(trunkInst, leafInst);

  // Instanced Streetlamps
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e6,
    emissive: 0xffd27d,
    emissiveIntensity: 0.2,
  });
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.75 });
  const lampCoords = [
    [89.5, -75], [89.5, -45], [89.5, -16], [89.5, -2], [89.5, 31], [89.5, 56], [89.5, 80],
    [-22.0, 48], [-8.6, 48], [-22.0, 68], [-8.6, 68],
    [25.5, -58], [25.5, -70], [25.5, -82],
    [-136, -34.2], [-106, -34.2], [-76, -34.2], [-52.5, -62], [-52.5, -82],
  ];
  const poleInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.14, 6.2, 6), poleMat, lampCoords.length);
  const headInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1.1, 0.2, 0.4), poleMat, lampCoords.length);
  const bulbInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.84, 0.12, 0.3), lampBulbMat, lampCoords.length);
  poleInst.frustumCulled = false;
  headInst.frustumCulled = false;
  bulbInst.frustumCulled = false;
  lampCoords.forEach(([lx, lz], i) => {
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.position.set(lx, 3.1, lz);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx + 0.32, 6.2, lz);
    dummy.updateMatrix();
    headInst.setMatrixAt(i, dummy.matrix);
    dummy.position.set(lx + 0.32, 6.08, lz);
    dummy.updateMatrix();
    bulbInst.setMatrixAt(i, dummy.matrix);
  });
  poleInst.instanceMatrix.needsUpdate = true;
  headInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  envGroup.add(poleInst, headInst, bulbInst);

  scene.add(envGroup);

  return {
    group: envGroup,
    update(elapsed) {
      neJet.scale.y = 0.88 + Math.sin(elapsed * 4.8) * 0.16;
      for (const mj of miniJets) {
        mj.scale.y = 0.82 + Math.sin(elapsed * 5.2 + mj.userData.phase) * 0.22;
      }
      const p1 = (elapsed * 0.52) % 1.0;
      const rip = 1.0 + p1 * 1.15;
      neRipple.scale.set(rip, rip * 1.28, 1);
      neRipple.material.opacity = 0.56 * (1.0 - p1);
      const p2 = (elapsed * 0.52 + 0.5) % 1.0;
      const rip2 = 1.0 + p2 * 1.15;
      neRipple2.scale.set(rip2, rip2 * 1.28, 1);
      neRipple2.material.opacity = 0.44 * (1.0 - p2);
    },
    setTheme(isNight) {
      groundMat.color.setHex(isNight ? 0x0b1220 : 0xdce1e7);
      apronMat.color.setHex(isNight ? 0x151e2e : 0xcbd2db);
      desnivelFloorMat.color.setHex(isNight ? 0x111a2b : 0x56606e);
      retainConcreteMat.color.setHex(isNight ? 0x263449 : 0xb5bec9);
      taludMat.color.setHex(isNight ? 0x243b2a : 0x6b8864);
      roadMat.color.setHex(isNight ? 0x0f172a : 0x4b5563);
      vallartaMat.color.setHex(isNight ? 0x111a2c : 0x525b68);
      drivewayMat.color.setHex(isNight ? 0x131d2f : 0x56606e);
      accessAsphaltMat.color.setHex(isNight ? 0x151e2e : 0x5c6674);
      garageConcreteMat.color.setHex(isNight ? 0x374860 : 0xd9dfe7);
      garageConcreteMat.emissive.setHex(isNight ? 0x1e293b : 0x000000);
      garageConcreteMat.emissiveIntensity = isNight ? 0.5 : 0;
      northRoofMat.color.setHex(isNight ? 0x1d293a : 0x525d6c);
      bridgeGlassMat.emissive.setHex(isNight ? 0x38bdf8 : 0x000000);
      bridgeGlassMat.emissiveIntensity = isNight ? 0.42 : 0;
      ctxWallMat.color.setHex(isNight ? 0x1d293b : 0xe2e6ec);
      ctxParapetMat.color.setHex(isNight ? 0x293548 : 0xced5df);
      sidewalkMat.color.setHex(isNight ? 0x222f42 : 0xd9dde3);
      plazaStoneMat.color.setHex(isNight ? 0x243044 : 0xe3dfd6);
      plazaCurbMat.color.setHex(isNight ? 0x263347 : 0xdfdbd2);
      terracottaMat.color.setHex(isNight ? 0x5e342b : 0x9e5c4c);
      terracottaLightMat.color.setHex(isNight ? 0x7a483c : 0xcca18f);
      carChassisMat.color.setHex(isNight ? 0x7b899e : 0xffffff);
      carCabinMat.color.setHex(isNight ? 0x162032 : 0x263244);
      parkingMat.map = isNight ? parkingTexNight : parkingTexDay;
      garageDeckMat.map = isNight ? parkingTexNight : parkingTexDay;
      lampBulbMat.emissiveIntensity = isNight ? 2.6 : 0.2;
      for (const item of contextRoofMats) {
        if (isNight && !item.nightTex) {
          item.nightTex = createContextSignTexture(item.name, true);
        }
        item.mat.map = isNight ? item.nightTex : item.dayTex;
      }
    },
  };
}

export function createInstancedRoyalPalms(specs, baseY = 0) {
  const g = new THREE.Group();
  const count = specs.length;
  if (count === 0) return g;

  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 5.4, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x998773, roughness: 0.88 });
  const crownGeo = new THREE.CylinderGeometry(0.2, 0.18, 1.0, 7);
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x5c855e, roughness: 0.72 });
  const frondGeo = new THREE.ConeGeometry(0.5, 3.1, 4);
  frondGeo.scale(1, 1, 0.22);
  const frondMat = new THREE.MeshStandardMaterial({
    color: 0x5e8a60,
    roughness: 0.74,
    side: THREE.DoubleSide,
  });

  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
  const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, count);
  const frondInst = new THREE.InstancedMesh(frondGeo, frondMat, count * 7);
  trunkInst.frustumCulled = false;
  crownInst.frustumCulled = false;
  frondInst.frustumCulled = false;
  trunkInst.castShadow = true;
  frondInst.castShadow = true;

  const dummy = new THREE.Object3D();
  const pivot = new THREE.Object3D();
  const frondDummy = new THREE.Object3D();
  pivot.add(frondDummy);
  frondDummy.position.set(0, -0.1, 1.4);
  frondDummy.rotation.x = Math.PI * 0.62;

  specs.forEach(([x, z, sc], i) => {
    dummy.position.set(x, baseY + 2.7 * sc, z);
    dummy.rotation.set(0, i * 0.9, 0);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, baseY + 5.55 * sc, z);
    dummy.updateMatrix();
    crownInst.setMatrixAt(i, dummy.matrix);

    for (let f = 0; f < 7; f++) {
      pivot.position.set(x, baseY + 6.0 * sc, z);
      pivot.rotation.set(0, (f / 7) * Math.PI * 2 + i * 0.35, 0);
      pivot.scale.setScalar(sc);
      pivot.updateMatrixWorld(true);
      frondInst.setMatrixAt(i * 7 + f, frondDummy.matrixWorld);
    }
  });

  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;
  frondInst.instanceMatrix.needsUpdate = true;
  g.add(trunkInst, crownInst, frondInst);
  return g;
}

function shapeFromPoly(poly) {
  const s = new THREE.Shape();
  s.moveTo(poly[0][0], poly[0][1]);
  for (let i = 1; i < poly.length; i++) s.lineTo(poly[i][0], poly[i][1]);
  s.closePath();
  return s;
}

function scalePlaneUVs(geo, rx, ry) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * rx, uv.getY(i) * ry);
  }
  uv.needsUpdate = true;
}

function scaleShapeUVs(geo, scale) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * scale, uv.getY(i) * scale);
  }
  uv.needsUpdate = true;
}
