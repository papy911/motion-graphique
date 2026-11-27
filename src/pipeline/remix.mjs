#!/usr/bin/env node
// Outil Type B (Remix vidéos filmées) : mapping phrase -> visuel, détection du mot-code "coupe" et chaîne de nettoyage audio FFmpeg.
import { readFileSync } from 'node:fs';

const style = JSON.parse(readFileSync('config/style.json', 'utf8'));

/**
 * Associe une phrase transcrite au composant visuel adapté selon docs/REMIX_WORKFLOW.md.
 */
export function mapPhraseToVisual(phrase) {
  const txt = (phrase || '').toLowerCase();
  if (/\b(jamais|non|refus|échec|rejet|interdit|stop)\b/.test(txt)) {
    return { layout: 'goldFrame', component: 'StampText', sfx: 'stamp' };
  }
  if (/\b(\d+\s?(ans|mois|jours|heures|secondes|minutes)|depuis|en \d{4})\b/.test(txt)) {
    return { layout: 'blueDesk', component: 'KineticText(hatched)', sfx: 'whoosh' };
  }
  if (/\b\d+([.,]\d+)?\b/.test(txt)) {
    return { layout: 'blueDesk', component: 'Counter', sfx: 'click' };
  }
  if (/\b(d'abord|ensuite|enfin|étape|liste|1\.|2\.|3\.)\b/.test(txt)) {
    return { layout: 'collageNotebook', component: 'Notebook', sfx: 'pencil' };
  }
  if (/\b(contre|versus|vs|alors que|tandis que|différence)\b/.test(txt)) {
    return { layout: 'split', component: 'SplitGrid', sfx: 'whoosh' };
  }
  return { layout: 'polaroidLine', component: 'Polaroid', sfx: 'paper' };
}

/**
 * Détecte les prises ratées précédant le mot-code ("coupe") dans une liste de segments [{start, end, text}].
 */
export function filterRetakeSegments(segments, keyword = style.remix?.retakeKeyword || 'coupe') {
  const kw = keyword.toLowerCase();
  const kept = [];
  const removed = [];
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (seg.text.toLowerCase().includes(kw)) {
      if (kept.length > 0) removed.push({ ...kept.pop(), reason: `Précède mot-code "${keyword}"` });
      removed.push({ ...seg, reason: `Mot-code "${keyword}"` });
    } else {
      kept.push(seg);
    }
  }
  return { kept, removed };
}

/**
 * Retourne la chaîne de filtres FFmpeg pour nettoyer une voix filmée (-14 LUFS / -1.5 dBTP).
 */
export function voiceCleanFilterChain() {
  return 'highpass=f=80,afftdn=nf=-25,equalizer=f=3000:t=q:w=1.5:g=2.5,acompressor=threshold=-18dB:ratio=3:attack=10:release=120,loudnorm=I=-14:TP=-1.5:LRA=11';
}
