#!/usr/bin/env node
// Crée un nouveau dossier projet standardisé sous projects/YYYY-MM-DD_<slug>/
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const rawArgs = process.argv.slice(2);
const slug = (rawArgs.find(a => !a.startsWith('-')) || 'nouveau_projet')
  .toLowerCase()
  .replace(/[^a-z0-9_-]+/g, '_')
  .replace(/^_+|_+$/g, '');

const date = new Date().toISOString().slice(0, 10);
const dir = join('projects', `${date}_${slug}`);

if (existsSync(dir)) {
  console.error(`❌ Le projet existe déjà : ${dir}`);
  process.exit(1);
}

mkdirSync(join(dir, 'audio'), { recursive: true });

writeFileSync(join(dir, 'brief.json'), JSON.stringify({
  slug,
  createdAt: date,
  format: '16:9',
  width: 1920,
  height: 1080,
  fps: 60,
  durationSec: 20,
  audio: 'silent',
  style: 'mixed-media-editorial',
  notes: ''
}, null, 2) + '\n');

writeFileSync(join(dir, 'storyboard.md'), `# Storyboard — ${slug}

- **Format :** 1920×1080 (16:9) · 60 fps · 20 s
- **Style :** Mixed-Media Éditorial (`docs/STYLE_GUIDE.md`)

| Temps | Scène | Visuel & Animation | Texte / Voix off |
|---|---|---|---|
| 0.0 – 3.5 s | Hook | ... | ... |
`);

writeFileSync(join(dir, 'scene.html'), `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>${slug}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE6D5; }
  canvas { display: block; width: 100%; height: 100%; }
</style>
</head>
<body>
<canvas id="c"></canvas>
<script type="module">
  import { clamp01, easeOutExpo, spring, posterizeTime } from '../../src/engine/easings.js';

  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  let W = 1920, H = 1080;

  function resize() {
    W = window.innerWidth || 1920;
    H = window.innerHeight || 1080;
    canvas.width = W;
    canvas.height = H;
  }
  resize();

  window.renderFrame = (t) => {
    ctx.fillStyle = '#EFE6D5';
    ctx.fillRect(0, 0, W, H);
    const p = spring(clamp01(t / 0.8), 300, 22);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(p, p);
    ctx.fillStyle = '#141414';
    ctx.font = '900 72px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('${slug.toUpperCase()}', 0, 0);
    ctx.restore();
  };

  window.renderFrame(0);
</script>
</body>
</html>
`);

console.log(`✅ Projet créé : ${dir}`);
console.log(`   - ${dir}/brief.json`);
console.log(`   - ${dir}/storyboard.md`);
console.log(`   - ${dir}/scene.html`);
console.log(`   - ${dir}/audio/`);
