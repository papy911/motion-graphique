// Effets visuels réutilisables : grain film, vignettage, judas fisheye, flare, flash, glitch, halftone.
import { mulberry32, clamp } from '../engine/easings.js';

let cachedGrain = null;
function getGrainPattern(ctx) {
  if (cachedGrain) return cachedGrain;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  const id = g.createImageData(256, 256);
  const rng = mulberry32(9001);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = Math.floor(rng() * 255);
    id.data[i] = v; id.data[i + 1] = v; id.data[i + 2] = v; id.data[i + 3] = 22;
  }
  g.putImageData(id, 0, 0);
  cachedGrain = ctx.createPattern(c, 'repeat');
  return cachedGrain;
}

export function drawFilmGrain(ctx, W, H, t, opacity = 0.08) {
  ctx.save();
  ctx.globalAlpha = clamp(opacity * 3);
  ctx.translate((Math.floor(t * 24) * 37) % 256, (Math.floor(t * 24) * 53) % 256);
  ctx.fillStyle = getGrainPattern(ctx);
  ctx.fillRect(-256, -256, W + 512, H + 512);
  ctx.restore();
}

export function drawVignette(ctx, W, H, strength = 0.35) {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.45, W * 0.25, W * 0.5, H * 0.5, W * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${clamp(strength)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function drawPeepholeVignette(ctx, W, H, radius = 420) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.96)';
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.arc(W / 2, H / 2 - 40, radius, 0, Math.PI * 2, true);
  ctx.fill();
  ctx.restore();
}

export function drawLensFlare(ctx, x, y, radius = 180, intensity = 0.85) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, `rgba(255,255,255,${intensity})`);
  g.addColorStop(0.25, `rgba(210,235,255,${intensity * 0.55})`);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFlash(ctx, W, H, intensity) {
  if (intensity <= 0.01) return;
  ctx.save();
  ctx.fillStyle = `rgba(255,255,255,${clamp(intensity)})`;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function drawGlitchSlices(ctx, W, H, t, intensity = 1) {
  if (intensity <= 0.02) return;
  const rng = mulberry32(Math.floor(t * 30));
  ctx.save();
  for (let i = 0; i < Math.floor(8 * intensity); i++) {
    const y = 180 + rng() * (H - 360);
    const h = 8 + rng() * 28;
    const dx = (rng() - 0.5) * 48 * intensity;
    ctx.fillStyle = rng() < 0.45 ? 'rgba(214,0,13,0.22)' : 'rgba(255,255,255,0.25)';
    ctx.fillRect(dx, y, W, h);
  }
  ctx.restore();
}
