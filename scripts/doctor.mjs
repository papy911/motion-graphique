#!/usr/bin/env node
// Vérifie l'état de l'environnement (Node, FFmpeg, Playwright, Python, clés .env).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const ffmpegWin = 'C:/Users/pc/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe';
const ffmpegBin = process.platform === 'win32' && existsSync(ffmpegWin) ? ffmpegWin : 'ffmpeg';

const check = (name, cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', shell: process.platform === 'win32' });
  const ok = r.status === 0;
  const ver = ok ? (r.stdout || r.stderr || '').split(/\r?\n/)[0].trim() : 'MANQUANT';
  console.log(`${ok ? '✅' : '❌'} ${name.padEnd(14)} ${ver}`);
  return ok;
};

console.log('=== Doctor Motion-Graphique ===');
check('Node.js', 'node', ['-v']);
check('FFmpeg', ffmpegBin, ['-version']);
check('Playwright', 'npx', ['--no-install', 'playwright', '--version']);
check('Python', 'python', ['--version']);

if (existsSync('.env')) {
  const lines = readFileSync('.env', 'utf8').split(/\r?\n/);
  console.log('\n=== Clés .env ===');
  for (const l of lines) {
    const m = l.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) console.log(`${m[2].trim() ? '✅' : '⬜'} ${m[1]}`);
  }
} else {
  console.log('\n⬜ Aucun fichier .env (copiez .env.example vers .env)');
}
