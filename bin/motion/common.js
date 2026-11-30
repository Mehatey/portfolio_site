/* Shared timing helpers for the cover animations.
   Every scene is a pure function of time: render(t) sets the whole frame, so a
   frame can be rendered in any order and the loop closes exactly. */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const E = {
  linear: (x) => x,
  inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  glide: (x) => (x < 0.5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2),
  out: (x) => 1 - Math.pow(1 - x, 4),
  in: (x) => x * x * x,
  spring: (x) => (x >= 1 ? 1 : 1 - Math.exp(-6.8 * x) * Math.cos(7.2 * x)),
};
/* Progress of t through the window a..b, eased, always 0..1 at the ends. */
const seg = (t, a, b, ease = E.inOut) => ease(clamp((t - a) / (b - a)));
/* Up then down: 0 outside a..b, 1 in the middle. */
const bump = (t, a, b) => Math.sin(Math.PI * clamp((t - a) / (b - a)));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* The pointer: follows keyframes [time, x, y], dips on each click and throws a ring. */
function pointer(t, keys, clicks, show) {
  const cur = $("#cursor");
  const ring = $("#ring");
  let x = keys[0][1];
  let y = keys[0][2];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, x0, y0] = keys[i];
    const [t1, x1, y1] = keys[i + 1];
    if (t >= t0) {
      const p = seg(t, t0, t1, E.inOut);
      x = lerp(x0, x1, p);
      y = lerp(y0, y1, p);
    }
  }
  let press = 0;
  let r = null;
  for (const c of clicks) {
    press = Math.max(press, bump(t, c - 0.09, c + 0.13));
    if (t >= c && t < c + 0.5) r = c;
  }
  const vis = Math.max(0, ...show.map(([a, b]) => Math.min(seg(t, a, a + 0.25), 1 - seg(t, b - 0.25, b))));
  cur.style.opacity = vis;
  cur.style.transform = `translate(${x}px, ${y}px) scale(${1 - 0.16 * press})`;
  if (r === null) ring.style.opacity = 0;
  else {
    const p = seg(t, r, r + 0.5, E.out);
    ring.style.opacity = (1 - p) * 0.55 * vis;
    ring.style.transform = `translate(${x}px, ${y}px) scale(${lerp(0.2, 1.5, p)})`;
  }
}
