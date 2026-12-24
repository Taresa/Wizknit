import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../src/calc.js';
import { sample } from '../src/sample.js';

const { body, sleeve } = calculate(sample);
const perInch = sample.stitchGauge / 4;

test('same inputs give the same pattern', () => {
  assert.deepEqual(calculate(sample), calculate({ ...sample }));
});

test('finished widths are within half an inch of the request', () => {
  const close = (stitches, inches) => assert.ok(Math.abs(stitches / perInch - inches) <= 0.5);
  const seamed = (stitches) => stitches - 2; // less the two selvedge stitches
  close(seamed(body.castOn), (sample.chest + sample.ease) / 2);
  close(seamed(body.crossBack), sample.crossBack);
  close(body.neck, sample.neckWidth);
  close(seamed(sleeve.upper), sample.upperArm + sample.upperArmEase);
});

test('stitch counts add up', () => {
  const { first, second, decreases } = body.armhole;
  assert.equal(body.castOn - 2 * (first + second + decreases), body.crossBack);
  const shoulder = body.shoulderSteps.reduce((a, b) => a + b, 0);
  assert.equal(2 * shoulder + body.neck, body.crossBack);
  assert.equal(sleeve.castOn + 2 * sleeve.increaseRows.length, sleeve.upper);
  const { cap } = sleeve;
  assert.equal(sleeve.upper - 2 * (cap.first + cap.second + cap.decreases), cap.top);
});

test('sleeve increases are on distinct rows below the underarm', () => {
  assert.equal(new Set(sleeve.increaseRows).size, sleeve.increaseRows.length);
  assert.ok(sleeve.increaseRows.at(-1) + sleeve.ribRows < sleeve.underarmRows);
});

test('sleeve cap fits the armhole', () => {
  const extra = sleeve.cap.length - body.armholeLength;
  assert.ok(extra >= 0 && extra <= 0.6, `cap differs by ${extra}`);
});

test('impossible inputs are rejected', () => {
  assert.throws(() => calculate({ ...sample, chest: 0 }), /chest/);
  assert.throws(() => calculate({ ...sample, crossBack: 30 }), /crossBack/);
  assert.throws(() => calculate({ ...sample, length: 10 }), /length/);
});
