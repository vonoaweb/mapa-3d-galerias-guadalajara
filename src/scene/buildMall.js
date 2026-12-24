import * as THREE from 'three';
import {
  createTravertineTexture,
  createWoodDeckTexture,
  createParkingTexture,
  createAtriumMedallionTexture,
  createFasciaSignTexture,
  createSolarRoofTexture,
  createAtriumBannerTexture,
  createGaleriasMedallionTexture,
} from './textures.js';
import { createInstancedRoyalPalms } from './buildEnvironment.js';

/**
 * Exact Official SVG + OSM 3-LEVEL 3D Architecture of Plaza Galerías Guadalajara (v11):
 * - TRUE PER-FLOOR SLABS reflecting real topographic DESNIVEL:
 *   * PB (Planta Baja / Nivel Vallarta, y=0): East Liverpool, Domo Central, South-West Wing + Zona Gourmet PB
 *     (NO fake retail under Cinépolis, NW Bank Wing, or SE parking pocket!)
 *   * 1N (Primer Nivel / N2, y=6.2): Opens Curved NW Bank/Fashion Wing + SW Zara/H&M/Old Navy + C&A + Zona Gourmet 1N Terrace
 *   * 2N (Segundo Nivel / Nivel Terraza / N3, y=12.4): Full footprint with Far-West Cinépolis + SE U-Shaped Food Court (FF)
 * - Exact SVG Atrium Voids (Domo Central at -17.3, 12.7; Plaza Oriente at 28.5, 13.5; Atrio Poniente at -83.8, 4.2; Atrio SW at -56.9, 22.8)
 * - Exact SVG Escalators & Elevators synced per floor!
 */
