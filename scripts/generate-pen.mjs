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
    const item = {
      id: s.id,
      d: s.d,
      tplW: s.tplW,
      tplH: s.tplH,
      anchor: s.anchor,
      duration: Math.round(dur),
      delay: Math.round(at),
    };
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

const CIRCLE_W = 228;
const CIRCLE_H = 58;
const circleD = mergedPath(genHero, [
  genHero.linearPath(ellipsePoints(CIRCLE_W / 2, CIRCLE_H / 2, CIRCLE_W / 2 - 6, CIRCLE_H / 2 - 5, 32), {
    seed: 11,
  }),
]);

function underline(w, seed) {
  const d = mergedPath(genHero, [genHero.line(4, 6, w - 4, 6, { seed })]);
  return { d, tplW: w, tplH: 10 };
}

const UL_W = 140;
const underUnit = underline(UL_W, 12);
const underAnalyse = { ...underUnit, seed: 12 };
const underBuild = { ...underUnit, d: mergedPath(genHero, [genHero.line(4, 6, UL_W - 4, 6, { seed: 13 })]) };
const underLive = { ...underUnit, d: mergedPath(genHero, [genHero.line(4, 6, UL_W - 4, 6, { seed: 14 })]) };

const vLine = mergedPath(genHero, [genHero.line(50, 4, 50, 96, { seed: 17 })]);
const hLine = mergedPath(genHero, [genHero.line(4, 6, 96, 6, { seed: 18 })]);
const doorTick = mergedPath(genHero, [genHero.line(4, 6, 26, 6, { seed: 19 })]);

function arrowTpl(endX, seed) {
  const H = 132;
  const W = 100;
  const d = mergedPath(genHero, [
    genHero.linearPath(
      [
        [W / 2, 6],
        [W / 2, 62],
        [endX, H - 8],
      ],
      { seed },
    ),
  ]);
  return { d, tplW: W, tplH: H };
}

const arrowHire = arrowTpl(18, 15);
const arrowBiz = arrowTpl(82, 16);

const heroStrokes = timed([
  { id: "circle-problem", d: circleD, tplW: CIRCLE_W, tplH: CIRCLE_H, anchor: "circle" },
  { id: "ul-analyse", d: underAnalyse.d, tplW: underAnalyse.tplW, tplH: underAnalyse.tplH, anchor: "ul-analyse" },
  { id: "ul-build", d: underBuild.d, tplW: underBuild.tplW, tplH: underBuild.tplH, anchor: "ul-build" },
  { id: "ul-live", d: underLive.d, tplW: underLive.tplW, tplH: underLive.tplH, anchor: "ul-live" },
  { id: "arrow-hire", d: arrowHire.d, tplW: arrowHire.tplW, tplH: arrowHire.tplH, anchor: "arrow-hire" },
  { id: "arrow-biz", d: arrowBiz.d, tplW: arrowBiz.tplW, tplH: arrowBiz.tplH, anchor: "arrow-biz" },
  { id: "door-tick", d: doorTick, tplW: 30, tplH: 10, anchor: "door-tick" },
]);

const genMig = rough.generator();
genMig.defaultOptions = { ...genMig.defaultOptions, ...PEN, seed: 21 };

const LEG_W = 156;
const LEG_H = 64;
const NEW_W = 200;

const box = (x, y, w, h, seed) => genMig.rectangle(x, y, w, h, { seed, roughness: 0.85 });

function hatchLines(x, y, w, h, gap = 14) {
  const lines = [];
  for (let i = 0; i < w + h; i += gap) {
    lines.push(mergedPath(genMig, [genMig.line(x + 2 + i, y + 2, x + 2 + i - h, y + h - 2, { seed: 200 + i, roughness: 0.55 })]));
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
    w: LEG_W,
    h: LEG_H,
    outline: mergedPath(genMig, [box(16, y, LEG_W, LEG_H, 30 + i)]),
    hatch: hatchLines(16, y, LEG_W, LEG_H),
  };
});

const nodes = [
  { id: "new-requirements", label: "Requirements", x: 248 },
  { id: "new-design", label: "Design", x: 248 },
  { id: "new-build", label: "Build", x: 248 },
  { id: "new-delivery", label: "Delivery", x: 248 },
  { id: "new-maintenance", label: "Maintenance", x: 248 },
].map((n, i) => ({
  ...n,
  y: 24 + i * 96,
  w: NEW_W,
  h: LEG_H,
  outline: mergedPath(genMig, [box(248, 24 + i * 96, NEW_W, LEG_H, 50 + i)]),
}));

const arrows = [];
for (let i = 0; i < 5; i++) {
  const y = 56 + i * 96;
  let d = mergedPath(genMig, [genMig.line(172, y, 248, y, { seed: 60 + i })]);
  if (i === 4) {
    const cx = 248 + NEW_W / 2;
    d +=
      " " +
      mergedPath(genMig, [genMig.linearPath(ellipsePoints(cx, y, 72, 34, 28).slice(0, 24), { seed: 81 })]);
  }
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
    strokes: heroStrokes,
    elbowV: { d: vLine, tplW: 100, tplH: 100 },
    elbowH: { d: hLine, tplW: 100, tplH: 12 },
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