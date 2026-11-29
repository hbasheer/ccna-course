import { s } from "../dom.js";

export const UNIT = 130;
export const TILE = 46;
const SLAB_DEPTH = 12;
const SLAB_RADIUS = 10;
const C = Math.cos(Math.PI / 6);

export const project = (u, v, z = 0) => [(u - v) * C, (u + v) / 2 - z];

const fmt = (list) => list.map((p) => p.map((n) => n.toFixed(2)).join(",")).join(" ");
const points = (list) => fmt(list.map(([u, v, z]) => project(u, v, z)));
const poly = (cls, list) => s("polygon", { class: cls, points: points(list) });
const line = (cls, list) => s("polyline", { class: cls, points: points(list) });

const matrix = (a, b, c, d, [e, f]) => `matrix(${a} ${b} ${c} ${d} ${e.toFixed(2)} ${f.toFixed(2)})`;
const onTop = (u, v, z) => matrix(C, 0.5, -C, 0.5, project(u, v, z));
const onLeft = (u, v, z) => matrix(C, 0.5, 0, 1, project(u, v, z));
const onRight = (u, v, z) => matrix(C, -0.5, 0, 1, project(u, v, z));

function box(u, v, a, b, h, z0 = 0, cls = "") {
  const z1 = z0 + h;
  return s(
    "g",
    { class: `iso-box ${cls}`.trim() },
    poly("face-left", [[u - a, v + b, z0], [u + a, v + b, z0], [u + a, v + b, z1], [u - a, v + b, z1]]),
    poly("face-right", [[u + a, v - b, z0], [u + a, v + b, z0], [u + a, v + b, z1], [u + a, v - b, z1]]),
    poly("face-top", [[u - a, v - b, z1], [u + a, v - b, z1], [u + a, v + b, z1], [u - a, v + b, z1]]),
    line("edge-hi", [[u - a, v + b, z1], [u + a, v + b, z1], [u + a, v - b, z1]]),
  );
}

function roundedOutline(a, r, z) {
  const out = [];
  const corners = [[a - r, a - r, 0], [-(a - r), a - r, 90], [-(a - r), -(a - r), 180], [a - r, -(a - r), 270]];
  for (const [cu, cv, start] of corners) {
    for (let i = 0; i <= 6; i++) {
      const t = ((start + i * 15) * Math.PI) / 180;
      out.push(project(cu + Math.cos(t) * r, cv + Math.sin(t) * r, z));
    }
  }
  return out;
}