export function buildMallStructure(scene, mallData) {
  const arch = mallData.architecture;
  const travertineDay = createTravertineTexture(false);
  const travertineNight = createTravertineTexture(true);
  const woodDeckTex = createWoodDeckTexture();
  const subParkingTex = createParkingTexture(true);
  const medallionTex = createAtriumMedallionTexture();

  const floorMatPB = new THREE.MeshStandardMaterial({
    map: travertineDay,
    roughness: 0.34,
    metalness: 0.04,
  });
  const floorMatN2 = new THREE.MeshStandardMaterial({
    map: travertineDay,
    roughness: 0.34,
    metalness: 0.04,
    transparent: false,
    depthWrite: true,
    opacity: 1,
  });
  const floorMatN3 = new THREE.MeshStandardMaterial({
    map: travertineDay,
    roughness: 0.34,
    metalness: 0.04,
    transparent: false,
    depthWrite: true,
    opacity: 1,
  });
  const slabEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xdbe0e6,
    roughness: 0.48,
    metalness: 0.1,
  });
  const limestoneMat = new THREE.MeshStandardMaterial({
    color: 0xf4f2ec,
    roughness: 0.52,
    metalness: 0.05,
  });
  const glassRailMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0eafc,
    roughness: 0.08,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const facadeGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbe5f7,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.2,
    metalness: 0.85,
  });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x96704c, roughness: 0.72 });
  const warmGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e1,
    emissive: 0xffd27d,
    emissiveIntensity: 0.55,
  });

  function shapeFromPoly(poly) {
    const s = new THREE.Shape();
    s.moveTo(poly[0][0], poly[0][1]);
    for (let i = 1; i < poly.length; i++) s.lineTo(poly[i][0], poly[i][1]);
    s.closePath();
    return s;
  }

  function buildFloorShape(floorId) {
    const poly = mallData.floorFootprints?.[floorId] || mallData.footprint;
    const shape = shapeFromPoly(poly);
    if (floorId === 'PB') return shape;

    for (const v of arch.atriumVoids) {
      if (v.floors && !v.floors.includes(floorId)) continue;
      const hole = new THREE.Path();
      hole.absellipse(v.cx, v.cz, v.rx, v.rz, 0, Math.PI * 2, true, 0);
      shape.holes.push(hole);
    }
    for (const esc of arch.escalators) {
      if (esc.floors && !esc.floors.includes(floorId)) continue;
      const hw = esc.w * 0.5;
      const hd = esc.d * 0.5 + 0.12;
      const hole = new THREE.Path();
      hole.moveTo(esc.x - hw, esc.z - hd);
      hole.lineTo(esc.x - hw, esc.z + hd);
      hole.lineTo(esc.x + hw, esc.z + hd);
      hole.lineTo(esc.x + hw, esc.z - hd);
      hole.closePath();
      shape.holes.push(hole);
    }
    for (const el of arch.elevators) {
      if (el.floors && !el.floors.includes(floorId)) continue;
      const hs = el.size * 0.5 + 0.1;
      const hole = new THREE.Path();
      hole.moveTo(el.x - hs, el.z - hs);
      hole.lineTo(el.x - hs, el.z + hs);
      hole.lineTo(el.x + hs, el.z + hs);
      hole.lineTo(el.x + hs, el.z - hs);
      hole.closePath();
      shape.holes.push(hole);
    }
    return shape;
  }

  function addAtriumAndEscalatorBalustrades(targetGroup, floorId) {
    for (const v of arch.atriumVoids) {
      if (v.floors && !v.floors.includes(floorId)) continue;
      const pts = [];
      const segs = 36;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const vx = v.cx + Math.cos(a) * v.rx;
        const vz = v.cz + Math.sin(a) * v.rz;
        pts.push(new THREE.Vector3(vx, 0.56, vz));
        if (i % 4 === 0 && i < segs) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.08, 6), chromeMat);
          post.position.set(vx, 0.54, vz);
          targetGroup.add(post);
        }
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.12, 8, true), chromeMat);
      rail.position.y = 0.52;
      targetGroup.add(rail);

      const glassShape = new THREE.Shape();
      glassShape.absellipse(v.cx, v.cz, v.rx + 0.08, v.rz + 0.08, 0, Math.PI * 2, false, 0);
      const glassHole = new THREE.Path();
      glassHole.absellipse(v.cx, v.cz, v.rx - 0.08, v.rz - 0.08, 0, Math.PI * 2, true, 0);
      glassShape.holes.push(glassHole);
      const glassGeo = new THREE.ExtrudeGeometry(glassShape, { depth: 1.02, bevelEnabled: false });
      glassGeo.rotateX(Math.PI / 2);
      const glassWall = new THREE.Mesh(glassGeo, glassRailMat);
      glassWall.position.y = 1.04;
      targetGroup.add(glassWall);
    }

    for (const esc of arch.escalators) {
      if (esc.floors && !esc.floors.includes(floorId)) continue;
      const hw = esc.w * 0.5 + 0.1;
      const hd = esc.d * 0.5 + 0.18;
      for (const sgn of [-1, 1]) {
        const gSide = new THREE.Mesh(new THREE.BoxGeometry(hw * 2, 1.0, 0.1), glassRailMat);
        gSide.position.set(esc.x, 0.5, esc.z + sgn * hd);
        const rSide = new THREE.Mesh(new THREE.BoxGeometry(hw * 2, 0.1, 0.14), chromeMat);
        rSide.position.set(esc.x, 1.02, esc.z + sgn * hd);
        targetGroup.add(gSide, rSide);
      }
    }
  }

  // =========================================================================
  // 1. REAL TOPOGRAPHIC DESNIVEL BASE (NO FULL SUBTERRANEAN BASEMENT!)
  // =========================================================================
  const desnivelGroup = new THREE.Group();
  desnivelGroup.name = 'Desnivel_Base';
  const dummy = new THREE.Object3D();

  const retainWallMat = new THREE.MeshStandardMaterial({ color: 0xb8c0ca, roughness: 0.86, metalness: 0.04 });
  const desnivelShadowMat = new THREE.MeshStandardMaterial({ color: 0x384354, roughness: 0.9 });
  const desnivelColMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.65 });
  const underdeckY = -4.0;

  // Solid elevated terrain retaining plinth strictly INSIDE OSM footprint beneath West Cinépolis & NW Bank Wing (real desnivel!)
  const westPlinth = new THREE.Mesh(new THREE.BoxGeometry(34, 5.9, 54), retainWallMat);
  westPlinth.position.set(-112, 2.95, 5);
  westPlinth.receiveShadow = true;
  const nwPlinth = new THREE.Mesh(new THREE.BoxGeometry(32, 5.9, 24), retainWallMat);
  nwPlinth.position.set(-56, 2.95, -12);
  nwPlinth.receiveShadow = true;
  desnivelGroup.add(westPlinth, nwPlinth);

  // Partial semi-open covered parking bays ONLY along the South-East sloped edge (under C&A / Food Court)
  const seDeckW = 78;
  const seDeckD = 18;
  const seDeckX = 28;
  const seDeckZ = 36;

  const seFloorGeo = new THREE.PlaneGeometry(seDeckW, seDeckD);
  const uvArr = seFloorGeo.attributes.uv;
  for (let i = 0; i < uvArr.count; i++) {
    uvArr.setXY(i, uvArr.getX(i) * (seDeckW / 14), uvArr.getY(i) * (seDeckD / 14));
  }
  const seFloor = new THREE.Mesh(
    seFloorGeo,
    new THREE.MeshStandardMaterial({ map: subParkingTex, roughness: 0.9 })
  );
  seFloor.rotation.x = -Math.PI / 2;
  seFloor.position.set(seDeckX, -3.96, seDeckZ);
  seFloor.receiveShadow = true;
  desnivelGroup.add(seFloor);

  const retainingDivider = new THREE.Mesh(new THREE.BoxGeometry(seDeckW, 3.9, 1.4), retainWallMat);
  retainingDivider.position.set(seDeckX, underdeckY + 1.95, seDeckZ - seDeckD * 0.5);
  const backShadowCore = new THREE.Mesh(new THREE.BoxGeometry(seDeckW - 8, 3.7, seDeckD - 7), desnivelShadowMat);
  backShadowCore.position.set(seDeckX, underdeckY + 1.85, seDeckZ - 2.5);
  desnivelGroup.add(retainingDivider, backShadowCore);

  const desnivelCols = [];
  for (let x = -8; x <= 64; x += 9.0) desnivelCols.push([x, 43.2]);
  const desnivelColInst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.95, 3.95, 0.95),
    desnivelColMat,
    desnivelCols.length
  );
  desnivelColInst.frustumCulled = false;
  desnivelCols.forEach(([cx, cz], i) => {
    dummy.position.set(cx, underdeckY + 1.98, cz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    desnivelColInst.setMatrixAt(i, dummy.matrix);
  });
  desnivelColInst.instanceMatrix.needsUpdate = true;
  desnivelGroup.add(desnivelColInst);

  const bayLightMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
  const southLightStrip = new THREE.Mesh(new THREE.BoxGeometry(72, 0.16, 0.35), bayLightMat);
  southLightStrip.position.set(28, -0.58, 41.2);
  desnivelGroup.add(southLightStrip);

  const desnivelCars = [];
  for (let x = -4; x <= 60; x += 6.2) {
    if ((Math.abs(Math.round(x)) * 3) % 4 !== 0) desnivelCars.push([x, 40.0, 0]);
  }
  const desnivelCarInst = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1.42, 0.78, 2.9),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.38, metalness: 0.32 }),
    desnivelCars.length
  );
  desnivelCarInst.frustumCulled = false;
  desnivelCars.forEach(([x, z, rot], i) => {
    dummy.position.set(x, underdeckY + 0.42, z);
    dummy.rotation.set(0, rot, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    desnivelCarInst.setMatrixAt(i, dummy.matrix);
  });
  desnivelCarInst.instanceMatrix.needsUpdate = true;
  desnivelGroup.add(desnivelCarInst);

  scene.add(desnivelGroup);

  // =========================================================================
  // 2. PB — PLANTA BAJA (y = 0) — EXACT SVG PB FLOORPLATE!
  // =========================================================================
  const pbGroup = new THREE.Group();
  pbGroup.name = 'Level_PB';

  const pbSlabGeo = new THREE.ExtrudeGeometry(buildFloorShape('PB'), {
    depth: 0.62,
    bevelEnabled: true,
    bevelSize: 0.22,
    bevelThickness: 0.14,
    bevelSegments: 2,
  });
  pbSlabGeo.rotateX(Math.PI / 2);
  pbSlabGeo.translate(0, -0.14, 0);
  scaleShapeUVs(pbSlabGeo, 0.012);

  const pbSlab = new THREE.Mesh(pbSlabGeo, [floorMatPB, slabEdgeMat]);
  pbSlab.receiveShadow = true;
  pbGroup.add(pbSlab);

  // Standalone North Annex architectural pavilion (UP1504)
  if (mallData.companionPolys?.north_annex?.length >= 3) {
    const g = new THREE.ExtrudeGeometry(shapeFromPoly(mallData.companionPolys.north_annex), {
      depth: 4.2,
      bevelEnabled: false,
    });
    g.rotateX(Math.PI / 2);
    g.translate(0, 4.2, 0);
    scaleShapeUVs(g, 0.012);
    const m = new THREE.Mesh(g, [limestoneMat, slabEdgeMat]);
    m.receiveShadow = true;
    m.castShadow = true;
    pbGroup.add(m);
  }

  // Zona Gourmet PB slab & timber patio deck
  if (mallData.companionPolys?.gourmet_pavilion?.length >= 3) {
    const gpGeo = new THREE.ExtrudeGeometry(shapeFromPoly(mallData.companionPolys.gourmet_pavilion), {
      depth: 0.48,
      bevelEnabled: false,
    });
    gpGeo.rotateX(Math.PI / 2);
    scaleShapeUVs(gpGeo, 0.012);
    const gpMesh = new THREE.Mesh(gpGeo, [floorMatPB, slabEdgeMat]);
    gpMesh.receiveShadow = true;
    pbGroup.add(gpMesh);
  }
  const gourmetDeck = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.36, 42.2),
    new THREE.MeshStandardMaterial({ map: woodDeckTex, roughness: 0.72 })
  );
  gourmetDeck.position.set(20.8, -0.14, -65.2);
  gourmetDeck.receiveShadow = true;
  pbGroup.add(gourmetDeck);

  const umbrellaTopGeo = new THREE.ConeGeometry(1.7, 0.65, 8);
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: 0xfaf4e6, roughness: 0.62 });
  const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.3, 6);
  const patioTableMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.42 });

  for (const z of [-49.5, -59.5, -70.0, -80.2]) {
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.0, 0.32), woodMat);
    postL.position.set(18.6, 2.0, z);
    const postR = postL.clone();
    postR.position.x = 23.0;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.28, 0.42), woodMat);
    beam.position.set(20.8, 4.0, z);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), warmGlowMat);
    lantern.position.set(20.8, 3.68, z);
    pbGroup.add(postL, postR, beam, lantern);

    const uGroup = new THREE.Group();
    uGroup.position.set(20.8, 0.02, z + 4.4);
    const pole = new THREE.Mesh(poleGeo, chromeMat);
    pole.position.y = 1.15;
    const top = new THREE.Mesh(umbrellaTopGeo, umbrellaMat);
    top.position.y = 2.38;
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.1, 12), patioTableMat);
    table.position.y = 0.78;
    uGroup.add(pole, top, table);
    pbGroup.add(uGroup);
  }

  // REAL Domo Central PB floor medallion at exact SVG circular rotunda (-17.3, 12.7)!
  const runnerMat = new THREE.MeshStandardMaterial({
    color: 0xe8decb,
    roughness: 0.28,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(54, 4.4), runnerMat);
  runner.rotation.x = -Math.PI / 2;
  runner.position.set(16.0, 0.04, 12.8);
  runner.receiveShadow = true;
  pbGroup.add(runner);

  const medallion = new THREE.Mesh(
    new THREE.PlaneGeometry(14.0, 14.0),
    new THREE.MeshStandardMaterial({
      map: medallionTex,
      transparent: true,
      roughness: 0.28,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  medallion.rotation.x = -Math.PI / 2;
  medallion.position.set(-17.3, 0.08, 12.7);
  pbGroup.add(medallion);

  // Verified open-corridor planters & benches (ZERO collision with any store!)
  const interiorPalmPts = [
    [34.5, 9.8], [22.0, 9.8], [8.0, 9.8], [-2.5, 9.8],
    [34.5, 15.8], [22.0, 15.8], [8.0, 15.8], [-2.5, 15.8],
    [-17.3, 25.0], [-57.2, 23.5],
  ];
  const planterInst = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.72, 0.64, 0.68, 12),
    new THREE.MeshStandardMaterial({ color: 0xf8f7f4, roughness: 0.42 }),
    interiorPalmPts.length
  );
  planterInst.frustumCulled = false;
  planterInst.castShadow = true;
  interiorPalmPts.forEach(([px, pz], i) => {
    dummy.position.set(px, 0.34, pz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    planterInst.setMatrixAt(i, dummy.matrix);
  });
  planterInst.instanceMatrix.needsUpdate = true;
  pbGroup.add(planterInst);
  pbGroup.add(createInstancedRoyalPalms(interiorPalmPts.map(([px, pz]) => [px, pz, 0.58]), 0.42));

  for (const [bx, bz] of [[15.0, 10.2], [2.0, 15.4], [-17.3, 21.8], [-57.2, 27.0]]) {
    pbGroup.add(createMallBench(bx, bz, woodMat, chromeMat));
  }
  for (const [tx, tz] of [[33.0, 12.8], [-11.5, 22.0], [-57.2, 11.3]]) {
    pbGroup.add(createDirectoryTotem(tx, tz, chromeMat));
  }

  // PB <-> N2 Escalators + Full 3-Story Panoramic Glass Elevators (filtered by floor!)
  const escalatorGroup = new THREE.Group();
  escalatorGroup.name = 'VerticalCirculation_PB';
  const pbEscalatorMeshes = [];
  const escalatorBands = [];
  for (const esc of arch.escalators) {
    if (esc.floors && !esc.floors.includes('PB')) continue;
    const eg = createEscalatorMesh(chromeMat, glassRailMat, esc.w, escalatorBands);
    eg.position.set(esc.x, 0, esc.z);
    escalatorGroup.add(eg);
    pbEscalatorMeshes.push(eg);
  }

  const elevatorShaftGroups = [];
  for (const el of arch.elevators) {
    const startY = el.floors && !el.floors.includes('PB') ? 6.2 : 0;
    const shaftH = el.floors && !el.floors.includes('PB') ? 10.8 : 16.8;
    const eg = new THREE.Group();
    eg.position.set(el.x, startY, el.z);
    const sz = el.size;
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(sz, shaftH, sz), glassRailMat);
    shaft.position.y = shaftH * 0.5;
    eg.add(shaft);
    for (const dx of [-sz * 0.5, sz * 0.5]) {
      for (const dz of [-sz * 0.5, sz * 0.5]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, shaftH + 0.1, 0.12), chromeMat);
        post.position.set(dx, shaftH * 0.5, dz);
        eg.add(post);
      }
    }
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(sz * 0.76, 2.1, sz * 0.76),
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.42,
        roughness: 0.25,
      })
    );
    cabin.position.y = 2.0;
    cabin.userData.phase = el.x * 0.1;
    eg.add(cabin);
    escalatorGroup.add(eg);
    elevatorShaftGroups.push({ group: eg, shaft, cabin, baseH: shaftH, startsAtN2: startY > 0 });
  }

  // ICONIC 8 FULL-HEIGHT BRUSHED STAINLESS-STEEL MEGA-COLUMNS ringing REAL Domo Central (-17.3, 12.7)!
  const megaColMat = new THREE.MeshStandardMaterial({
    color: 0xd0d7e2,
    roughness: 0.22,
    metalness: 0.86,
  });
  const megaColGroup = new THREE.Group();
  megaColGroup.name = 'Domo_Steel_MegaColumns';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const cx = -17.3 + Math.cos(a) * 6.35;
    const cz = 12.7 + Math.sin(a) * 6.35;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 17.4, 14), megaColMat);
    col.position.set(cx, 8.7, cz);
    col.castShadow = true;
    megaColGroup.add(col);
  }
  escalatorGroup.add(megaColGroup);
  pbGroup.add(escalatorGroup);

  // Grand Concave South Entrance Portico (aligned right below Domo Central!)
  const southPortico = new THREE.Group();
  southPortico.position.set(-16.8, 0, 34.0);
  const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(19, 0.56, 5.2), limestoneMat);
  porticoRoof.position.set(0, 5.4, 1.8);
  porticoRoof.castShadow = true;
  for (const cx of [-8.2, -2.8, 2.8, 8.2]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 5.4, 14), limestoneMat);
    col.position.set(cx, 2.7, 3.8);
    col.castShadow = true;
    southPortico.add(col);
  }
  const signTex = createFasciaSignTexture('PLAZA GALERÍAS GUADALAJARA', '#b0415c');
  const signCaseMat = new THREE.MeshStandardMaterial({ color: 0x182232, roughness: 0.45 });
  const signFaceMat = new THREE.MeshStandardMaterial({
    map: signTex,
    emissiveMap: signTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.42,
    roughness: 0.3,
  });
  const galeriasSign = new THREE.Mesh(
    new THREE.BoxGeometry(14.8, 1.38, 0.4),
    [signCaseMat, signCaseMat, signCaseMat, signCaseMat, signFaceMat, signCaseMat]
  );
  galeriasSign.position.set(0, 6.14, 4.35);
  southPortico.add(porticoRoof, galeriasSign);
  pbGroup.add(southPortico);

  // REAL Liverpool Iconic Curved Green-Tinted Glass Entrance Bows (East on Av. Sanzio + North on NE Lot!)
  const livGreenGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x73c2b3,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.56,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const livVestibule = new THREE.Group();
  livVestibule.position.set(84.6, 0, 13.8);
  const livBowEast = new THREE.Mesh(
    new THREE.CylinderGeometry(4.8, 4.8, 9.6, 24, 1, true, 0, Math.PI),
    livGreenGlassMat
  );
  livBowEast.position.set(0, 4.8, 0);
  const livCanopy = new THREE.Mesh(
    new THREE.CylinderGeometry(5.0, 5.0, 0.46, 24, 1, false, 0, Math.PI),
    limestoneMat
  );
  livCanopy.position.set(0, 9.7, 0);
  for (let a = -1.2; a <= 1.2; a += 0.6) {
    const mullion = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 9.6, 8), chromeMat);
    mullion.position.set(Math.cos(a) * 4.82, 4.8, Math.sin(a) * 4.82);
    livVestibule.add(mullion);
  }
  livVestibule.add(livBowEast, livCanopy);

  const livNorthBow = new THREE.Group();
  livNorthBow.position.set(64.5, 0, -14.8);
  const livBowN = new THREE.Mesh(
    new THREE.CylinderGeometry(9.6, 9.6, 9.6, 28, 1, true, Math.PI * 0.5, Math.PI),
    livGreenGlassMat
  );
  livBowN.scale.set(1.0, 1, 0.36);
  livBowN.position.set(0, 4.8, 0);
  const livBowNCap = new THREE.Mesh(
    new THREE.CylinderGeometry(9.8, 9.8, 0.42, 28, 1, false, Math.PI * 0.5, Math.PI),
    limestoneMat
  );
  livBowNCap.scale.set(1.0, 1, 0.36);
  livBowNCap.position.set(0, 9.7, 0);
  livNorthBow.add(livBowN, livBowNCap);

  // Iconic White NE Entrance Tower with Magenta lowercase "g" Galerías Medallion!
  const neTowerGroup = new THREE.Group();
  neTowerGroup.position.set(42.0, 0, -16.2);
  const towerWall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 16.5, 1.4), limestoneMat);
  towerWall.position.y = 8.25;
  const gMedallionTex = createGaleriasMedallionTexture();
  const gPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshStandardMaterial({ map: gMedallionTex, roughness: 0.35 })
  );
  gPlaque.position.set(0, 11.4, -0.76);
  gPlaque.rotation.y = Math.PI;
  neTowerGroup.add(towerWall, gPlaque);

  pbGroup.add(livVestibule, livNorthBow, neTowerGroup);
  scene.add(pbGroup);

  // =========================================================================
  // 3. N2 — PRIMER NIVEL (1N · 2DO PISO, y = 6.2)
  // =========================================================================
  const n2Group = new THREE.Group();
  n2Group.name = 'Level_N2';
  n2Group.position.y = 6.2;

  const n2SlabGeo = new THREE.ExtrudeGeometry(buildFloorShape('N2'), {
    depth: 0.56,
    bevelEnabled: true,
    bevelSize: 0.18,
    bevelThickness: 0.12,
    bevelSegments: 2,
  });
  n2SlabGeo.rotateX(Math.PI / 2);
  n2SlabGeo.translate(0, -0.12, 0);
  scaleShapeUVs(n2SlabGeo, 0.012);

  const n2Slab = new THREE.Mesh(n2SlabGeo, [floorMatN2, slabEdgeMat]);
  n2Slab.receiveShadow = true;
  n2Slab.castShadow = true;
  n2Group.add(n2Slab);

  // REAL 2nd-Level Zona Gourmet Terrace (1N — Hooters & McCarthy's)
  if (mallData.companionPolys?.gourmet_pavilion?.length >= 3) {
    const gpN2Geo = new THREE.ExtrudeGeometry(shapeFromPoly(mallData.companionPolys.gourmet_pavilion), {
      depth: 0.48,
      bevelEnabled: false,
    });
    gpN2Geo.rotateX(Math.PI / 2);
    scaleShapeUVs(gpN2Geo, 0.012);
    const gpN2Mesh = new THREE.Mesh(gpN2Geo, [floorMatN2, slabEdgeMat]);
    gpN2Mesh.receiveShadow = true;
    gpN2Mesh.castShadow = true;
    n2Group.add(gpN2Mesh);
  }
  const gourmetDeckN2 = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.36, 42.2),
    new THREE.MeshStandardMaterial({ map: woodDeckTex, roughness: 0.72 })
  );
  gourmetDeckN2.position.set(20.8, -0.14, -65.2);
  gourmetDeckN2.receiveShadow = true;
  const gourmetRailE = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 42.2), glassRailMat);
  gourmetRailE.position.set(23.9, 0.52, -65.2);
  const gourmetHandrailE = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 42.2), chromeMat);
  gourmetHandrailE.position.set(23.9, 1.06, -65.2);
  n2Group.add(gourmetDeckN2, gourmetRailE, gourmetHandrailE);

  for (const z of [-49.5, -59.5, -70.0, -80.2]) {
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.8, 0.28), woodMat);
    pL.position.set(18.6, 1.9, z);
    const pR = pL.clone();
    pR.position.x = 23.2;
    const beam = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.24, 0.36), woodMat);
    beam.position.set(20.9, 3.85, z);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), warmGlowMat);
    lantern.position.set(20.9, 3.55, z);
    n2Group.add(pL, pR, beam, lantern);
  }
  const pergolaSlatMat = new THREE.MeshStandardMaterial({ color: 0x8a6443, roughness: 0.76 });
  for (let pz = -82.5; pz <= -47.5; pz += 2.6) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.12, 0.26), pergolaSlatMat);
    slat.position.set(20.9, 4.02, pz);
    n2Group.add(slat);
  }

  const gormStair = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.35, 9.6),
    new THREE.MeshStandardMaterial({ color: 0xdbe0e6, roughness: 0.55 })
  );
  gormStair.position.set(20.6, 3.1, -47.0);
  gormStair.rotation.x = 0.62;
  pbGroup.add(gormStair);

  addAtriumAndEscalatorBalustrades(n2Group, 'N2');

  // REAL Interior White Pedestrian Cross-Bridge spanning Plaza Oriente Atrium on 1N!
  const n2CrossBridge = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.44, 5.2), floorMatN2);
  n2CrossBridge.position.set(28.5, -0.22, 13.5);
  const n2BridgeGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 4.6), glassRailMat);
  n2BridgeGlassL.position.set(26.85, 0.52, 13.5);
  const n2BridgeGlassR = n2BridgeGlassL.clone();
  n2BridgeGlassR.position.x = 30.15;
  n2Group.add(n2CrossBridge, n2BridgeGlassL, n2BridgeGlassR);

  // Iconic Plaza Galerías Chrome Balcony Uplight Lamp Posts aligned to exact SVG atrium rims!
  const lampHoodMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff8e7,
    emissiveIntensity: 0.48,
    roughness: 0.25,
  });
  function addBalconyLampPosts(targetGroup, pts) {
    for (const [lx, lz] of pts) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 3.2, 6), chromeMat);
      pole.position.set(lx, 1.6, lz);
      const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.24, 0.52, 10, 1, true), lampHoodMat);
      hood.position.set(lx, 3.25, lz);
      targetGroup.add(pole, hood);
    }
  }
  const atriumLampCoords = [
    [25.5, 11.1], [31.5, 11.1], [25.5, 15.9], [31.5, 15.9],
    [-80.5, 1.0], [-87.0, 1.0], [-80.5, 7.4], [-87.0, 7.4],
  ];
  addBalconyLampPosts(n2Group, atriumLampCoords);

  const n2EscalatorGroup = new THREE.Group();
  n2EscalatorGroup.name = 'VerticalCirculation_N2';
  for (const esc of arch.escalators) {
    if (esc.floors && !esc.floors.includes('N2')) continue;
    const eg = createEscalatorMesh(chromeMat, glassRailMat, esc.w, escalatorBands);
    eg.position.set(esc.x, 0, esc.z);
    n2EscalatorGroup.add(eg);
  }
  n2Group.add(n2EscalatorGroup);

  for (const [bx, bz] of [[12.0, 13.2], [-46.5, 5.0], [-58.4, -15.0]]) {
    n2Group.add(createMallBench(bx, bz, woodMat, chromeMat));
  }
  scene.add(n2Group);

  // =========================================================================
  // 4. N3 — SEGUNDO NIVEL (2N · NIVEL TERRAZA: CINÉPOLIS + FOOD COURT SURESTE, y = 12.4)
  // =========================================================================
  const n3Group = new THREE.Group();
  n3Group.name = 'Level_N3';
  n3Group.position.y = 12.4;

  const n3SlabGeo = new THREE.ExtrudeGeometry(buildFloorShape('N3'), {
    depth: 0.56,
    bevelEnabled: true,
    bevelSize: 0.18,
    bevelThickness: 0.12,
    bevelSegments: 2,
  });
  n3SlabGeo.rotateX(Math.PI / 2);
  n3SlabGeo.translate(0, -0.12, 0);
  scaleShapeUVs(n3SlabGeo, 0.012);

  const n3Slab = new THREE.Mesh(n3SlabGeo, [floorMatN3, slabEdgeMat]);
  n3Slab.receiveShadow = true;
  n3Slab.castShadow = true;
  n3Group.add(n3Slab);

  addAtriumAndEscalatorBalustrades(n3Group, 'N3');
  addBalconyLampPosts(n3Group, atriumLampCoords);

  // ICONIC VERTICAL HANGING "g PLAZA GALERÍAS" FABRIC BANNERS dropping into exact SVG triple-height atriums!
  const bannerMeshes = [];
  const bannerSpecs = [
    { x:  28.5, z: 11.4, word: 'STYLE',       bg: '#c81e5a' },
    { x:  28.5, z: 15.6, word: 'FASHION',     bg: '#1d5fa8' },
    { x: -17.3, z:  7.2, word: 'PERSONALITY', bg: '#178055' },
    { x: -17.3, z: 18.2, word: 'DELICIOUS',   bg: '#d9921e' },
    { x: -83.8, z:  1.4, word: 'STYLE',       bg: '#c81e5a' },
  ];
  bannerSpecs.forEach((bs, idx) => {
    const bTex = createAtriumBannerTexture(bs.word, bs.bg);
    const bMat = new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.65, side: THREE.DoubleSide });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.4), bMat);
    banner.position.set(bs.x, 0.9, bs.z);
    banner.userData.phase = idx * 1.3;
    n3Group.add(banner);
    bannerMeshes.push(banner);
  });

  // REAL Food Court N3 (Nivel Terraza — South-East U-shaped hall surrounded by FF-01..FF-20!)
  const dt = arch.diningTerrace;
  const diningFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(dt.w, dt.d),
    new THREE.MeshStandardMaterial({
      color: 0xfbf2e4,
      roughness: 0.42,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  diningFloor.rotation.x = -Math.PI / 2;
  diningFloor.position.set(dt.x, 0.06, dt.z);
  diningFloor.receiveShadow = true;
  n3Group.add(diningFloor);

  // Exposed white architectural steel ceiling trusses spanning the REAL South-East Food Court hall!
  const fcTrussMat = new THREE.MeshStandardMaterial({ color: 0xe6ebf2, roughness: 0.42, metalness: 0.25 });
  for (let tz = dt.z - 5.5; tz <= dt.z + 5.5; tz += 3.6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(dt.w + 2.0, 0.42, 0.26), fcTrussMat);
    beam.position.set(dt.x, 4.75, tz);
    n3Group.add(beam);
  }

  const tableTopGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.09, 14);
  const tableLegGeo = new THREE.CylinderGeometry(0.08, 0.22, 0.78, 8);
  const tableMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const chairGeo = new THREE.BoxGeometry(0.36, 0.52, 0.36);
  const chairMat = new THREE.MeshStandardMaterial({ color: 0xbf7338, roughness: 0.55 });
  for (const tx of [dt.x - 3.6, dt.x, dt.x + 3.6]) {
    for (const tz of [dt.z - 4.4, dt.z - 1.2, dt.z + 2.0, dt.z + 5.0]) {
      const top = new THREE.Mesh(tableTopGeo, tableMat);
      top.position.set(tx, 0.82, tz);
      const leg = new THREE.Mesh(tableLegGeo, chromeMat);
      leg.position.set(tx, 0.41, tz);
      const c1 = new THREE.Mesh(chairGeo, chairMat);
      c1.position.set(tx - 0.8, 0.3, tz);
      const c2 = new THREE.Mesh(chairGeo, chairMat);
      c2.position.set(tx + 0.8, 0.3, tz);
      n3Group.add(top, leg, c1, c2);
    }
  }

  // Clean Amenity Kiosks distributed across PB, N2 & N3
  for (const am of mallData.amenities) {
    const parent = am.floor === 'N3' ? n3Group : am.floor === 'N2' ? n2Group : pbGroup;
    const color = am.type === 'wc' ? 0x0284c7 : 0xb0415c;
    const kiosk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.96, 1.1, 18),
      new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.16 })
    );
    kiosk.position.set(am.x, 0.55, am.z);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.94, 0.94, 0.1, 18),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })
    );
    cap.position.set(am.x, 1.14, am.z);
    parent.add(kiosk, cap);
  }
  scene.add(n3Group);

  // =========================================================================
  // 5. 3-STORY EXTERIOR ARCHITECTURAL CURTAIN-WALL ENVELOPE (h = 17.4)
  // =========================================================================
  const facadeGroup = new THREE.Group();
  facadeGroup.name = 'Exterior_Facade';

  const wallHeight = 17.4;
  const fPts = mallData.footprint;
  for (let i = 0; i < fPts.length; i++) {
    const a = fPts[i];
    const b = fPts[(i + 1) % fPts.length];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.8) continue;
    const mx = (a[0] + b[0]) * 0.5;
    const mz = (a[1] + b[1]) * 0.5;
    const angle = -Math.atan2(dz, dx);

    const glassPanel = new THREE.Mesh(new THREE.PlaneGeometry(len, wallHeight - 1.2), facadeGlassMat);
    glassPanel.position.set(mx, wallHeight * 0.5, mz);
    glassPanel.rotation.y = angle;
    facadeGroup.add(glassPanel);

    const topBand = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.9, 0.38), limestoneMat);
    topBand.position.set(mx, wallHeight - 0.15, mz);
    topBand.rotation.y = angle;
    const midBand1 = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.42, 0.34), slabEdgeMat);
    midBand1.position.set(mx, 6.2, mz);
    midBand1.rotation.y = angle;
    const midBand2 = midBand1.clone();
    midBand2.position.y = 12.4;
    facadeGroup.add(topBand, midBand1, midBand2);
  }
  scene.add(facadeGroup);

  // =========================================================================
  // 6. ROOF — EXACT SVG-ALIGNED WEST BARREL VAULT, DOMO CENTRAL SPIDER DOME,
  //    EAST PYRAMIDAL SKYLIGHT & LIVERPOOL 4x10 SOLAR ROOF DECK!
  // =========================================================================
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Roof_Skylights';
  roofGroup.position.y = 17.6;

  const tensileMembraneMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fbff,
    roughness: 0.22,
    metalness: 0.06,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const westVaultMat = new THREE.MeshStandardMaterial({
    color: 0xebeff4,
    roughness: 0.28,
    metalness: 0.25,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const skylightGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff2fe,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const steelTrussMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.3,
    metalness: 0.55,
  });

  // REAL West Cylindrical Barrel Vault running West from Domo Central -> Cinépolis (exact z = 4.6)!
  const westVaultLen = 68;
  const westVaultGeo = new THREE.CylinderGeometry(6.6, 6.6, westVaultLen, 28, 1, true, 0, Math.PI);
  westVaultGeo.rotateZ(Math.PI / 2);
  const westVault = new THREE.Mesh(westVaultGeo, westVaultMat);
  westVault.position.set(-62, -0.25, 4.6);
  westVault.scale.set(1, 0.56, 1);
  roofGroup.add(westVault);

  for (let x = -94; x <= -30; x += 6.4) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(6.64, 0.15, 8, 24, Math.PI), steelTrussMat);
    rib.rotation.y = Math.PI / 2;
    rib.position.set(x, -0.25, 4.6);
    rib.scale.set(1, 0.56, 1);
    roofGroup.add(rib);
  }
  const westCap = new THREE.Mesh(new THREE.CircleGeometry(6.6, 24, 0, Math.PI), westVaultMat);
  westCap.rotation.y = -Math.PI / 2;
  westCap.position.set(-96, -0.25, 4.6);
  westCap.scale.set(1, 0.56, 1);
  roofGroup.add(westCap);

  // REAL Domo Central Circular Spider Dome + Tension Spire Masts at exact SVG (-17.3, 12.7)!
  const centralDome = createTensionedSpiderDome(10.8, 1.0, 1.0, 6.2, tensileMembraneMat, steelTrussMat, warmGlowMat);
  centralDome.position.set(-17.3, -0.25, 12.7);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 4.8, 6), steelTrussMat);
    mast.position.set(-17.3 + Math.cos(a) * 10.6, 2.1, 12.7 + Math.sin(a) * 10.6);
    roofGroup.add(mast);
  }

  // Iconic Silver-White Monumental Pyramidal Skylight Prism over Plaza Oriente / Food Court (26.5, 14.5)!
  const eastPyramidMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8edf4,
    roughness: 0.22,
    metalness: 0.28,
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const eastPyramid = new THREE.Mesh(new THREE.ConeGeometry(12.2, 7.2, 4), eastPyramidMat);
  eastPyramid.rotation.y = Math.PI / 4;
  eastPyramid.position.set(26.5, 3.35, 14.5);
  eastPyramid.scale.set(1.18, 1.0, 0.92);
  roofGroup.add(centralDome, eastPyramid);

  // REAL Liverpool Iconic 4x10 Photovoltaic Solar-Panel Roof Deck aligned to exact SVG Liverpool!
  const solarDayTex = createSolarRoofTexture(false);
  let solarNightTex = null;
  const solarRoofMat = new THREE.MeshStandardMaterial({
    map: solarDayTex,
    roughness: 0.42,
    metalness: 0.18,
  });
  const liverpoolSolarDeck = new THREE.Mesh(new THREE.BoxGeometry(36.0, 0.38, 52.0), solarRoofMat);
  liverpoolSolarDeck.position.set(64.5, 0.05, 13.5);
  liverpoolSolarDeck.castShadow = true;
  liverpoolSolarDeck.receiveShadow = true;
  roofGroup.add(liverpoolSolarDeck);

  // Architectural white-membrane anchor roof caps & HVAC penthouses aligned to EXACT SVG Sears & Cinépolis!
  const anchorRoofMat = new THREE.MeshStandardMaterial({
    color: 0xeff2f6,
    roughness: 0.58,
    metalness: 0.06,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
  });
  const hvacMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.52, metalness: 0.25 });

  const searsRoof = new THREE.Mesh(new THREE.BoxGeometry(38.0, 0.36, 32.0), anchorRoofMat);
  searsRoof.position.set(-15.5, 0.04, -22.0);
  const cineRoof = new THREE.Mesh(new THREE.BoxGeometry(33.0, 0.42, 56.0), anchorRoofMat);
  cineRoof.position.set(-114.0, 0.58, 4.6);
  roofGroup.add(searsRoof, cineRoof);

  for (const [hx, hy, hz, hw, hh, hd] of [
    [-22.0, 0.65, -24.0, 5.2, 1.0, 3.4],
    [ -8.5, 0.65, -20.0, 4.4, 0.9, 3.0],
    [-118.0, 1.25, -8.5, 6.2, 1.1, 4.2],
    [-118.0, 1.25, 12.5, 6.2, 1.1, 4.2],
  ]) {
    const unit = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, hd), hvacMat);
    unit.position.set(hx, hy, hz);
    roofGroup.add(unit);
  }

  scene.add(roofGroup);

  let currentViewMode = 'ALL';
  let isExplodedMode = false;

  function applySlabOpacity(mat, op) {
    mat.opacity = op;
    const needTrans = op < 0.99;
    if (mat.transparent !== needTrans) {
      mat.transparent = needTrans;
      mat.depthWrite = !needTrans;
      mat.needsUpdate = true;
    }
  }

  return {
    desnivelGroup,
    pbGroup,
    n2Group,
    n3Group,
    n2Slab,
    n3Slab,
    facadeGroup,
    roofGroup,
    escalatorGroup,
    n2EscalatorGroup,
    setUpperSlabOpacity(op) {
      applySlabOpacity(floorMatN2, op);
      applySlabOpacity(floorMatN3, op);
    },
    setViewFlags({ exploded, activeFloor }) {
      isExplodedMode = exploded;
      currentViewMode = activeFloor;
      n2Slab.castShadow = !exploded;
      n3Slab.castShadow = !exploded;

      const pbOnly = activeFloor === 'PB';
      const n2Only = activeFloor === 'N2';
      for (const es of elevatorShaftGroups) {
        if (es.startsAtN2) {
          es.group.visible = !pbOnly;
        } else {
          es.group.scale.y = pbOnly ? 0.32 : 1.0;
        }
      }
      megaColGroup.scale.y = pbOnly ? 0.32 : 1.0;
      megaColGroup.visible = !exploded;
      for (const escM of pbEscalatorMeshes) {
        escM.scale.y = pbOnly ? 0.66 : 1.0;
      }
      n2EscalatorGroup.children.forEach((ch) => {
        ch.scale.y = n2Only ? 0.66 : 1.0;
      });
      gormStair.visible = !exploded && !pbOnly;
      southPortico.visible = !exploded;
      neTowerGroup.visible = !exploded && !pbOnly;
      livVestibule.visible = !exploded;
      livNorthBow.visible = !exploded;
    },
    update(elapsed) {
      for (const es of elevatorShaftGroups) {
        const t = (Math.sin(elapsed * 0.42 + es.cabin.userData.phase) + 1) * 0.5;
        const maxTravel = es.startsAtN2
          ? 7.2
          : currentViewMode === 'PB'
          ? 3.0
          : isExplodedMode
          ? 12.2
          : 13.0;
        es.cabin.position.y = 1.6 + t * maxTravel;
      }
      for (const bn of bannerMeshes) {
        bn.rotation.y = Math.sin(elapsed * 1.15 + bn.userData.phase) * 0.14;
      }
      for (const band of escalatorBands) {
        const p = ((elapsed * 0.42 * band.dir + band.offset) % 1 + 1) % 1;
        band.mesh.position.x = (p - 0.5) * band.diag;
      }
    },
    setTheme(isNight) {
      floorMatPB.map = isNight ? travertineNight : travertineDay;
      floorMatN2.map = isNight ? travertineNight : travertineDay;
      floorMatN3.map = isNight ? travertineNight : travertineDay;
      slabEdgeMat.color.setHex(isNight ? 0x263449 : 0xdbe0e6);
      retainWallMat.color.setHex(isNight ? 0x2a364a : 0xb8c0ca);
      desnivelColMat.color.setHex(isNight ? 0x475569 : 0xcbd5e1);
      limestoneMat.color.setHex(isNight ? 0x283548 : 0xf4f2ec);
      runnerMat.color.setHex(isNight ? 0x182132 : 0xebe5da);
      tensileMembraneMat.color.setHex(isNight ? 0x93c5fd : 0xf8fbff);
      tensileMembraneMat.opacity = isNight ? 0.30 : 0.44;
      westVaultMat.color.setHex(isNight ? 0x334155 : 0xebeff4);
      westVaultMat.opacity = isNight ? 0.68 : 0.78;
      if (isNight && !solarNightTex) solarNightTex = createSolarRoofTexture(true);
      solarRoofMat.map = isNight ? solarNightTex : solarDayTex;
      anchorRoofMat.color.setHex(isNight ? 0x263449 : 0xeff2f6);
      hvacMat.color.setHex(isNight ? 0x334155 : 0xcbd5e1);
      eastPyramidMat.color.setHex(isNight ? 0x334155 : 0xe8edf4);
      lampHoodMat.emissiveIntensity = isNight ? 1.85 : 0.48;
      skylightGlassMat.color.setHex(isNight ? 0x38bdf8 : 0xdff2fe);
      facadeGlassMat.color.setHex(isNight ? 0x38bdf8 : 0xcbe5f7);
      facadeGlassMat.opacity = isNight ? 0.19 : 0.22;
      warmGlowMat.emissiveIntensity = isNight ? 2.4 : 0.55;
    },
  };
}

