// Procedural sound design synthesizer for ia_vie_privee_v5 (20.0s, 44.1kHz mono WAV)
import { writeFileSync, mkdirSync } from 'node:fs';

const SR = 44100;
const DUR = 20.0;
const N = Math.floor(SR * DUR);
const buf = new Float32Array(N);

function addNoiseBurst(t0, dur, amp, hp = 0) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR);
  let prev = 0;
  for (let i = 0; i < len && s0 + i < N; i++) {
    const env = Math.pow(1 - i / len, 2.2);
    let n = (Math.random() * 2 - 1);
    if (hp > 0) { const cur = n - prev * hp; prev = n; n = cur; }
    buf[s0 + i] += n * env * amp;
  }
}

function addTone(t0, dur, f0, f1, amp, type = 'sine') {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR);
  let phase = 0;
  for (let i = 0; i < len && s0 + i < N; i++) {
    const p = i / len;
    const f = f0 + (f1 - f0) * p;
    phase += (2 * Math.PI * f) / SR;
    const env = Math.sin(Math.min(1, p * 12) * Math.PI * 0.5) * Math.pow(1 - p, 1.8);
    const val = type === 'tri' ? (2 / Math.PI) * Math.asin(Math.sin(phase)) : Math.sin(phase);
    buf[s0 + i] += val * env * amp;
  }
}

function addWhoosh(t0, dur, amp) {
  const s0 = Math.floor(t0 * SR), len = Math.floor(dur * SR);
  let lp = 0;
  for (let i = 0; i < len && s0 + i < N; i++) {
    const p = i / len;
    const env = Math.sin(p * Math.PI);
    const cutoff = 0.02 + 0.25 * env;
    lp += cutoff * ((Math.random() * 2 - 1) - lp);
    buf[s0 + i] += lp * env * amp;
  }
}

// 1. Hook (0.0 -> 3.2s)
for (let i = 0; i < 4; i++) addTone(0.2 + i * 0.22, 0.04, 1400 + i * 120, 900, 0.14);
addNoiseBurst(1.35, 0.32, 0.36, 0.7);
addTone(1.38, 0.45, 140, 42, 0.45);

// 2. Brain (3.2 -> 6.5s)
addWhoosh(3.1, 0.28, 0.3);
addTone(3.55, 0.1, 460, 800, 0.2);
addTone(3.95, 0.1, 520, 880, 0.2);
addTone(4.6, 0.35, 220, 120, 0.25, 'tri');

// 3. Mirror Echo (6.5 -> 10.0s)
addWhoosh(6.4, 0.28, 0.32);
addTone(6.85, 0.12, 660, 920, 0.24);
addTone(7.7, 0.7, 320, 150, 0.28);

// 4. Data Bars & Slashes (10.0 -> 13.8s)
addWhoosh(9.9, 0.25, 0.28);
for (let i = 0; i < 5; i++) {
  const base = 10.15 + i * 0.36;
  addTone(base, 0.06, 540, 920, 0.16);
  addNoiseBurst(base + 0.18, 0.12, 0.24, 0.85);
  addTone(base + 0.18, 0.14, 900, 240, 0.24, 'tri');
}
addTone(12.2, 0.4, 110, 45, 0.38);

// 5. Padlock (13.8 -> 17.0s)
addWhoosh(13.7, 0.25, 0.28);
addNoiseBurst(14.55, 0.16, 0.4, 0.5);
addTone(14.55, 0.32, 240, 55, 0.46);

// 6. Conclusion (17.0 -> 20.0s)
addWhoosh(16.9, 0.32, 0.24);
addTone(17.7, 0.85, 95, 38, 0.4);

mkdirSync('cache', { recursive: true });
const out = Buffer.alloc(44 + N * 2);
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 2, 4); out.write('WAVE', 8);
out.write('fmt ', 12); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20);
out.writeUInt16LE(1, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28);
out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36);
out.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) {
  const s = Math.max(-1, Math.min(1, buf[i]));
  out.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
}
writeFileSync('cache/sfx_mix.wav', out);
console.log('Generated 20.0s cache/sfx_mix.wav');
