import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DARK_GOLD_PALETTE,
  LIGHT_GOLD_PALETTE,
  LUMINOUS_SPARKS,
  getBackdropContainerClasses,
  getGoldPalette,
  getSparksForViewport,
  parsePercent,
} from './goldBackdropConfig';

test('spark coordinates and delicate accent metrics are bounded and valid', () => {
  assert.ok(LUMINOUS_SPARKS.length >= 10 && LUMINOUS_SPARKS.length <= 18);
  const seenIds = new Set<string>();

  for (const spark of LUMINOUS_SPARKS) {
    assert.ok(!seenIds.has(spark.id), `duplicate spark id: ${spark.id}`);
    seenIds.add(spark.id);

    const top = parsePercent(spark.top);
    const left = parsePercent(spark.left);
    assert.ok(top >= 0 && top <= 100, `top out of bounds: ${spark.top}`);
    assert.ok(left >= 0 && left <= 100, `left out of bounds: ${spark.left}`);

    assert.ok(spark.size >= 1.5 && spark.size <= 3, `unexpected spark size: ${spark.size}`);
    assert.ok(spark.peakOpacity >= 0.4 && spark.peakOpacity <= 0.75);
    assert.ok(spark.haloBlur >= 3 && spark.haloBlur <= 8);
    assert.ok(spark.dur >= 4);
  }
});

test('mobile viewport keeps curated delicate sparks without clutter', () => {
  const desktop = getSparksForViewport(true);
  const mobile = getSparksForViewport(false);

  assert.equal(desktop.length, LUMINOUS_SPARKS.length);
  assert.ok(mobile.length >= 5 && mobile.length < desktop.length);
  assert.ok(mobile.every((s) => !s.desktopOnly));
});

test('dark and light themes expose distinct metallic gold palettes', () => {
  const dark = getGoldPalette(true);
  const light = getGoldPalette(false);

  assert.deepEqual(dark, DARK_GOLD_PALETTE);
  assert.deepEqual(light, LIGHT_GOLD_PALETTE);
  assert.notEqual(dark.rimPeak, light.rimPeak);
  assert.notEqual(dark.sparkCore, light.sparkCore);
});

test('workspace backdrop stays calmly visible across pages', () => {
  const heroClasses = getBackdropContainerClasses('hero');
  const workspaceClasses = getBackdropContainerClasses('workspace');

  assert.equal(heroClasses, 'opacity-100');
  assert.ok(workspaceClasses.includes('opacity-72'));
  assert.ok(workspaceClasses.includes('dark:opacity-80'));
});
