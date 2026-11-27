#!/usr/bin/env node
// QA automatique : vérifie résolution >= 1080p, fps (60/120), durée des plans (1-3s), présence audio.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const videoPath = args[0];
const timelinePath = args[1] || 'projects/style_demo/timeline.json';

const ffprobeWin = 'C:/Users/pc/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffprobe.exe';
const ffprobeBin = process.platform === 'win32' && existsSync(ffprobeWin) ? ffprobeWin : 'ffprobe';

let ok = true;
const report = (pass, msg) => {
  if (!pass) ok = false;
  console.log(`${pass ? '✅' : '❌'} ${msg}`);
};

if (existsSync(timelinePath)) {
  const tl = JSON.parse(readFileSync(timelinePath, 'utf8'));
  const durs = (tl.scenes || []).map(s => s.duration || 0);
  const avg = durs.reduce((a, b) => a + b, 0) / Math.max(1, durs.length);
  report(avg >= 1.0 && avg <= 3.0, `Durée moyenne des plans = ${avg.toFixed(2)}s (cible 1.0–3.0s)`);
}

if (videoPath && existsSync(videoPath)) {
  const r = spawnSync(ffprobeBin, ['-v', 'quiet', '-print_format', 'json', '-show_streams', videoPath], { encoding: 'utf8' });
  const info = JSON.parse(r.stdout || '{}');
  const v = (info.streams || []).find(s => s.codec_type === 'video');
  const a = (info.streams || []).find(s => s.codec_type === 'audio');
  if (v) {
    const [num, den] = (v.r_frame_rate || '0/1').split('/').map(Number);
    const fps = Math.round(num / (den || 1));
    report(v.width >= 1080 && v.height >= 1080, `Résolution ${v.width}x${v.height} (>= 1080p)`);
    report(fps === 60 || fps === 120, `Cadence ${fps} fps (60 ou 120 fps requis)`);
  } else {
    report(false, 'Flux vidéo introuvable');
  }
  report(Boolean(a), a ? `Flux audio présent (${a.codec_name}, ${a.sample_rate} Hz)` : 'Flux audio manquant');
} else {
  console.log('ℹ️  Usage : node src/pipeline/qa.mjs <video.mp4> [timeline.json]');
}

process.exit(ok ? 0 : 1);
