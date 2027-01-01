import test from 'node:test';
import assert from 'node:assert/strict';
import { Recording, advanceToFinish, createState, energy, observe, parameters } from '../../magnetbremse/src/model.js';

function sampleRun(overrides = {}, steps = 400) {
  const p = parameters(overrides);
  let state = createState(p);
  const recording = new Recording(state, energy(state, p));
  const direct = [structuredClone(observe(state, p))];
  for (let i = 1; i <= steps && state.z < p.finish; i++) {
    state = advanceToFinish(state, p);
    if (i % 20 === 0 || state.z >= p.finish) {
      recording.add(state, energy(state, p));
      direct.push(structuredClone(observe(state, p)));
    }
  }
  return { p, recording, direct };
}

test('Aufzeichnung ohne Ringobjekte liefert alle Messwerte bis zur Messlinie', () => {
  const { p, recording, direct } = sampleRun({}, 4000);
  assert.ok(direct.at(-1).z >= p.finish);
  assert.equal(recording.points.length, direct.length);
  for (const [i, point] of recording.points.entries()) {
    assert.ok(!('rings' in point));
    assert.equal(point.t, direct[i].t);
    assert.deepEqual(point.energy, direct[i].energy);
    assert.deepEqual(observe(recording.stateAt(i), p), direct[i]);
  }
});

test('Inspektion und Fortsetzen teilen keine beschreibbaren Vektoren mit der Aufnahme', () => {
  const { p, recording, direct } = sampleRun({ polarity: -1 });
  const index = 2; // 10 ms, small but nonzero current
  assert.notEqual(direct[index].rings[0].current, 0);
  const preview = recording.stateAt(index);
  preview.currents.fill(0);
  preview.heat.fill(1);
  assert.equal(recording.points.length, direct.length);
  assert.deepEqual(observe(recording.stateAt(index), p), direct[index]);
  const resumed = recording.resume(index);
  resumed.currents.fill(0);
  resumed.heat.fill(1);
  assert.deepEqual(observe(recording.stateAt(index), p), direct[index]);
});

test('Zurueckspulen verwirft den spaeteren Verlauf und reproduziert ihn exakt', () => {
  for (const params of [{}, { gravity: 0 }, { closed: false }, { conducting: false }]) {
    const { p, recording, direct } = sampleRun(params);
    for (const index of [direct.length - 1, 7, 0]) {
      let state = recording.resume(index);
      assert.equal(recording.points.length, index + 1);
      assert.deepEqual(observe(state, p), direct[index]);
      for (let i = index + 1; i < direct.length; i++) {
        for (let j = 0; j < 20; j++) state = advanceToFinish(state, p);
        recording.add(state, energy(state, p));
        assert.deepEqual(observe(recording.stateAt(i), p), direct[i]);
      }
    }
  }
});
