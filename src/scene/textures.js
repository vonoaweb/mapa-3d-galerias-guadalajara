import * as THREE from 'three';

/**
 * Real Plaza Galerías Guadalajara polished cream-beige veined travertine marble flooring
 * (Matched directly to real interior photos: interior_domo_1/2/3)
 */
export function createTravertineTexture(isNight = false) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = isNight ? '#1c2536' : '#efe6d5';
  ctx.fillRect(0, 0, size, size);

  const tiles = 8;
  const step = size / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      const shade = ((x * 11 + y * 17) % 9) - 4;
      const warm = ((x * 5 + y * 3) % 3) * 3;
      if (isNight) {
        ctx.fillStyle = `rgb(${28 + shade}, ${37 + shade}, ${53 + shade})`;
      } else {
        ctx.fillStyle = `rgb(${238 + shade + warm}, ${227 + shade + Math.round(warm * 0.6)}, ${206 + shade})`;
      }
      ctx.fillRect(x * step + 1, y * step + 1, step - 2, step - 2);

      // Subtle travertine mineral veining seen in real floor photos
      ctx.fillStyle = isNight ? 'rgba(255,255,255,0.02)' : 'rgba(182,158,122,0.12)';
      ctx.fillRect(x * step + 4, y * step + ((x * 19 + y * 7) % 44) + 6, step - 10, 2.5);
    }
  }

  ctx.strokeStyle = isNight ? 'rgba(255,255,255,0.045)' : 'rgba(155,138,112,0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= tiles; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Real Plaza Galerías hanging atrium fabric banners (matched to interior_pisos_1 & ov_Plaza_5!)
 */
export function createAtriumBannerTexture(word, bgHex) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 384;
  const ctx = c.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 384);

  // Subtle diagonal stripe graphic at bottom
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  for (let y = 260; y < 384; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y - 34);
    ctx.lineTo(128, y - 20);
    ctx.lineTo(0, y + 14);
    ctx.closePath();
    ctx.fill();
  }

  // Iconic lowercase circular "g" emblem near top
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(64, 58, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('g', 64, 54);

  ctx.font = '700 10px "Inter", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText('PLAZA GALERÍAS', 64, 102);

  // Vertical keyword (STYLE / FASHION / PERSONALITY / DELICIOUS)
  ctx.save();
  ctx.translate(64, 224);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(word, 0, 0, 200);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Iconic white exterior wall plaque with magenta lowercase "g" (matched to mapa_interior_4.png & wiki_41!)
 */
export function createGaleriasMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f4ef';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#d42264';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#d42264';
  ctx.font = '700 148px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('g', 128, 118);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Subtle warm architectural timber terrace texture for Zona Gourmet exterior
 */
export function createWoodDeckTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8b092';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 16; i++) {
    const y = i * 16;
    const tone = (i % 3) * 4 - 4;
    ctx.fillStyle = `rgb(${200 + tone}, ${176 + tone}, ${146 + tone})`;
    ctx.fillRect(0, y, 256, 14.5);
    ctx.fillStyle = 'rgba(72,56,38,0.16)';
    ctx.fillRect(0, y + 14.5, 256, 1.5);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Realistic urban asphalt parking lot texture with crisp white bay markings
 */
export function createParkingTexture(isNight = false) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = isNight ? '#151e2c' : '#6c7583';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle asphalt aggregate texture
  ctx.fillStyle = isNight ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.045)';
  for (let i = 0; i < 320; i++) {
    ctx.fillRect((i * 53) % 256, (i * 97) % 256, 2, 2);
  }
  ctx.fillStyle = isNight ? 'rgba(0,0,0,0.12)' : 'rgba(15,23,42,0.08)';
  for (let i = 0; i < 220; i++) {
    ctx.fillRect((i * 71 + 19) % 256, (i * 43 + 11) % 256, 2, 2);
  }

  ctx.strokeStyle = isNight ? 'rgba(226,232,240,0.22)' : 'rgba(248,250,252,0.52)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(256, 128);
  ctx.stroke();

  for (let x = 0; x <= 256; x += 42.66) {
    ctx.beginPath();
    ctx.moveTo(x, 54);
    ctx.lineTo(x, 202);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Real Liverpool Galerías Guadalajara rooftop: crisp white membrane with 4x10 solar panel arrays!
 */
export function createSolarRoofTexture(isNight = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d');

  ctx.fillStyle = isNight ? '#1e293b' : '#f1f3f6';
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle architectural parapet & roof border
  ctx.strokeStyle = isNight ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 492, 1004);

  // 4 parallel columns x 10 rows of photovoltaic solar arrays (exact match to satellite photo!)
  const cols = 4;
  const rows = 10;
  const marginX = 48;
  const marginY = 76;
  const gapX = 22;
  const gapY = 20;
  const panelW = (512 - marginX * 2 - gapX * (cols - 1)) / cols;
  const panelH = (1024 - marginY * 2 - gapY * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const px = marginX + col * (panelW + gapX);
      const py = marginY + r * (panelH + gapY);

      // Subtle cast shadow
      ctx.fillStyle = isNight ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.16)';
      ctx.fillRect(px + 4, py + 5, panelW, panelH);

      // Photovoltaic cell block
      const grad = ctx.createLinearGradient(px, py, px + panelW, py + panelH);
      grad.addColorStop(0, isNight ? '#1e3a5f' : '#2d3b4e');
      grad.addColorStop(1, isNight ? '#0f1f36' : '#1e293b');
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, panelW, panelH);

      // Fine silver cell grid
      ctx.strokeStyle = isNight ? 'rgba(148,163,184,0.22)' : 'rgba(203,213,225,0.34)';
      ctx.lineWidth = 1;
      for (let gx = 1; gx < 4; gx++) {
        const lx = px + (panelW * gx) / 4;
        ctx.beginPath();
        ctx.moveTo(lx, py);
        ctx.lineTo(lx, py + panelH);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(px, py + panelH * 0.5);
      ctx.lineTo(px + panelW, py + panelH * 0.5);
      ctx.stroke();
    }
  }

  // Subtle subtle Liverpool header wordmark on north fascia margin
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = isNight ? 'rgba(244,114,182,0.68)' : 'rgba(176,65,92,0.72)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIVERPOOL', 256, 38);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Luxury boutique architectural glass vitrine texture (dark bronze mullions + warm interior glow)
 */
