import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState, measure, preset, createFieldGrid } from '../../wellenatelier/model.js';
import { FieldScene, zeichneIsobaren } from '../../wellenatelier/scene.js';

test('Geaenderter Hoerpunkt behaelt das Raster und aendert den Messwert', () => {
  // update() braucht weder Canvas noch DOM.
  const scene = Object.create(FieldScene.prototype);
  const state = initialState();
  scene.update(state);
  const raster = scene.grid;
  const druck = measure(state, 0.5).pSum;
  state.listener.x += 0.1;
  scene.update(state);
  assert.notEqual(measure(state, 0.5).pSum, druck);
  assert.equal(scene.grid, raster);
  scene.update(preset('explore'));
  assert.equal(scene.grid, raster);
});

test('Regler, beide Quellen, Presets und Reset aktualisieren das Raster', () => {
  const scene = Object.create(FieldScene.prototype);
  const state = initialState();
  scene.update(state);
  const original = scene.grid;
  function pruefe(s, fall) {
    const vorher = scene.grid;
    scene.update(s);
    assert.notEqual(scene.grid, vorher, fall);
    assert.deepEqual(scene.grid, createFieldGrid(s, 420, 280), fall);
    const danach = scene.grid;
    scene.update(structuredClone(s));
    assert.equal(scene.grid, danach, fall);
  }
  state.frequency = 800;
  pruefe(state, 'Frequenz');
  for (const [i, quelle] of state.sources.entries()) {
    for (const [key, wert] of Object.entries({ x: 0, y: 8, phase: -0.5, amplitude: 0.75, enabled: false })) {
      quelle[key] = wert;
      pruefe(state, 'Quelle ' + i + ', ' + key);
    }
  }
  pruefe(preset('cancel'), 'Gegenphase');
  pruefe(initialState(), 'Reset');
  assert.deepEqual(scene.grid, original);
});

// Eine Zelle mit Ecken oben links, oben rechts, unten rechts, unten links.
function einzelzelle(a, b, c, d) {
  const feld = new Float64Array(25);
  feld[0] = a; feld[4] = b; feld[24] = c; feld[20] = d;
  const pfade = [];
  let strich, pfad;
  const ctx = {
    setLineDash(muster) { strich = muster; },
    beginPath() { pfad = { strich, punkte: [] }; },
    moveTo(x, y) { pfad.punkte.push(['M', x, y]); },
    lineTo(x, y) { pfad.punkte.push(['L', x, y]); },
    stroke() { pfade.push(pfad); },
  };
  zeichneIsobaren(ctx, feld, 5, 5, 100, 50);
  assert.deepEqual(strich, []);
  assert.deepEqual(pfade.map(p => p.strich), [[], [2.5, 4], [], [2.5, 4]]);
  return pfade.map(p => p.punkte);
}

test('Konstantes Feld ohne Kontur, Schwellwert selbst gehoert zur oberen Seite', () => {
  for (const pegel of [0, 0.13, -0.13, 0.38, -0.38]) {
    assert.deepEqual(einzelzelle(pegel, pegel, pegel, pegel), [[], [], [], []]);
  }
  assert.deepEqual(einzelzelle(0, 0.13, 0.13, 0), [
    [['M', 100, 0], ['L', 100, 50]], [], [], [],
  ]);
  assert.deepEqual(einzelzelle(-0.2, -0.13, -0.13, -0.2), [
    [], [['M', 100, 0], ['L', 100, 50]], [], [],
  ]);
});

test('Vier Kantenwechsel erhalten Orientierung und Paarung beider Segmente', () => {
  assert.deepEqual(einzelzelle(0, 0.26, 0, 0.26), [
    [['M', 50, 0], ['L', 100, 25], ['M', 50, 50], ['L', 0, 25]], [], [], [],
  ]);
});
