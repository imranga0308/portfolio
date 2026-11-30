import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const rough = require("roughjs/bundled/rough.cjs.js");

const OUT = fileURLToPath(new URL("../src/data/generated/pen-paths.json", import.meta.url));
mkdirSync(fileURLToPath(new URL("../src/data/generated/", import.meta.url)), { recursive: true });

const PEN = {
  roughness: 1.05,
  bowing: 0.9,
  strokeWidth: 2.5,
  disableMultiStroke: true,
};

function pathsFrom(gen, drawable) {
  return gen
    .toPaths(drawable)
    .filter((p) => p.stroke && p.stroke !== "none")
    .map((p) => p.d);
}

function mergedPath(gen, drawables) {
  return drawables.flatMap((d) => pathsFrom(gen, d)).join(" ");
}

function roughLen(d) {
  const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
  let len = 0;
  for (let i = 2; i < nums.length; i += 2) {
    const dx = nums[i] - nums[i - 2];
    const dy = nums[i - 1] - nums[i - 1];
    len += Math.hypot(dx, dy);
  }
  return Math.max(len, 48);
}

function timed(strokes, totalMs = 1400) {
  const lengths = strokes.map((s) => roughLen(s.d));
  const sum = lengths.reduce((a, b) => a + b, 0);
  let at = 0;
  return strokes.map((s, i) => {
    const dur = (lengths[i] / sum) * totalMs;
    const item = { id: s.id, d: s.d, duration: Math.round(dur), delay: Math.round(at) };
    at += dur;
    return item;
  });
}

function ellipsePoints(cx, cy, rx, ry, steps = 36) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
  }
  return pts;
}

const genHero = rough.generator();
genHero.defaultOptions = { ...genHero.defaultOptions, ...PEN, seed: 11 };

const heroStrokes = [
  {
    id: "circle-problem",
    d: mergedPath(genHero, [genHero.linearPath(ellipsePoints(248, 58, 118, 28), { seed: 11 })]),
  },
  {
    id: "ul-analyse",
    d: mergedPath(genHero, [
      genHero.line(432, 78, 528, 78, { seed: 12 }),
    ]),
  },
  {
    id: "ul-build",
    d: mergedPath(genHero, [genHero.line(548, 78, 612, 78, { seed: 13 })]),
  },
  {
    id: "ul-live",
    d: mergedPath(genHero, [genHero.line(632, 78, 818, 78, { seed: 14 })]),
  },
  {
    id: "arrow-hire",
    d: mergedPath(genHero, [
      genHero.linearPath(
        [
          [248, 88],
          [248, 148],
          [168, 196],
        ],
        { seed: 15 },
      ),
    ]),
  },
  {
    id: "arrow-biz",
    d: mergedPath(genHero, [
      genHero.linearPath(
        [
          [248, 88],
          [248, 148],
          [328, 196],
        ],
        { seed: 16 },
      ),
    ]),
  },
];

const genMig = rough.generator();
genMig.defaultOptions = { ...genMig.defaultOptions, ...PEN, seed: 21 };

const box = (x, y, w, h, seed) => genMig.rectangle(x, y, w, h, { seed, roughness: 0.85 });

function hatchLines(x, y, w, h, gap = 16) {
  const lines = [];
  for (let i = -h; i < w + h; i += gap) {
    lines.push(mergedPath(genMig, [genMig.line(x + i, y, x + i + h, y + h, { seed: 200 + i, roughness: 0.55 })]));
  }
  return lines.join(" ");
}

const legacyBoxes = ["Requirements", "Design", "Build", "Delivery", "Maintenance"].map((label, i) => {
  const y = 24 + i * 96;
  return {
    id: `legacy-${label.toLowerCase()}`,
    label,
    x: 16,
    y,
    outline: mergedPath(genMig, [box(16, y, 156, 64, 30 + i)]),
    hatch: hatchLines(16, y, 156, 64),
  };
});

const newY = 48;
const nodes = [
  { id: "new-requirements", label: "Requirements", x: 248 },
  { id: "new-design", label: "Design", x: 248 },
  { id: "new-build", label: "Build", x: 248 },
  { id: "new-delivery", label: "Delivery", x: 248 },
  { id: "new-maintenance", label: "Maintenance", x: 248 },
].map((n, i) => ({
  ...n,
  y: 24 + i * 96,
  outline: mergedPath(genMig, [box(248, 24 + i * 96, 200, 64, 50 + i)]),
}));

const arrows = [];
for (let i = 0; i < 5; i++) {
  const y = 56 + i * 96;
  const d =
    i < 4
      ? mergedPath(genMig, [
          genMig.line(172, y, 248, y, { seed: 60 + i }),
          genMig.line(448, y, 448, y + 96, { seed: 70 + i }),
        ])
      : mergedPath(genMig, [
          genMig.line(172, y, 248, y, { seed: 80 }),
          mergedPath(genMig, [genMig.linearPath(ellipsePoints(448, y, 44, 30).slice(0, 24), { seed: 81 })]),
        ]);
  arrows.push({ id: `flow-${i}`, d });
}

const bracketGen = rough.generator();
bracketGen.defaultOptions = { ...bracketGen.defaultOptions, ...PEN, seed: 91 };
const bracketPath = mergedPath(bracketGen, [
  bracketGen.linearPath(
    [
      [0, 0],
      [0, 48],
      [18, 48],
    ],
    { seed: 91 },
  ),
]);

const payload = {
  hero: {
    viewBox: "0 0 1000 220",
    width: 1000,
    height: 220,
    strokes: timed(heroStrokes),
  },
  migration: {
    viewBox: "0 0 480 520",
    width: 480,
    height: 520,
    legacyBoxes,
    newNodes: nodes,
    arrows,
  },
  bracket: { d: bracketPath, width: 20, height: 52 },
};

writeFileSync(OUT, JSON.stringify(payload, null, 2) + "\n");
console.log(`pen-paths.json written (${heroStrokes.length} hero strokes)`);