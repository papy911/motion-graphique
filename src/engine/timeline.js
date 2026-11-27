// Évaluateur déterministe de timeline.json : même temps t => même état exact.
import { clamp } from './easings.js';

export function resolveTimelineAt(timeline, t) {
  const scenes = timeline?.scenes || [];
  let cursor = 0;
  for (let i = 0; i < scenes.length; i++) {
    const s = scenes[i];
    const start = typeof s.start === 'number' ? s.start : cursor;
    const dur = s.duration || 2.0;
    const end = start + dur;
    if (t >= start && (t < end || i === scenes.length - 1)) {
      const lt = Math.max(0, t - start);
      const progress = clamp(lt / dur);
      return { index: i, scene: s, start, end, duration: dur, lt, progress };
    }
    cursor = end;
  }
  return null;
}

export function totalDuration(timeline) {
  const scenes = timeline?.scenes || [];
  let maxEnd = 0;
  let cursor = 0;
  for (const s of scenes) {
    const start = typeof s.start === 'number' ? s.start : cursor;
    const end = start + (s.duration || 2.0);
    if (end > maxEnd) maxEnd = end;
    cursor = end;
  }
  return maxEnd;
}