export function createStorefrontTexture(accentHex = '#48629e') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#242f40';
  ctx.fillRect(0, 0, 256, 22);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 19, 256, 3);

  const grad = ctx.createLinearGradient(0, 22, 0, 118);
  grad.addColorStop(0, '#fdf9f2');
  grad.addColorStop(0.55, '#ede4d5');
  grad.addColorStop(1, '#cfc8bc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 22, 256, 96);

  for (const sx of [46, 128, 210]) {
    const sg = ctx.createRadialGradient(sx, 26, 2, sx, 64, 34);
    sg.addColorStop(0, 'rgba(255, 248, 228, 0.72)');
    sg.addColorStop(1, 'rgba(255, 248, 228, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - 34, 22, 68, 82);
  }

  ctx.fillStyle = 'rgba(30, 41, 59, 0.11)';
  ctx.fillRect(20, 68, 48, 46);
  ctx.fillRect(188, 68, 48, 46);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.06)';
  ctx.fillRect(96, 46, 64, 68);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.moveTo(26, 22);
  ctx.lineTo(62, 22);
  ctx.lineTo(30, 118);
  ctx.lineTo(-4, 118);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 22, 252, 94);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(86, 22);
  ctx.lineTo(86, 116);
  ctx.moveTo(170, 22);
  ctx.lineTo(170, 116);
  ctx.stroke();

  ctx.fillStyle = '#d6d2ca';
  ctx.fillRect(0, 116, 256, 12);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Refined architectural storefront fascia signboard mounted on corridor-facing portals
 */
export function createFasciaSignTexture(name, catColor) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 88;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#182232';
  ctx.fillRect(0, 0, 512, 88);
  ctx.fillStyle = catColor;
  ctx.fillRect(0, 78, 512, 10);

  let size = 38;
  ctx.font = `700 ${size}px "Plus Jakarta Sans", "Inter", sans-serif`;
  while (size > 18 && ctx.measureText(name.toUpperCase()).width > 452) {
    size -= 2;
    ctx.font = `700 ${size}px "Plus Jakarta Sans", "Inter", sans-serif`;
  }
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name.toUpperCase(), 256, 40, 460);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Memory-efficient, distortion-free architectural rooftop signage texture:
 * - Adaptive resolution by store tier (512 anchor / 384 flagship / 256 boutique -> ~5x lower VRAM!)
 * - Preserves TRUE aspect ratio (zero horizontal text compression!)
 * - Auto-rotates typography 90° along the long axis on narrow-deep boutiques (aspect < 0.62)
 *   so every boutique name stays large, crisp, and effortless to read!
 */
