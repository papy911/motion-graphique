#!/usr/bin/env node
// Nettoie les fichiers temporaires de cache, debug et logs sans toucher aux sources ni aux rendus finaux.
import { rmSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

for (const dir of ['cache/preview', 'cache/frames', 'logs']) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

// Supprime les fichiers audio temporaires éventuels à la racine de cache/
try {
  for (const f of readdirSync('cache')) {
    if (f.endsWith('.wav') || f.endsWith('.mp3')) {
      rmSync(join('cache', f), { force: true });
    }
  }
} catch {}

rmSync('debug.log', { force: true });
console.log('✅ Cache, fichiers temporaires et logs nettoyés.');