function createTensionedSpiderDome(radius, sx, sz, height, membraneMat, steelMat, glowMat) {
  const g = new THREE.Group();
  const baseGroup = new THREE.Group();
  baseGroup.scale.set(sx, 1, sz);

  const drum = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.36, 10, 40), steelMat);
  drum.rotation.x = Math.PI / 2;
  baseGroup.add(drum);

  const cove = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.94, 0.12, 8, 36), glowMat);
  cove.rotation.x = Math.PI / 2;
  cove.position.y = -0.18;
  baseGroup.add(cove);

  const domeShell = new THREE.Group();
  domeShell.scale.set(1, height / radius, 1);

  const membrane = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
    membraneMat
  );
  domeShell.add(membrane);

  const ribGeo = new THREE.TorusGeometry(radius, 0.11, 6, 28, Math.PI);
  for (let i = 0; i < 8; i++) {
    const rib = new THREE.Mesh(ribGeo, steelMat);
    rib.rotation.y = (i / 8) * Math.PI;
    domeShell.add(rib);
  }

  for (const angle of [Math.PI * 0.16, Math.PI * 0.34]) {
    const ringR = radius * Math.cos(angle);
    const ringY = radius * Math.sin(angle);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.08, 6, 32), steelMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ringY;
    domeShell.add(ring);
  }

  const oculus = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.16, 0.16, 8, 24), steelMat);
  oculus.rotation.x = Math.PI / 2;
  oculus.position.y = radius * 0.985;
  domeShell.add(oculus);

  baseGroup.add(domeShell);
  g.add(baseGroup);
  return g;
}

