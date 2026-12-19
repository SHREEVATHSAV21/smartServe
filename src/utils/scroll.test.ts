import test from 'node:test';
import assert from 'node:assert/strict';
import { computeScrollProgress, resolveActiveSection } from './scroll';

test('computeScrollProgress returns 0 at top and 100 at bottom', () => {
  assert.equal(computeScrollProgress(0, 3000, 900), 0);
  assert.equal(computeScrollProgress(2100, 3000, 900), 100);
  assert.equal(computeScrollProgress(1050, 3000, 900), 50);
});

test('computeScrollProgress clamps out-of-range scroll values', () => {
  assert.equal(computeScrollProgress(-40, 3000, 900), 0);
  assert.equal(computeScrollProgress(5000, 3000, 900), 100);
});

test('computeScrollProgress handles non-scrollable pages safely', () => {
  assert.equal(computeScrollProgress(0, 800, 900), 0);
  assert.equal(computeScrollProgress(50, 900, 900), 0);
});

test('resolveActiveSection selects home near top and about near bottom', () => {
  const ids = ['home', 'features', 'how-it-works', 'simulator', 'impact', 'about'];
  assert.equal(resolveActiveSection(ids, 0, 4000, 900, {}), 'home');
  assert.equal(resolveActiveSection(ids, 3080, 4000, 900, {}), 'about');
});

test('resolveActiveSection prefers intersecting section closest to reading line', () => {
  const ids = ['home', 'features', 'how-it-works', 'simulator', 'impact', 'about'];
  const active = resolveActiveSection(ids, 950, 4000, 900, {
    home: { isIntersecting: false, ratio: 0, top: -700 },
    features: { isIntersecting: true, ratio: 0.72, top: 110 },
    'how-it-works': { isIntersecting: true, ratio: 0.25, top: 680 },
  });
  assert.equal(active, 'features');
});

test('resolveActiveSection falls back cleanly when no section reports intersecting', () => {
  const ids = ['home', 'features', 'how-it-works'];
  const active = resolveActiveSection(ids, 1200, 3000, 900, {
    home: { isIntersecting: false, ratio: 0, top: -900 },
    features: { isIntersecting: false, ratio: 0, top: 90 },
    'how-it-works': { isIntersecting: false, ratio: 0, top: 1050 },
  });
  assert.equal(active, 'features');
});