export function createUnitRoofTexture(store, catColor, isNight = false) {
  const maxDim = store.priority === 1 ? 512 : store.priority === 2 ? 384 : 256;
  const aspect = store.w / store.d;
  const cw = aspect >= 1 ? maxDim : Math.max(96, Math.round(maxDim * aspect));
  const ch = aspect >= 1 ? Math.max(96, Math.round(maxDim / aspect)) : maxDim;

  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');

  // Subtle architectural stone-tinted roof finish
  ctx.fillStyle = isNight
    ? blendHex(catColor, '#1e293b', 0.78)
    : blendHex(catColor, '#faf9f7', 0.87);
  ctx.fillRect(0, 0, cw, ch);

  // Delicate architectural seam lines on flagship anchors
  if (store.priority === 1) {
    ctx.strokeStyle = isNight ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)';
    ctx.lineWidth = 2;
    for (let x = cw * 0.25; x < cw; x += cw * 0.25) {
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, ch - 14);
      ctx.stroke();
    }
  }

  // Crisp hairline inner inset frame
  const minSide = Math.min(cw, ch);
  const pad = Math.max(5, Math.round(minSide * 0.048));
  ctx.strokeStyle = isNight ? blendHex(catColor, '#94a3b8', 0.48) : blendHex(catColor, '#cbd5e1', 0.55);
  ctx.lineWidth = Math.max(1.5, Math.round(minSide * 0.014));
  ctx.strokeRect(pad, pad, cw - pad * 2, ch - pad * 2);

  // Refined thin category accent bar along corridor-facing side ONLY
  ctx.fillStyle = catColor;
  const barT = Math.max(4, Math.round(minSide * 0.045));
  if (store.facing === 'S') ctx.fillRect(pad, ch - pad - barT, cw - pad * 2, barT);
  else if (store.facing === 'N') ctx.fillRect(pad, pad, cw - pad * 2, barT);
  else if (store.facing === 'W') ctx.fillRect(pad, pad, barT, ch - pad * 2);
  else if (store.facing === 'E') ctx.fillRect(cw - pad - barT, pad, barT, ch - pad * 2);
  else {
    ctx.fillRect(cw * 0.3, pad + 3, cw * 0.4, Math.max(4, barT * 0.85));
  }

  // Rotate typography 90° on narrow-deep boutiques (aspect < 0.62) so names use the long dimension!
  const rotateText = aspect < 0.62 && store.priority >= 3;
  // Special horizontal offset for Cinépolis so its West acoustic ridge monitors never touch the 'C'
  const shiftCenterX = store.slug === 'cinepolis' ? cw * 0.065 : 0;

  // Use exact interior pole of inaccessibility (polylabel) for concave/L-shaped polygons like Lefties & Smart Fit!
  const lu = typeof store.labelU === 'number' ? store.labelU : 0.5;
  const lv = typeof store.labelV === 'number' ? store.labelV : 0.5;
  const hasPole = typeof store.labelRadius === 'number' && store.labelRadius > 0;
  const radW = hasPole
    ? Math.max(cw * 0.34, Math.min(cw * Math.min(lu, 1 - lu) * 1.85, (store.labelRadius * 2.5 / Math.max(0.1, store.w)) * cw))
    : cw * (store.slug === 'cinepolis' ? 0.68 : 0.78);
  const radH = hasPole
    ? Math.max(ch * 0.30, Math.min(ch * Math.min(lv, 1 - lv) * 1.85, (store.labelRadius * 2.2 / Math.max(0.1, store.d)) * ch))
    : ch * (store.priority === 1 ? 0.46 : 0.62);

  ctx.save();
  ctx.translate(cw * lu + shiftCenterX, ch * lv);
  if (rotateText) ctx.rotate(-Math.PI / 2);

  const availW = rotateText ? radH : radW;
  const availH = rotateText ? radW : radH;

  const label = store.name;
  const words = label.split(/\s+/);
  let bestLines = [label];
  let bestSize = Math.min(store.priority === 1 ? 64 : store.priority === 2 ? 44 : 34, Math.floor(availH * 0.54));
  bestSize = Math.max(12, bestSize);

  for (let size = bestSize; size >= 11; size -= 2) {
    ctx.font = `700 ${size}px "Plus Jakarta Sans", "Inter", sans-serif`;
    const lines = wrapWords(ctx, words, availW);
    const totalH = lines.length * size * 1.16;
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    if (widest <= availW && totalH <= availH) {
      bestLines = lines;
      bestSize = size;
      break;
    }
    bestLines = lines;
    bestSize = size;
  }

  ctx.font = `700 ${bestSize}px "Plus Jakarta Sans", "Inter", sans-serif`;
  ctx.fillStyle = isNight ? '#f8fafc' : '#111827';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const lineH = bestSize * 1.16;
  const hasOfficialBadge = Boolean(
    store.officialLocal &&
      store.priority >= 2 &&
      store.officialLocal.length <= 12 &&
      minSide >= 96
  );
  const offsetSub = store.priority === 1 ? -bestSize * 0.16 : hasOfficialBadge ? -bestSize * 0.22 : 0;
  const startY = offsetSub - ((bestLines.length - 1) * lineH) / 2;
  bestLines.forEach((line, idx) => {
    ctx.fillText(line, 0, startY + idx * lineH, availW);
  });

  if (store.priority === 1 && minSide >= 220) {
    const idSize = Math.max(14, Math.round(bestSize * 0.27));
    ctx.font = `600 ${idSize}px "Inter", sans-serif`;
    ctx.fillStyle = isNight ? '#94a3b8' : '#64748b';
    const subLabel = store.threeLevels
      ? 'PB · 1N · 2N (3 PISOS)'
      : store.multiLevel
      ? 'PB · 1N (2 PISOS)'
      : store.floor === 'N3'
      ? '2N · 3ER PISO'
      : store.floor === 'N2'
      ? '1N · 2DO PISO'
      : 'PLANTA BAJA';
    ctx.fillText(subLabel, 0, startY + bestLines.length * lineH + idSize * 0.48, availW);
  } else if (hasOfficialBadge) {
    const badgeSize = Math.max(9, Math.min(18, Math.round(bestSize * 0.46)));
    ctx.font = `700 ${badgeSize}px "Inter", sans-serif`;
    const badgeText = store.officialLocal.toUpperCase();
    const tw = Math.min(availW * 0.88, ctx.measureText(badgeText).width + badgeSize * 1.1);
    const th = badgeSize * 1.48;
    const by = startY + bestLines.length * lineH + th * 0.22;
    const maxY = (rotateText ? cw : ch) * 0.42;
    if (by + th * 0.5 < maxY) {
      ctx.fillStyle = isNight ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.76)';
      ctx.strokeStyle = isNight ? blendHex(catColor, '#94a3b8', 0.35) : blendHex(catColor, '#64748b', 0.35);
      ctx.lineWidth = Math.max(1, badgeSize * 0.1);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-tw / 2, by - th / 2, tw, th, th * 0.45);
      else ctx.rect(-tw / 2, by - th / 2, tw, th);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isNight ? '#e2e8f0' : blendHex(catColor, '#0f172a', 0.45);
      ctx.fillText(badgeText, 0, by + 0.5, tw - 4);
    }
  }

  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = store.priority <= 2 ? 8 : 4;
  return tex;
}

/**
 * Refined matte alabaster roof label for neighboring Zapopan context buildings
 */
export function createContextSignTexture(name, isNight = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = isNight ? '#1e293b' : '#dfe4eb';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = isNight ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 488, 232);

  ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = isNight ? '#94a3b8' : '#64748b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name.toUpperCase(), 256, 128, 430);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Subtle architectural limestone & brass radial floor inlay medallion under Domo Central
 */
export function createAtriumMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  ctx.beginPath();
  ctx.arc(256, 256, 242, 0, Math.PI * 2);
  ctx.fillStyle = '#ece6db';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#c9b393';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 256, 198, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#b49b76';
  ctx.stroke();

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.translate(256, 256);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, -72);
    ctx.lineTo(0, -192);
    ctx.lineTo(-18, -72);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? 'rgba(180, 155, 118, 0.34)' : 'rgba(255, 255, 255, 0.48)';
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapWords(ctx, words, maxW) {
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width <= maxW || !current) {
      current = test;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function blendHex(hexA, hexB, ratioB) {
  const c = new THREE.Color(hexA);
  c.lerp(new THREE.Color(hexB), ratioB);
  return `#${c.getHexString()}`;
}
