import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTimelineAt, totalDuration } from '../src/engine/timeline.js';
import { easeOutExpo, easeOutBack } from '../src/engine/easings.js';

test('resolveTimelineAt est déterministe et calcule le temps local', () => {
  const tl = {
    scenes: [
      { id: 's1', duration: 2.0 },
      { id: 's2', duration: 1.5 }
    ]
  };
  assert.equal(totalDuration(tl), 3.5);
  const a = resolveTimelineAt(tl, 2.5);
  const b = resolveTimelineAt(tl, 2.5);
  assert.deepEqual(a, b);
  assert.equal(a.scene.id, 's2');
  assert.equal(a.lt, 0.5);
});

test('easings respectent les bornes 0 et 1', () => {
  assert.equal(easeOutExpo(0), 0);
  assert.equal(easeOutExpo(1), 1);
  assert.equal(easeOutBack(0), 0);
  assert.ok(Math.abs(easeOutBack(1) - 1) < 1e-6);
});

import { mapPhraseToVisual, filterRetakeSegments } from '../src/pipeline/remix.mjs';

test('mapPhraseToVisual associe les phrases aux bons composants', () => {
  assert.equal(mapPhraseToVisual('Ils ont dit non, refus total').component, 'StampText');
  assert.equal(mapPhraseToVisual('Il a fallu 13 ans pour réussir').component, 'KineticText(hatched)');
  assert.equal(mapPhraseToVisual('Plus de 1.5 million de vues').component, 'Counter');
});

test('filterRetakeSegments supprime la prise ratée avant le mot-code coupe', () => {
  const segs = [
    { start: 0, end: 2, text: 'Euh bonjour à tous' },
    { start: 2, end: 2.5, text: 'coupe' },
    { start: 2.5, end: 5, text: 'Salut tout le monde' }
  ];
  const { kept, removed } = filterRetakeSegments(segs);
  assert.equal(kept.length, 1);
  assert.equal(kept[0].text, 'Salut tout le monde');
  assert.equal(removed.length, 2);
});

import { posterizeTime, spring } from '../src/engine/easings.js';

test('posterizeTime quantifie le temps à 12 fps et spring converge vers 1', () => {
  assert.equal(posterizeTime(0.1, 12), 1 / 12);
  assert.equal(spring(0), 0);
  assert.ok(Math.abs(spring(2.0, 300, 22) - 1) < 1e-3);
});
