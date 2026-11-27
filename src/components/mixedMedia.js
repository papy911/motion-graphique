// Bibliothèque de composants mixed-media éditoriaux pilotée par config/style.json.
import { clamp, lerp, invLerp, easeOutBack, easeOutExpo, easeOutCubic, mulberry32 } from '../engine/easings.js';

export function drawPaperBackground(ctx, W, H, variant = 'paperCream', style = {}, t = 0) {
  const pal = style.palette || {};
  ctx.save();
  if (variant === 'darkGrid') {
    ctx.fillStyle = pal.darkGrid || '#1C2128';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= W; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y <= H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  } else if (variant === 'blueFelt') {
    ctx.fillStyle = pal.blueFelt || '#1E4D7B';
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.5, H * 0.45, 80, W * 0.5, H * 0.5, 980);
    g.addColorStop(0, 'rgba(255,255,255,0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else if (variant === 'crimsonWallpaper') {
    ctx.fillStyle = pal.crimsonWallpaper || '#5E0E14';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < H; y += 96) {
      for (let x = 0; x < W; x += 96) {
        ctx.beginPath();
        ctx.ellipse(x + ((y / 96) % 2 ? 48 : 0), y, 18, 28, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // paperCream / newsprint
    ctx.fillStyle = variant === 'newsprint' ? (pal.newsprint || '#DFDBD2') : (pal.paperCream || '#EAE6DD');
    ctx.fillRect(0, 0, W, H);
    const rng = mulberry32(4242);
    ctx.strokeStyle = 'rgba(17,18,21,0.04)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 22; i++) {
      const y = rng() * H;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + (rng() - 0.5) * 90); ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawTornPaperEdge(ctx, x, y, w, h, seed = 7, fill = '#EAE6DD') {
  const rng = mulberry32(seed);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 18;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y);
  const steps = 18;
  for (let i = 1; i <= steps; i++) {
    ctx.lineTo(x + (w * i) / steps, y + (rng() - 0.5) * 14);
  }
  ctx.lineTo(x + w, y + h);
  for (let i = steps - 1; i >= 0; i--) {
    ctx.lineTo(x + (w * i) / steps, y + h + (rng() - 0.5) * 14);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawTape(ctx, x, y, angle = -0.35, w = 130, h = 42, color = 'rgba(242,201,76,0.58)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

export function drawClothesLine(ctx, W, y, sway = 0) {
  ctx.save();
  ctx.strokeStyle = '#C9B99B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, y - 35);
  ctx.quadraticCurveTo(W / 2, y + 45 + sway * 10, W + 20, y - 45);
  ctx.stroke();
  ctx.restore();
}

export function drawPolaroid(ctx, x, y, w, h, rot, img, label = '', hasPin = true, style = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#F7F5F0';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

  const pad = 26;
  const imgH = h - 110;
  if (img) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-w / 2 + pad, -h / 2 + pad, w - pad * 2, imgH);
    ctx.clip();
    ctx.drawImage(img, -w / 2 + pad, -h / 2 + pad, w - pad * 2, imgH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#E5E2DC';
    ctx.fillRect(-w / 2 + pad, -h / 2 + pad, w - pad * 2, imgH);
  }

  if (label) {
    ctx.fillStyle = style.palette?.ink || '#111215';
    ctx.font = `italic 700 44px ${style.fonts?.serif || 'Georgia, serif'}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, h / 2 - 46);
  }

  if (hasPin) {
    ctx.fillStyle = '#E2C9A2';
    ctx.fillRect(-14, -h / 2 - 46, 28, 72);
    ctx.fillStyle = '#9E8560';
    ctx.fillRect(-14, -h / 2 - 14, 28, 6);
  }
  ctx.restore();
}

export function drawGoldFrame(ctx, x, y, w, h, img, style = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 32;
  ctx.fillStyle = style.palette?.accentGold || '#C59B27';
  ctx.fillRect(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44);
  ctx.strokeStyle = '#8F6B10';
  ctx.lineWidth = 6;
  ctx.strokeRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#181A20';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  if (img) {
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
  }
  ctx.restore();
}

export function drawHangingLamp(ctx, x, y, sway = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway * 0.04);
  ctx.strokeStyle = '#222'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -400); ctx.lineTo(0, 0); ctx.stroke();
  // Warm cone light
  const cone = ctx.createRadialGradient(0, 40, 10, 0, 260, 420);
  cone.addColorStop(0, 'rgba(255,240,190,0.75)');
  cone.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = cone;
  ctx.beginPath(); ctx.moveTo(-26, 20); ctx.lineTo(26, 20); ctx.lineTo(360, 560); ctx.lineTo(-360, 560); ctx.closePath(); ctx.fill();
  // Shade + bulb
  ctx.fillStyle = '#8E8B82';
  ctx.beginPath(); ctx.moveTo(-70, 20); ctx.lineTo(70, 20); ctx.lineTo(24, -18); ctx.lineTo(-24, -18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFF6D6';
  ctx.beginPath(); ctx.arc(0, 32, 22, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawFormSheet(ctx, x, y, w, h, rot, title = 'CONFIDENTIAL // RECORD') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 22;
  ctx.fillStyle = '#F3F1EC';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#23262D';
  ctx.fillRect(-w / 2 + 28, -h / 2 + 120, w - 56, 44);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px Consolas, monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(title, -w / 2 + 42, -h / 2 + 142);
  ctx.strokeStyle = 'rgba(17,18,21,0.35)'; ctx.lineWidth = 2;
  for (let ly = -h / 2 + 210; ly < h / 2 - 40; ly += 48) {
    ctx.beginPath(); ctx.moveTo(-w / 2 + 28, ly); ctx.lineTo(w / 2 - 28, ly); ctx.stroke();
  }
  ctx.restore();
}

export function drawPencil(ctx, x, y, rot = 0.72, len = 360) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#B91C1C';
  ctx.fillRect(-len / 2, -10, len - 36, 20);
  ctx.fillStyle = '#E6C79C';
  ctx.beginPath(); ctx.moveTo(len / 2 - 36, -10); ctx.lineTo(len / 2, 0); ctx.lineTo(len / 2 - 36, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#111215';
  ctx.beginPath(); ctx.moveTo(len / 2 - 12, -4); ctx.lineTo(len / 2, 0); ctx.lineTo(len / 2 - 12, 4); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawNotebook(ctx, x, y, w, h, items = [], progress = 1, style = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowBlur = 0;
  // Spiral rings
  ctx.fillStyle = '#2B2E35';
  for (let ry = -h / 2 + 26; ry < h / 2 - 20; ry += 32) {
    ctx.beginPath(); ctx.arc(-w / 2 + 8, ry, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = style.palette?.ink || '#111215';
  ctx.font = `800 30px ${style.fonts?.sans || 'Arial, sans-serif'}`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  items.forEach((txt, i) => {
    const p = easeOutExpo(invLerp(i * 0.2, i * 0.2 + 0.25, progress));
    if (p <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = p;
    ctx.fillText(`• ${txt}`, -w / 2 + 44, -h / 2 + 76 + i * 68);
    ctx.restore();
  });
  ctx.restore();
}

export function drawKineticText(ctx, text, x, y, size, progress, opts = {}, style = {}) {
  const e = easeOutBack(progress);
  if (e <= 0.01) return;
  const { color = style.palette?.white || '#FFF', hatched = false, rot = 0 } = opts;
  ctx.save();
  ctx.globalAlpha = clamp(progress * 2.5);
  ctx.translate(x, y + (1 - e) * 45);
  ctx.rotate(rot);
  ctx.scale(lerp(0.55, 1, e), lerp(0.55, 1, e));
  ctx.font = `900 ${size}px ${style.fonts?.display || 'Impact, Arial, sans-serif'}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

  if (hatched) {
    // Contour hachuré/dessiné type "13 YEARS"
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    for (let off = 4; off <= 14; off += 4) {
      ctx.strokeText(text, off, off);
    }
  }
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18;
  ctx.fillStyle = color;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

export function drawStampText(ctx, text, x, y, progress, angle = -0.22, style = {}) {
  const e = easeOutBack(progress, 2.4);
  if (e <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(lerp(2.2, 1.0, e), lerp(2.2, 1.0, e));
  ctx.globalAlpha = clamp(progress * 3);
  ctx.strokeStyle = style.palette?.accentRed || '#D6000D';
  ctx.lineWidth = 8;
  ctx.strokeRect(-220, -52, 440, 104);
  ctx.fillStyle = style.palette?.accentRed || '#D6000D';
  ctx.font = `900 64px ${style.fonts?.display || 'Impact, sans-serif'}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 4);
  ctx.restore();
}

export function drawBrushNumber(ctx, numStr, x, y, size = 180, color = '#2C3A47', style = {}) {
  ctx.save();
  ctx.font = `900 ${size}px ${style.fonts?.serif || 'Georgia, serif'}`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(numStr, x, y);
  ctx.restore();
}

export function drawCaptions(ctx, W, H, text, style = {}) {
  if (!text) return;
  const y = H - (style.safeZones?.bottom || 420) - 70;
  ctx.save();
  ctx.font = `800 38px ${style.fonts?.sans || 'Segoe UI, Arial, sans-serif'}`;
  const padX = 32;
  const tw = ctx.measureText(text).width;
  const bw = Math.min(W - 180, tw + padX * 2);
  ctx.fillStyle = 'rgba(20, 22, 26, 0.85)';
  ctx.beginPath(); ctx.roundRect(W / 2 - bw / 2, y - 34, bw, 68, 16); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, y);
  ctx.restore();
}

export function drawCutout(ctx, img, x, y, h, progress = 1, flipX = false) {
  const e = easeOutCubic(progress);
  if (e <= 0.01 || !img) return;
  const w = (img.width / img.height) * h;
  ctx.save();
  ctx.globalAlpha = e;
  ctx.translate(x, y + (1 - e) * 60);
  if (flipX) ctx.scale(-1, 1);
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24;
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}
