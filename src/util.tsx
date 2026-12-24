export const GLOBALWIDTH = 1050;
export const GLOBALHEIGHT = 700;
export const GLOBALWIDTH_STR: string = GLOBALWIDTH.toString();
export const GLOBALHEIGHT_STR: string = GLOBALHEIGHT.toString();
// Helpful functions
export function trait_join(strs: string[]) {
  return strs.join("").toLowerCase().replace(/ /g, "");
}

export function trait_title(strs: string[]) {
  return caps_first_letter(strs.join(" & ").toLowerCase());
}

export function caps_first_letter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// function color_if_debug(color: string) {
//   if (container_debug_colors) return color;
//   else return "transparent";
// }

export function random_color() {
  return "#" + (((1 << 24) * Math.random()) | 0).toString(16).padStart(6, "f");
}

export function random_color_light() {
  const r = (128 + Math.trunc(Math.random() * 127))
    .toString(16)
    .padStart(2, "f");
  const g = (128 + Math.trunc(Math.random() * 127))
    .toString(16)
    .padStart(2, "f");
  const b = (128 + Math.trunc(Math.random() * 127))
    .toString(16)
    .padStart(2, "f");
  return "#" + r + g + b;
}

// Generate a correlated variable y given x and the r squared correlation coeff.
// Note: assumes X, Y are std. normal
// Source: https://stats.stackexchange.com/a/38867
export function correlatedValue(x = 10, r2 = 1) {
  let r = Math.sqrt(r2);
  let ve = 1 - r2;
  let SD = Math.sqrt(ve);
  let e = randomNormalFrom(Math.random, 0, SD);
  let y = r * x + e;
  return y;
}

export function hashString(str: string) {
  let h = 1779033703;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

export function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function smoothstep(min: number, max: number, value: number) {
  const t = clamp((value - min) / (max - min));
  return t * t * (3 - 2 * t);
}

export function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomNormalFrom(rng: () => number, mean = 0, sd = 1) {
  let u = 0,
    v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return mean + z * sd;
}

export function shuffle(array: any[], rng: () => number) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface Posn {
  x: number;
  y: number;
}

export function distSq(p1: Posn, p2: Posn) {
  return (p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2
}