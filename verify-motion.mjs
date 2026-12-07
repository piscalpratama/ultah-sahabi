import assert from 'node:assert/strict';
import {boundaries, poseAt, redAt} from './src/portrait-motion.mjs';

let maximumStep = 0;
for (let id = 1; id <= 10; id++) {
  let previous = poseAt(0, id);
  for (let frame = 1; frame < 3600; frame++) {
    const pose = poseAt(frame / 60, id);
    assert(Object.values(pose).every(Number.isFinite));
    assert(pose.w > 0 && pose.h > 0 && pose.opacity >= 0 && pose.opacity <= 1);
    maximumStep = Math.max(maximumStep, Math.hypot(pose.x - previous.x, pose.y - previous.y));
    assert(Math.abs(pose.angle - previous.angle) < 1, 'Rotation jumps between frames');
    previous = pose;
  }
  for (const boundary of boundaries.slice(1, -1)) {
    const before = poseAt(boundary + 1.35 - 0.00001, id);
    const after = poseAt(boundary + 1.35 + 0.00001, id);
    for (const key of Object.keys(before)) assert(Math.abs(before[key] - after[key]) < .001, `Pose jumps at ${boundary}`);
  }
}
assert(maximumStep < 40, 'Photo movement jumps between frames');
for (let frame = 0; frame < 3600; frame++) assert(redAt(frame / 60) >= 0 && redAt(frame / 60) <= 1);
console.log(`PASS: all 3,600 frames have continuous photo poses; max step ${maximumStep.toFixed(2)} design pixels/frame.`);
