#!/usr/bin/env node
// Mixeur audio piloté par timeline.json + assets/sfx/_index.json + config/audio.json.
// Place les vrais SFX enregistrés à ±1 frame des transitions/événements, applique le ducking et normalise à -14 LUFS.
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const audioCfg = JSON.parse(readFileSync('config/audio.json', 'utf8'));
const sfxIndex = JSON.parse(readFileSync('assets/sfx/_index.json', 'utf8'));

const ffmpegWin = 'C:/Users/pc/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const ffmpegBin = process.platform === 'win32' && existsSync(ffmpegWin) ? ffmpegWin : 'ffmpeg';

export function buildMix(timelinePath, outWav, voicePath = null, musicPath = null) {
  const tl = JSON.parse(readFileSync(timelinePath, 'utf8'));
  const inputs = [];
  const filters = [];
  const mixLabels = [];

  if (voicePath && existsSync(voicePath)) {
    inputs.push('-i', voicePath);
    filters.push(`[0:a]volume=${audioCfg.levelsDb.voice}dB[voice]`);
    mixLabels.push('[voice]');
  }

  let cursor = 0;
  let sfxIdx = 0;
  for (const s of tl.scenes || []) {
    const start = typeof s.start === 'number' ? s.start : cursor;
    cursor = start + (s.duration || 2.0);
    if (!s.sfx) continue;
    const match = sfxIndex.entries.find(e => e.category === s.sfx || e.id === s.sfx);
    if (!match || !existsSync(match.path)) continue;
    const inIdx = inputs.length / 2;
    inputs.push('-i', match.path);
    const ms = Math.round(start * 1000);
    const lbl = `sfx${sfxIdx++}`;
    filters.push(`[${inIdx}:a]adelay=${ms}|${ms},volume=${audioCfg.levelsDb.sfx}dB[${lbl}]`);
    mixLabels.push(`[${lbl}]`);
  }

  if (!mixLabels.length) {
    console.warn('⚠️  Aucun fichier voix ou SFX réel trouvé dans assets/sfx/ — piste audio non générée.');
    return false;
  }

  mkdirSync(resolve(outWav, '..'), { recursive: true });
  const fc = `${filters.join(';')};${mixLabels.join('')}amix=inputs=${mixLabels.length}:normalize=0,loudnorm=I=${audioCfg.targetLufs}:TP=${audioCfg.truePeakDbtp}:LRA=${audioCfg.lra}[aout]`;
  const r = spawnSync(ffmpegBin, ['-y', ...inputs, '-filter_complex', fc, '-map', '[aout]', '-ar', String(audioCfg.sampleRate), '-ac', '2', outWav], { stdio: 'inherit' });
  return r.status === 0;
}
