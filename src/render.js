#!/usr/bin/env node
// Moteur de rendu parallèle déterministe (Playwright multi-workers + reprise cache + pipe FFmpeg CRF<=16).
import { chromium } from 'playwright';
import { mkdirSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { totalDuration } from './engine/timeline.js';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const has = (k) => args.includes('--' + k);

const renderCfg = JSON.parse(readFileSync('config/render.json', 'utf8'));
const timelinePath = opt('timeline', 'projects/style_demo/timeline.json');
const timeline = JSON.parse(readFileSync(timelinePath, 'utf8'));
const duration = parseFloat(opt('duration', String(totalDuration(timeline) || 12)));

const finalOut = opt('final', null);
const audioIn = opt('audio', null);
const fps = parseFloat(opt('fps', finalOut ? String(renderCfg.fps || 60) : '8'));
const width = parseInt(opt('width', String(renderCfg.width || 1080)), 10);
const height = parseInt(opt('height', String(renderCfg.height || 1920)), 10);
const scale = parseFloat(opt('scale', finalOut ? '1' : '0.25'));
const from = parseFloat(opt('from', '0'));
const to = parseFloat(opt('to', String(duration)));
const outDir = opt('out', 'cache/frames');
const useJpg = has('jpg');
const workers = Math.max(1, parseInt(opt('workers', String(renderCfg.workers || 4)), 10));

const totalFrames = Math.max(1, Math.round((to - from) * fps));
const framesCache = join('cache', 'frames', opt('tag', 'current'));

if (finalOut) {
  const estSec = Math.round((totalFrames / workers) * 0.16);
  console.log(`⏱️  Estimation rendu (${totalFrames} frames @ ${fps} fps, ${workers} workers) : ~${estSec} s`);
  mkdirSync(framesCache, { recursive: true });
} else {
  mkdirSync(outDir, { recursive: true });
}

const scenePath = opt('scene', 'src/scenes/loader.html');
const sceneUrl = pathToFileURL(resolve(scenePath)).href + `?timeline=${encodeURIComponent(resolve(timelinePath).replace(/\\/g, '/'))}`;
const browser = await chromium.launch({ headless: true, args: renderCfg.chromeFlags || [] });

const targetDir = finalOut ? framesCache : outDir;
const ext = finalOut ? 'jpg' : (useJpg ? 'jpg' : 'png');

// Répartition des frames manquantes entre les workers (reprise automatique après interruption)
const pending = [];
for (let i = 0; i < totalFrames; i++) {
  const file = join(targetDir, String(i).padStart(5, '0') + '.' + ext);
  if (!finalOut || !existsSync(file)) pending.push(i);
}

const chunkSize = Math.ceil(pending.length / workers);
await Promise.all(Array.from({ length: Math.min(workers, Math.max(1, pending.length)) }, async (_, wi) => {
  const slice = pending.slice(wi * chunkSize, (wi + 1) * chunkSize);
  if (!slice.length) return;
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto(sceneUrl, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof window.seek === 'function', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);

  for (const i of slice) {
    const t = from + i / fps;
    await page.evaluate((time) => window.seek(time), t);
    const file = join(targetDir, String(i).padStart(5, '0') + '.' + ext);
    await page.screenshot({
      path: file,
      type: ext === 'jpg' ? 'jpeg' : 'png',
      quality: ext === 'jpg' ? (finalOut ? 95 : 82) : undefined,
      clip: { x: 0, y: 0, width, height }
    });
  }
  await page.close();
}));

await browser.close();

if (finalOut) {
  mkdirSync(resolve(finalOut, '..'), { recursive: true });
  const ffmpegWin = 'C:/Users/pc/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
  const ffmpegBin = process.platform === 'win32' && existsSync(ffmpegWin) ? ffmpegWin : 'ffmpeg';
  const ffArgs = ['-y', '-framerate', String(fps), '-i', join(targetDir, '%05d.jpg')];
  if (audioIn && existsSync(audioIn)) ffArgs.push('-i', audioIn);
  ffArgs.push(
    '-c:v', renderCfg.codec || 'libx264',
    '-pix_fmt', renderCfg.pixelFormat || 'yuv420p',
    '-crf', String(renderCfg.crf ?? 16),
    '-preset', renderCfg.preset || 'medium'
  );
  if (audioIn && existsSync(audioIn)) ffArgs.push('-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-shortest');
  ffArgs.push('-movflags', '+faststart', finalOut);

  await new Promise((res, rej) => {
    const ff = spawn(ffmpegBin, ffArgs, { stdio: 'inherit' });
    ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`))));
    ff.on('error', rej);
  });
  console.log(`✅ Rendu final terminé : ${finalOut} (${totalFrames} frames @ ${fps} fps)`);
}
