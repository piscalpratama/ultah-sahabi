export const boundaries = [0, 7, 11.5, 21.5, 32, 42, 52.5, 60];
export const smooth = (value) => {
  const x = Math.max(0, Math.min(1, value));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const p = (x, y, w, h, angle) => ({x, y, w, h, angle, opacity: 1});
const layouts = [
  {1:p(250,490,350,465,7), 2:p(65,750,235,310,-10)},
  {1:p(-50,130,285,370,-12), 2:p(480,205,280,365,10), 3:p(-65,900,285,370,-8), 4:p(490,880,280,365,12)},
  {3:p(45,410,305,400,-7), 4:p(365,600,300,390,8), 5:p(100,895,225,290,-5)},
  {5:p(125,505,430,545,-5), 6:p(470,870,210,275,9)},
  {7:p(65,550,285,370,-9), 8:p(370,745,280,365,7), 9:p(45,970,185,240,-4)},
  {8:p(55,455,330,430,-8), 9:p(420,775,245,320,9)},
  {10:p(175,175,370,485,3)},
];

function restingPose(index, id) {
  return layouts[index][id] ?? {x: id % 2 ? -460 : 930, y: 320 + id * 47, w: 260, h: 340, angle: id % 2 ? -18 : 18, opacity: 0};
}

export function poseAt(time, id) {
  let index = 0;
  while (index < 6 && time >= boundaries[index + 1] + 1.35) index++;
  const current = restingPose(index, id);
  if (index === 6) return {...current};
  const next = restingPose(index + 1, id);
  const stagger = (id % 3 - 1) * 0.055;
  const amount = smooth((time - boundaries[index + 1] + 1.15 - stagger) / (2.5 - stagger));
  return Object.fromEntries(Object.keys(current).map(key => [key, current[key] + (next[key] - current[key]) * amount]));
}

export function redAt(time) {
  return smooth((time - 30.8) / 2.4) * (1 - smooth((time - 40.8) / 2.4));
}
