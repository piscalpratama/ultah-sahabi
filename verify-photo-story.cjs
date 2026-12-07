const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'scroll.html'), 'utf8');
for (const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(script[1]);
const start = html.indexOf('(() => {');
const end = html.indexOf('    try {', start);
assert(start >= 0 && end > start);
const api = vm.runInNewContext(html.slice(start, end) + '\nreturn {photoStory,photoWeights,poseAt,rows,footers};})();', {
  document: {documentElement: {}, getElementById: () => null},
});
const approvedCopy = [
  'Cala, hari ini harimu!',
  'Dulu, kamu muat dalam pelukan kami.',
  'Sekarang, langkah kecilmu sudah ke mana-mana.',
  'Teruslah bermain dan nikmati masa kecilmu.',
  'We’re happy to be by your side as you grow.',
  'May you grow up healthy, happy, and kind.',
  'Selamat ulang tahun, Muhammad Cala Sahabi. We love you.',
];
const animatedCopy = Array.from(api.rows, (lines, index) => [...Array.from(lines, line => line.text), api.footers[index]].join(' ').replace(/\s+/g, ' ').trim());
assert.deepEqual(animatedCopy, approvedCopy, 'Animated story must match the approved wording');
const readingCopy = [...html.matchAll(/<section class="chapter">([\s\S]*?)<div class="reading-gallery/g)].map(match => match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
assert.deepEqual(readingCopy, approvedCopy, 'Reading fallback must match the approved wording');
assert(!html.includes('reading-toggle') && !html.includes('<figcaption'));
const ids = Array.from(api.photoStory.flatMap(variants => variants.map(variant => variant.file)));
assert.equal(ids.length, 19);
assert.equal(new Set(ids).size, 19);
const dwell = Object.fromEntries(ids.map(id => [id, 0]));
for (const id of ids) assert(fs.statSync(path.join(__dirname, 'public/photos', `${id}.jpeg`)).size > 0);
for (let time = 2.05; time <= 58.7; time += 0.05) {
  api.photoStory.forEach((variants, index) => {
    const pose = api.poseAt(time, index + 1);
    const weights = Array.from(api.photoWeights(time, variants));
    assert(weights.every(weight => weight >= 0 && weight <= 1));
    assert(Math.abs(weights.reduce((sum, value) => sum + value, 0) - 1) < 1e-8);
    const centerX = pose.x + pose.w / 2;
    const centerY = pose.y + pose.h / 2;
    if (pose.opacity >= .95 && centerX > 0 && centerX < 720 && centerY > 0 && centerY < 1280) {
      variants.forEach((variant, i) => { if (weights[i] >= .95) dwell[variant.file] += .05; });
    }
  });
}
for (const [id, seconds] of Object.entries(dwell)) assert(seconds >= .75, `Photo ${id} is not shown long enough: ${seconds}`);
assert.equal(api.photoStory[0][0].file, 1);
assert.equal(api.photoStory[9][0].file, 19);
const readingIds = [...html.matchAll(/<img src="public\/photos\/(\d+)\.jpeg"/g)].map(match => Number(match[1]));
assert.equal(readingIds.length, 19);
assert.equal(new Set(readingIds).size, 19);
const result = {approvedCopy: true, photos: 19, frames: 10, readingPhotos: 19, opening: 1, closing: 19,
  minimumClearTimelineSeconds: Math.min(...Object.values(dwell)),
  clearTimelineSeconds: Object.fromEntries(Object.entries(dwell).map(([id, value]) => [id, Number(value.toFixed(2))]))};
fs.writeFileSync(path.join(__dirname, 'out/photo-coverage.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
