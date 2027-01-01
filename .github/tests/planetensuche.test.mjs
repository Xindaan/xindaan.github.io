import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCandidate, fitMeasurementsAsync } from '../../planetenjaeger/lib/inference.js';
import { blockedFraction, semimajor, TAU } from '../../planetenjaeger/lib/model.js';
import { generateMeasurements } from '../../planetenjaeger/lib/measurements.js';

// Ungekürzte Geometrie, auch weit außerhalb des Transitfensters.
function direkt(points, { epoch, period, radius, impact }) {
  const drops = points.map(({time}) => {
    const angle = TAU * (time - epoch) / period;
    if (Math.cos(angle) <= 0) return 0;
    return blockedFraction(Math.hypot(semimajor(period) * Math.sin(angle), impact * Math.cos(angle)), radius);
  });
  const baseline = points.reduce((sum, p, i) => sum + (p.flux + drops[i]), 0) / points.length;
  const sse = points.reduce((sum, p, i) => sum + (p.flux - baseline + drops[i]) ** 2, 0);
  return { sse, baseline };
}

test('Suchfenster bewahrt Kontakte, Rückseite und weit entfernte Zeitpunkte', () => {
  for (const period of [1, 3.2, 12]) for (const radius of [.02,.12,.24]) {
    const epoch = -.017;
    const contact = Math.asin((1 + radius) / semimajor(period)) / TAU;
    const phases = [0,.5,-.5,.25,-.25,1.3,-1.3];
    for (const n of [-1e9,-1e6,-8,0,17,999999,1e9]) {
      for (const dx of [-1e-7,-1e-12,0,1e-12,1e-7]) phases.push(n + contact + dx, n - contact + dx);
    }
    const points = phases.map((phase,i) => ({time: epoch + period * phase, flux: .98 + i / 1e4}));
    for (const impact of [0,.6,1,1+radius-1e-9,1.3]) {
      const params = { epoch, period, radius, impact };
      assert.deepEqual(evaluateCandidate(points, params), direkt(points, params));
    }
  }
});

test('Parallele kurze Suchen bleiben unabhängig und einzeln abbrechbar', async () => {
  const p = { radius: .12, period: 3.2, inclination: 87, phase:.17, noise:.002, cycles: 4 };
  const input = generateMeasurements(p,4271,.025);
  const control = new AbortController();
  const other = fitMeasurementsAsync(input.slice(0,200), {
    signal:control.signal, onProgress: () => control.abort()
  });
  const [main] = await Promise.all([fitMeasurementsAsync(input),assert.rejects(other,{name:'AbortError'})]);
  assert.equal(main.status,'detected');
  assert.ok(Math.abs(main.best.period-p.period)<.01);
});
