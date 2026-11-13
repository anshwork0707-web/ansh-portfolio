import assert from "node:assert/strict";
import test from "node:test";
import { framedCameraDistance, heroKeyframes, sceneProgress, timelineSegment } from "./scene-timeline.ts";

const explosionAt = (p) => {
  const { from, to, mix } = timelineSegment(p);
  return from.explosion + (to.explosion - from.explosion) * mix;
};

test("sticky progress spans its actual travel and clamps restored positions", () => {
  assert.equal(sceneProgress(88, 1900, 1000, 912, 88), 0);
  assert.equal(sceneProgress(-406, 1900, 1000, 912, 88), .5);
  assert.equal(sceneProgress(-900, 1900, 1000, 912, 88), 1);
  assert.equal(sceneProgress(-4000, 1900, 1000, 912, 88), 1);
  assert.equal(sceneProgress(1000, 1900, 1000, 912, 88), 0);
});

test("normal-flow progress supports compact scenes without sticky travel", () => {
  assert.equal(sceneProgress(900, 300, 900), 0);
  assert.equal(sceneProgress(300, 300, 900), .5);
  assert.equal(sceneProgress(-300, 300, 900), 1);
});

test("timeline reaches every authored pose and explosion never reverses", () => {
  for (const frame of heroKeyframes) assert.ok(Math.abs(explosionAt(frame.at) - frame.explosion) < 1e-10);
  let previous = 0;
  for (let step = 0; step <= 1000; step++) {
    const current = explosionAt(step / 1000);
    assert.ok(current >= previous);
    previous = current;
  }
});

test("reverse and fast scrolling reconstruct exactly the same state", () => {
  const progress = [0, .16, .38, .5, .62, .82, 1];
  const forward = progress.map(timelineSegment);
  const reverse = [...progress].reverse().map(timelineSegment).reverse();
  assert.deepEqual(forward, reverse);
  assert.deepEqual(timelineSegment(-1), timelineSegment(0));
  assert.deepEqual(timelineSegment(2), timelineSegment(1));
});

test("camera increases distance in portrait hosts without changing wide framing", () => {
  assert.equal(framedCameraDistance(1.5, 7.4), 7.4);
  assert.ok(framedCameraDistance(.5, 7.4) > framedCameraDistance(1, 7.4));
  assert.ok(Number.isFinite(framedCameraDistance(0, 7.4)));
});