function createMallBench(x, z, woodMat, chromeMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.72), woodMat);
  seat.position.y = 0.48;
  seat.castShadow = true;
  const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.6), chromeMat);
  leg1.position.set(-0.9, 0.23, 0);
  const leg2 = leg1.clone();
  leg2.position.x = 0.9;
  g.add(seat, leg1, leg2);
  return g;
}

function createDirectoryTotem(x, z, chromeMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.95, 0.22), chromeMat);
  frame.position.y = 0.98;
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 1.25, 0.26),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.72,
      roughness: 0.14,
    })
  );
  screen.position.y = 1.12;
  g.add(frame, screen);
  return g;
}

function createEscalatorMesh(chromeMat, glassMat, spanW = 5.8, escalatorBands = null) {
  const g = new THREE.Group();
  const len = Math.max(4.4, spanW - 0.8);
  const h = 6.2;
  const angle = Math.atan2(h, len);
  const diag = Math.hypot(len, h);

  const plateMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.38, metalness: 0.72 });
  const pLow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 2.4), plateMat);
  pLow.position.set(-len / 2 - 0.35, 0.04, 0);
  const pHigh = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 2.4), plateMat);
  pHigh.position.set(len / 2 + 0.35, h + 0.04, 0);
  g.add(pLow, pHigh);

  const treadMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.72 });
  const treadGeo = new THREE.BoxGeometry(0.45, 0.08, 0.78);

  [-0.62, 0.62].forEach((offset, sideIdx) => {
    const run = new THREE.Group();
    run.position.set(0, h / 2, offset);
    run.rotation.z = angle;

    const steps = new THREE.Mesh(
      new THREE.BoxGeometry(diag, 0.38, 0.96),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.45 })
    );
    const side1 = new THREE.Mesh(new THREE.BoxGeometry(diag, 0.86, 0.07), glassMat);
    side1.position.set(0, 0.62, 0.5);
    const side2 = side1.clone();
    side2.position.z = -0.5;

    const rail1 = new THREE.Mesh(new THREE.BoxGeometry(diag, 0.11, 0.11), chromeMat);
    rail1.position.set(0, 1.06, 0.5);
    const rail2 = rail1.clone();
    rail2.position.z = -0.5;

    run.add(steps, side1, side2, rail1, rail2);

    if (escalatorBands) {
      const dir = sideIdx === 0 ? 1 : -1;
      for (let k = 0; k < 3; k++) {
        const marker = new THREE.Mesh(treadGeo, treadMat);
        marker.position.set(0, 0.22, 0);
        run.add(marker);
        escalatorBands.push({ mesh: marker, diag: diag * 0.9, dir, offset: k / 3 });
      }
    }
    g.add(run);
  });
  return g;
}

function scaleShapeUVs(geometry, scale) {
  const uv = geometry.attributes.uv;
  if (!uv) return;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * scale, uv.getY(i) * scale);
  }
  uv.needsUpdate = true;
}