function hull(pts) {
  const sorted = [...pts].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

function clipSide(polygon, keepLeft) {
  const inside = (p) => (keepLeft ? p[0] <= 0 : p[0] >= 0);
  const out = [];
  polygon.forEach((p, i) => {
    const q = polygon[(i + 1) % polygon.length];
    if (inside(p)) out.push(p);
    if (inside(p) !== inside(q)) {
      const t = p[0] / (p[0] - q[0]);
      out.push([0, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return out;
}

export function tile() {
  const a = TILE;
  const side = hull([...roundedOutline(a, SLAB_RADIUS, 0), ...roundedOutline(a, SLAB_RADIUS, -SLAB_DEPTH)]);
  return s(
    "g",
    { class: "tile" },
    s("polygon", { class: "contact-shadow", points: fmt(hull(roundedOutline(a + 1, SLAB_RADIUS, -SLAB_DEPTH - 3))) }),
    s("polygon", { class: "slab-left", points: fmt(clipSide(side, true)) }),
    s("polygon", { class: "slab-right", points: fmt(clipSide(side, false)) }),
    s(
      "g",
      { transform: onTop(0, 0, 0) },
      s("rect", { class: "slab-top", x: -a, y: -a, width: 2 * a, height: 2 * a, rx: SLAB_RADIUS }),
      s("rect", { class: "slab-inset", x: -a + 7, y: -a + 7, width: 2 * a - 14, height: 2 * a - 14, rx: SLAB_RADIUS - 4 }),
      s("rect", { class: "slab-rim", x: -a + 0.8, y: -a + 0.8, width: 2 * a - 1.6, height: 2 * a - 1.6, rx: SLAB_RADIUS - 0.5 }),
    ),
  );
}

export function tileAlert() {
  const a = TILE;
  return s("g", { transform: onTop(0, 0, 0) }, s("rect", { class: "tile-alert", x: -a, y: -a, width: 2 * a, height: 2 * a, rx: SLAB_RADIUS }));
}

export const objectShadow = () => s("ellipse", { class: "object-shadow", cx: 0, cy: 2, rx: 40, ry: 21 });

export const tileFrontY = project(TILE, TILE, -SLAB_DEPTH)[1];

function lidMatrix(u, v, z, tilt, lid) {
  const length = Math.hypot(tilt, lid);
  const dx = (-tilt * C) / length;
  const dy = (tilt / 2 + lid) / length;
  return { transform: matrix(C, 0.5, dx.toFixed(4), dy.toFixed(4), project(u, v, z)), length };
}

function laptop({ u, v, z, a, b, lid, content }) {
  const baseH = 3;
  const zb = z + baseH;
  const hinge = v - b + 1.5;
  const tilt = lid * 0.24;
  const zt = zb + lid;
  const back = 2.4;
  const keys = [];
  const cols = Math.floor((2 * a - 8) / 6.4);
  const rows = 3;
  const keyLeft = -((cols - 1) * 6.4) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      keys.push(s("rect", { class: "key", x: keyLeft + c * 6.4 - 2.5, y: -b + 5 + r * 5.6, width: 5, height: 4, rx: 0.9 }));
    }
  }
  const { transform, length } = lidMatrix(u - a, hinge - tilt, zt, tilt, lid);
  const width = 2 * a;
  const screen = s("rect", { class: "screen", x: 2.6, y: 2.6, width: width - 5.2, height: length - 5.2, rx: 1.6 });
  return {
    parts: [
      box(u, v, a, b, baseH, z, "laptop-base"),
      s(
        "g",
        { transform: onTop(u, v, zb) },
        keys,
        s("rect", { class: "trackpad", x: -9, y: b - 9, width: 18, height: 6.5, rx: 1.2 }),
      ),
      poly("face-right", [[u - a, hinge - back, zb], [u + a, hinge - back, zb], [u + a, hinge - back - tilt, zt], [u - a, hinge - back - tilt, zt]]),
      poly("face-right lid-edge", [[u + a, hinge, zb], [u + a, hinge - back, zb], [u + a, hinge - back - tilt, zt], [u + a, hinge - tilt, zt]]),
      poly("face-left lid", [[u - a, hinge, zb], [u + a, hinge, zb], [u + a, hinge - tilt, zt], [u - a, hinge - tilt, zt]]),
      s(
        "g",
        { transform },
        s("rect", { class: "screen-glow", x: 2.6, y: 2.6, width: width - 5.2, height: length - 5.2, rx: 1.6 }),
        screen,
        content(width, length),
      ),
    ],
    screen,
  };
}

function browserScreen(width, height) {
  return [
    s("rect", { class: "screen-bar", x: 2.6, y: 2.6, width: width - 5.2, height: 5, rx: 1.4 }),
    [0, 1, 2].map((i) => s("circle", { class: "screen-dot", cx: 6 + i * 3.6, cy: 5.1, r: 1 })),
    s("rect", { class: "screen-line", x: 7, y: 11, width: width * 0.42, height: 3, rx: 1.5 }),
    s("rect", { class: "screen-card", x: 7, y: 17, width: width * 0.38, height: height - 24, rx: 1.5 }),
    [0, 1, 2].map((i) => s("rect", { class: "screen-line dim", x: width * 0.5, y: 18 + i * 5, width: width * [0.36, 0.28, 0.32][i], height: 2.2, rx: 1.1 })),
  ];
}

function codeScreen(width) {
  const rows = [[0, 0.5], [1, 0.38], [1, 0.46], [2, 0.3], [1, 0.22], [0, 0.34]];
  return [
    rows.map(([indent, w], i) =>
      s("rect", { class: `screen-line${i % 3 === 2 ? " dim" : ""}`, x: 5 + indent * 4, y: 5 + i * 3.8, width: (width - 10) * w, height: 2.2, rx: 1.1 }),
    ),
    s("rect", { class: "screen-cursor", x: 5, y: 5 + rows.length * 3.8, width: 3.4, height: 2.6 }),
  ];
}

function browserLaptop() {
  const { parts, screen } = laptop({ u: 0, v: 6, z: 0, a: 30, b: 21, lid: 40, content: browserScreen });
  return { parts, react: [screen] };
}

function serverTower() {
  const leds = [0, 1, 2, 3, 4].map((i) => s("circle", { class: "led", cx: 9 + i * 5.6, cy: 8.5, r: 1.6 }));
  const bayLeds = [0, 1, 2, 3, 4].map((i) => s("rect", { class: "bay-led", x: 30, y: 18.5 + i * 10, width: 3, height: 2, rx: 0.6 }));
  return {
    parts: [
      box(0, 0, 21, 25, 76, 0),
      s(
        "g",
        { transform: onLeft(-21, 25, 76) },
        s("rect", { class: "panel-strip", x: 4, y: 4, width: 34, height: 9, rx: 2 }),
        leds,
        [0, 1, 2, 3, 4].map((i) =>
          s(
            "g",
            null,
            s("rect", { class: "bay", x: 4, y: 16 + i * 10, width: 34, height: 7.5, rx: 1.4 }),
            s("line", { class: "bay-grip", x1: 8, y1: 19.8 + i * 10, x2: 22, y2: 19.8 + i * 10 }),
          ),
        ),
        bayLeds,
        [0, 1, 2, 3, 4, 5].map((i) => s("line", { class: "vent", x1: 6 + i * 5, y1: 69, x2: 6 + i * 5, y2: 72 })),
      ),
      s(
        "g",
        { transform: onRight(21, 25, 76) },
        [0, 1, 2, 3, 4, 5, 6, 7].map((r) =>
          [0, 1, 2, 3].map((c) => s("rect", { class: "grille", x: 9 + c * 8.5, y: 10 + r * 6.5, width: 5.5, height: 2, rx: 1 })),
        ),
      ),
    ],
    react: [...leds, ...bayLeds],
  };
}

function cylinder(z0, r, h, top) {
  const rx = r * Math.SQRT2 * C;
  const ry = (r * Math.SQRT2) / 2;
  const yb = -z0;
  const yt = -(z0 + h);
  const split = rx * 0.28;
  const splitY = ry * Math.sqrt(1 - (split / rx) ** 2);
  const ring = s("path", { class: "ring", d: `M ${-rx},${yt} A ${rx} ${ry} 0 0 0 ${rx},${yt}` });
  const gloss = top ? s("ellipse", { class: "gloss", cx: -rx * 0.28, cy: yt - ry * 0.22, rx: rx * 0.42, ry: ry * 0.32 }) : null;
  return {
    el: s(
      "g",
      { class: "iso-cyl" },
      s("path", { class: "face-left cyl-body", d: `M ${-rx},${yt} V ${yb} A ${rx} ${ry} 0 0 0 ${rx},${yb} V ${yt} Z` }),
      s("path", { class: "cyl-dark", d: `M ${split},${yt + splitY} V ${yb + splitY} A ${rx} ${ry} 0 0 0 ${rx},${yb} V ${yt} A ${rx} ${ry} 0 0 1 ${split},${yt + splitY} Z` }),
      s("ellipse", { class: "face-top cyl-top", cx: 0, cy: yt, rx, ry }),
      top ? s("ellipse", { class: "cyl-cap", cx: 0, cy: yt, rx: rx * 0.62, ry: ry * 0.62 }) : null,
      gloss,
      ring,
    ),
    react: [ring, gloss].filter(Boolean),
  };
}

function database() {
  const stack = [0, 17, 34].map((z, i) => cylinder(z, 27, 14, i === 2));
  return { parts: stack.map((c) => c.el), react: stack.flatMap((c) => c.react) };
}

function gearPath(r, teeth) {
  const out = [];
  for (let i = 0; i < teeth * 2; i++) {
    const radius = i % 2 === 0 ? r : r * 0.76;
    const a0 = ((i + 0.12) / (teeth * 2)) * Math.PI * 2;
    const a1 = ((i + 0.88) / (teeth * 2)) * Math.PI * 2;
    out.push(`${(Math.cos(a0) * radius).toFixed(2)},${(Math.sin(a0) * radius).toFixed(2)}`);
    out.push(`${(Math.cos(a1) * radius).toFixed(2)},${(Math.sin(a1) * radius).toFixed(2)}`);
  }
  return `M ${out.join(" L ")} Z`;
}

function serviceBox() {
  const gear = s("g", { class: "gear" }, s("path", { class: "gear-body", d: gearPath(14, 8) }), s("circle", { class: "gear-hole", r: 4.6 }));
  const port = s("rect", { class: "port-light", x: 39, y: 10, width: 6, height: 3.4, rx: 1 });
  return {
    parts: [
      box(0, 0, 27, 27, 32, 0),
      s("g", { transform: onTop(0, 0, 32) }, s("rect", { class: "top-plate", x: -20, y: -20, width: 40, height: 40, rx: 5 }), gear),
      s(
        "g",
        { transform: onLeft(-27, 27, 32) },
        s("rect", { class: "port", x: 7, y: 8, width: 26, height: 14, rx: 2.4 }),
        [0, 1, 2, 3].map((i) => s("rect", { class: "port-pin", x: 11 + i * 5, y: 11.5, width: 2.6, height: 5, rx: 0.5 })),
        port,
        s("rect", { class: "panel-strip", x: 7, y: 25, width: 40, height: 2.4, rx: 1.2 }),
      ),
      s(
        "g",
        { transform: onRight(27, 27, 32) },
        [0, 1, 2].map((i) => s("rect", { class: "grille", x: 10 + i * 11, y: 10, width: 7, height: 12, rx: 2 })),
      ),
    ],
    react: [port],
    spin: [gear],
  };
}

function robot() {
  const eyes = [0, 1].map((i) => s("circle", { class: "eye", cx: 15 + i * 14, cy: 16, r: 3.4 }));
  const [ax, ay] = project(0, 0, 48);
  const tip = s("circle", { class: "antenna-tip", cx: ax, cy: ay - 17, r: 3.4 });
  return {
    parts: [
      box(0, 0, 8, 8, 9, 0),
      box(0, 0, 23, 23, 39, 9),
      s(
        "g",
        { transform: onLeft(-23, 23, 48) },
        s("rect", { class: "visor", x: 5, y: 7, width: 36, height: 18, rx: 6 }),
        s("rect", { class: "visor-shine", x: 8, y: 9, width: 14, height: 2, rx: 1 }),
        eyes,
        [0, 1, 2, 3].map((i) => s("rect", { class: "grille", x: 13 + i * 5.5, y: 30, width: 3, height: 4, rx: 0.8 })),
      ),
      s(
        "g",
        { transform: onRight(23, 23, 48) },
        s("circle", { class: "ear", cx: 23, cy: 19, r: 7 }),
        s("circle", { class: "ear-core", cx: 23, cy: 19, r: 3 }),
      ),
      s("line", { class: "antenna", x1: ax, y1: ay, x2: ax, y2: ay - 14 }),
      s("circle", { class: "antenna-glow", cx: ax, cy: ay - 17, r: 6 }),
      tip,
    ],
    react: [...eyes, tip],
  };
}

function hoodedAttacker() {
  const [fx, fy] = project(-6, -26, 0);
  const eyes = [-1, 1].map((d) => s("circle", { class: "eye", cx: fx + d * 4.6, cy: fy - 66, r: 1.6 }));
  const figure = s(
    "g",
    { class: "figure" },
    s("path", {
      class: "face-left",
      d: `M ${fx - 25},${fy - 26} C ${fx - 25},${fy - 44} ${fx - 16},${fy - 52} ${fx},${fy - 52} C ${fx + 16},${fy - 52} ${fx + 25},${fy - 44} ${fx + 25},${fy - 26} Z`,
    }),
    s("path", { class: "face-right", d: `M ${fx + 4},${fy - 52} C ${fx + 16},${fy - 52} ${fx + 25},${fy - 44} ${fx + 25},${fy - 26} L ${fx + 8},${fy - 26} Z` }),
    s("path", {
      class: "face-top hood",
      d: `M ${fx - 16},${fy - 48} C ${fx - 19},${fy - 70} ${fx - 9},${fy - 84} ${fx},${fy - 86} C ${fx + 9},${fy - 84} ${fx + 19},${fy - 70} ${fx + 16},${fy - 48} Z`,
    }),
    s("ellipse", { class: "hood-face", cx: fx, cy: fy - 63, rx: 9, ry: 11 }),
    s("ellipse", { class: "face-glow", cx: fx, cy: fy - 58, rx: 8, ry: 6 }),
    eyes,
  );
  const { parts, screen } = laptop({ u: 6, v: 6, z: 18, a: 21, b: 13, lid: 30, content: codeScreen });
  return {
    parts: [figure, box(0, 4, 31, 19, 18, 0, "desk"), ...parts],
    react: [screen, ...eyes],
  };
}

function arrow(x, y, angle, cls = "top-arrow") {
  return s("polygon", { class: cls, points: "-6,-1.6 1,-1.6 1,-4 6,0 1,4 1,1.6 -6,1.6", transform: `translate(${x} ${y}) rotate(${angle})` });
}

function router() {
  const body = cylinder(0, 27, 20, false);
  return {
    parts: [
      body.el,
      s("g", { transform: onTop(0, 0, 20) }, arrow(-14, 0, 0), arrow(14, 0, 180), arrow(0, -12, 270), arrow(0, 12, 90)),
    ],
    react: body.react,
  };
}

function switchBox(layer3) {
  const leds = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => s("rect", { class: "led", x: 6.5 + i * 7, y: 3, width: 3, height: 1.6, rx: 0.6 }));
  const top = layer3
    ? [s("circle", { class: "top-ring", r: 13 }), arrow(-6, -4, 0), arrow(6, 4, 180), arrow(0, -16, 270), arrow(0, 16, 90)]
    : [arrow(-4, -6, 0), arrow(4, 6, 180)];
  return {
    parts: [
      box(0, 0, 32, 22, 16, 0),
      s("g", { transform: onTop(0, 0, 16) }, s("rect", { class: "top-plate", x: -27, y: -17, width: 54, height: 34, rx: 4 }), top),
      s(
        "g",
        { transform: onLeft(-32, 22, 16) },
        leds,
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => s("rect", { class: "port", x: 6 + i * 7, y: 6, width: 5, height: 5, rx: 0.8 })),
      ),
    ],
    react: leds,
  };
}

function hub() {
  const leds = [0, 1, 2, 3].map((i) => s("circle", { class: "led", cx: 9 + i * 10, cy: 3.4, r: 1.2 }));
  return {
    parts: [
      box(0, 0, 24, 16, 11, 0),
      s("g", { transform: onTop(0, 0, 11) }, s("rect", { class: "top-plate", x: -19, y: -11, width: 38, height: 22, rx: 3 }), arrow(-5, 0, 0), arrow(5, 0, 180)),
      s("g", { transform: onLeft(-24, 16, 11) }, leds, [0, 1, 2, 3].map((i) => s("rect", { class: "port", x: 6 + i * 10, y: 5, width: 6, height: 4, rx: 0.8 }))),
    ],
    react: leds,
  };
}

function firewall() {
  const rows = [0, 1, 2, 3, 4, 5];
  const light = s("circle", { class: "led", cx: 53, cy: 4, r: 1.6 });
  return {
    parts: [
      box(0, 0, 30, 13, 42, 0),
      s(
        "g",
        { transform: onLeft(-30, 13, 42) },
        rows.map((r) => s("line", { class: "brick-line", x1: 0, y1: 7 + r * 7, x2: 60, y2: 7 + r * 7 })),
        rows.map((r) =>
          [0, 1, 2, 3].map((c) => {
            const x = (r % 2 ? 8 : 16) + c * 16;
            return x < 60 ? s("line", { class: "brick-line", x1: x, y1: r * 7, x2: x, y2: r * 7 + 7 }) : null;
          }),
        ),
        light,
      ),
      s(
        "g",
        { transform: onRight(30, 13, 42) },
        rows.map((r) => s("line", { class: "brick-line", x1: 0, y1: 7 + r * 7, x2: 26, y2: 7 + r * 7 })),
      ),
    ],
    react: [light],
  };
}

function accessPoint() {
  const body = cylinder(0, 24, 8, true);
  const [, topY] = project(0, 0, 8);
  const waves = [12, 20, 28].map((r) =>
    s("path", { class: "wave", d: `M ${-r * 0.8},${topY - 22 - r * 0.25} A ${r} ${r} 0 0 1 ${r * 0.8},${topY - 22 - r * 0.25}` }),
  );
  return { parts: [body.el, s("circle", { class: "led", cx: 0, cy: topY, r: 2.2 }), ...waves], react: waves };
}

function controller() {
  const units = [0, 13].map((z) => {
    const leds = [0, 1, 2].map((i) => s("circle", { class: "led", cx: 8 + i * 5, cy: 6, r: 1.3 }));
    return {
      leds,
      el: s(
        "g",
        null,
        box(0, 0, 30, 22, 12, z),
        s("g", { transform: onLeft(-30, 22, z + 12) }, s("rect", { class: "panel-strip", x: 24, y: 4, width: 30, height: 4, rx: 1.4 }), leds),
      ),
    };
  });
  return { parts: units.map((u) => u.el), react: units.flatMap((u) => u.leds) };
}

function desktopScreen(width, height) {
  return s(
    "g",
    null,
    s("rect", { class: "screen-bar", x: 2.6, y: 2.6, width: width - 5.2, height: 4, rx: 1.4 }),
    s("rect", { class: "screen-card", x: 7, y: 10, width: width * 0.4, height: height * 0.42, rx: 1.6 }),
    s("rect", { class: "screen-line", x: width * 0.55, y: 11, width: width * 0.32, height: 2, rx: 1 }),
    s("rect", { class: "screen-line dim", x: width * 0.55, y: 16, width: width * 0.24, height: 2, rx: 1 }),
  );
}

function pc() {
  const screen = s("rect", { class: "screen", x: 2.4, y: 2.4, width: 35.2, height: 21, rx: 1.4 });
  const power = s("circle", { class: "led", cx: 4.5, cy: 5, r: 1.3 });
  return {
    parts: [
      box(-22, 6, 8, 15, 40, 0),
      s("g", { transform: onLeft(-30, 21, 40) }, power, s("rect", { class: "panel-strip", x: 3, y: 10, width: 10, height: 2.4, rx: 1 })),
      box(12, 0, 4, 4, 8, 0),
      box(12, 0, 20, 2.5, 26, 8),
      s("g", { transform: onLeft(-8, 2.5, 34) }, screen, desktopScreen(40, 26)),
    ],
    react: [screen, power],
  };
}

function laptopComputer() {
  const { parts, screen } = laptop({ u: 0, v: 6, z: 0, a: 30, b: 21, lid: 40, content: desktopScreen });
  return { parts, react: [screen] };
}

function phone() {
  const screen = s("rect", { class: "screen", x: 2.6, y: 5, width: 26.8, height: 31, rx: 2 });
  return {
    parts: [box(0, 0, 16, 3.5, 44, 0), s("g", { transform: onLeft(-16, 3.5, 44) }, screen, s("rect", { class: "screen-bar", x: 11, y: 39, width: 10, height: 1.8, rx: 0.9 }))],
    react: [screen],
  };
}

function printer() {
  const light = s("circle", { class: "led", cx: 46, cy: 5, r: 1.5 });
  return {
    parts: [
      box(0, -11, 17, 1.5, 18, 20, "paper"),
      box(0, 0, 26, 20, 20, 0),
      s("g", { transform: onTop(0, 0, 20) }, s("rect", { class: "top-plate", x: -20, y: -6, width: 40, height: 20, rx: 3 })),
      s("g", { transform: onLeft(-26, 20, 20) }, s("rect", { class: "port", x: 10, y: 9, width: 32, height: 4, rx: 1 }), light),
    ],
    react: [light],
  };
}

function ipPhone() {
  const screen = s("rect", { class: "screen", x: -7, y: -12, width: 16, height: 10, rx: 1.2 });
  return {
    parts: [
      box(0, 0, 22, 16, 9, 0),
      box(-15, 0, 5, 14, 6, 9),
      s(
        "g",
        { transform: onTop(0, 0, 9) },
        screen,
        [0, 1, 2].map((r) => [0, 1, 2].map((c) => s("rect", { class: "key", x: -6 + c * 5.5, y: 1 + r * 4, width: 3.5, height: 2.6, rx: 0.6 }))),
      ),
    ],
    react: [screen],
  };
}

function modem() {
  const leds = [0, 1, 2, 3, 4].map((i) => s("circle", { class: "led", cx: 6, cy: 6 + i * 5.5, r: 1.4 }));
  return {
    parts: [box(0, 0, 9, 18, 34, 0), s("g", { transform: onLeft(-9, 18, 34) }, leds), s("g", { transform: onRight(9, 18, 34) }, [0, 1, 2, 3].map((i) => s("rect", { class: "grille", x: 8 + i * 6, y: 6, width: 3, height: 20, rx: 1 })))],
    react: leds,
  };
}

function cloud() {
  const puffs = [
    [-18, -36, 17, 13],
    [2, -46, 22, 18],
    [21, -35, 16, 13],
    [0, -30, 30, 12],
  ];
  return {
    parts: [
      s("g", { class: "cloud-shade", transform: "translate(3 4)" }, puffs.map(([cx, cy, rx, ry]) => s("ellipse", { cx, cy, rx, ry }))),
      s("g", { class: "cloud-puff" }, puffs.map(([cx, cy, rx, ry]) => s("ellipse", { cx, cy, rx, ry }))),
    ],
  };
}

export const OBJECT_TOP = {
  browser: -58,
  attacker: -106,
  server: -104,
  db: -62,
  service: -56,
  bot: -74,
  router: -44,
  switch: -36,
  l3switch: -36,
  hub: -28,
  firewall: -64,
  ap: -66,
  wlc: -44,
  pc: -66,
  laptop: -58,
  phone: -60,
  printer: -52,
  ipphone: -30,
  modem: -56,
  cloud: -66,
};

const OBJECTS = {
  browser: browserLaptop,
  attacker: hoodedAttacker,
  server: serverTower,
  db: database,
  service: serviceBox,
  bot: robot,
  router,
  switch: () => switchBox(false),
  l3switch: () => switchBox(true),
  hub,
  firewall,
  ap: accessPoint,
  wlc: controller,
  pc,
  laptop: laptopComputer,
  phone,
  printer,
  ipphone: ipPhone,
  modem,
  cloud,
};

export function isoObject(kind) {
  const make = OBJECTS[kind] ?? serviceBox;
  const { parts, react = [], spin = [] } = make();
  return { el: s("g", { class: "iso-object" }, parts), react, spin };
}

const ICONS = {
  browser: ["M2.5 3.5 H9.5 V8 H2.5 Z", "M1 9.5 H11"],
  attacker: ["M3 10 C3 4 4.5 1.8 6 1.8 C7.5 1.8 9 4 9 10", "M4.6 6 H7.4"],
  server: ["M3 1.5 H9 V10.5 H3 Z", "M4.5 4 H7.5", "M4.5 6.5 H7.5"],
  db: ["M2.5 3 C2.5 1.4 9.5 1.4 9.5 3 V9 C9.5 10.6 2.5 10.6 2.5 9 Z", "M2.5 3 C2.5 4.6 9.5 4.6 9.5 3", "M2.5 6 C2.5 7.6 9.5 7.6 9.5 6"],
  service: ["M2 3.5 H10 V9.5 H2 Z", "M4.5 5.5 V7.5", "M7.5 5.5 V7.5"],
  bot: ["M2.5 4 H9.5 V10 H2.5 Z", "M6 4 V1.8", "M4.4 7 H4.6", "M7.4 7 H7.6"],
  router: ["M1.5 5 A4.5 2.2 0 0 1 10.5 5 V7.5 A4.5 2.2 0 0 1 1.5 7.5 Z", "M4 5 H8"],
  switch: ["M1 4 H11 V8.5 H1 Z", "M3 5.6 H8.5", "M9 6.9 H3.5"],
  l3switch: ["M1 4 H11 V8.5 H1 Z", "M3.5 6.2 H8.5", "M6 4 V8.5"],
  hub: ["M2 5 H10 V8.5 H2 Z", "M4 6.7 H8"],
  firewall: ["M1.5 2.5 H10.5 V9.5 H1.5 Z", "M1.5 6 H10.5", "M4.5 2.5 V6", "M7.5 6 V9.5"],
  ap: ["M4 9 H8", "M3 6 A4 4 0 0 1 9 6", "M1.5 3.8 A6.5 6.5 0 0 1 10.5 3.8"],
  wlc: ["M1.5 3 H10.5 V5.5 H1.5 Z", "M1.5 6.5 H10.5 V9 H1.5 Z"],
  pc: ["M1.5 2 H10.5 V7.5 H1.5 Z", "M6 7.5 V9.8", "M3.8 10 H8.2"],
  laptop: ["M2.5 3 H9.5 V7.5 H2.5 Z", "M1 9 H11"],
  phone: ["M4 1.5 H8 V10.5 H4 Z", "M5.5 9 H6.5"],
  printer: ["M3 1.5 H9 V4.5 H3 Z", "M1.5 4.5 H10.5 V8.5 H1.5 Z", "M3 8.5 H9 V10.5 H3 Z"],
  ipphone: ["M1.5 6 H10.5 V10 H1.5 Z", "M2 6 C2 2.5 10 2.5 10 6"],
  modem: ["M3.5 1.5 H8.5 V10.5 H3.5 Z", "M5 4 H7", "M5 6 H7", "M5 8 H7"],
  cloud: ["M3.5 9 A2.5 2.5 0 0 1 3.5 4 A3 3 0 0 1 9 4.5 A2.25 2.25 0 0 1 9 9 Z"],
};

export function kindIcon(kind) {
  return s("g", { class: "kind-icon" }, (ICONS[kind] ?? ICONS.service).map((d) => s("path", { d, transform: "translate(-6 -6)" })));
}
