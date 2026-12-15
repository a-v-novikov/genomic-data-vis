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

export function randomNormalFrom(mean = 0, sd = 1) {
  let u = 0,
    v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return mean + z * sd;
}

// Generate a correlated variable y given x and the r squared correlation coeff.
// Note: assumes X, Y are std. normal
// Source: https://stats.stackexchange.com/a/38867
export function correlatedValue(x = 10, r2 = 1) {
  let r = Math.sqrt(r2);
  let ve = 1 - r2;
  let SD = Math.sqrt(ve);
  let e = randomNormalFrom(0, SD);
  let y = r * x + e;
  return y;
}
