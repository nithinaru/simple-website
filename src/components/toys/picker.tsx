import { useRef, useState } from "react";
import { sized, still, useFrame } from "./use-frame";

/*
 * model picker: models down the side, effort across the top, one dot. the
 * sums are the ones in the mod's own hooks/grid.tsx, so the ember here burns
 * and streams the way the real one does. `look` swaps in the older embers.
 */

export type Look = "glow" | "swell" | "stretch" | "tail" | "stream";
type Point = { x: number; y: number };
type Cell = { row: number; col: number };
type Rgb = [number, number, number];
type Slot = { x: number; col: number; line: number; label: string };

const EFFORTS = [
  ["Default", "Def", ""],
  ["Low", "Low", "low"],
  ["Medium", "Med", "medium"],
  ["High", "High", "high"],
  ["Extra high", "Extra", "xhigh"],
  ["Max", "Max", "max"],
  ["Ultracode", "Ultra", "max"],
] as const;
const COLS = EFFORTS.length;

// [name, id, last effort column it has]
const PAGES = [
  [
    ["Fable 5.2", "claude-fable-5-2", 6],
    ["Opus 5.5", "claude-opus-5-5", 6],
    ["Sonnet 5.5", "claude-sonnet-5-5", 3],
    ["Haiku 5.5", "claude-haiku-5-5", 0],
  ],
  [
    ["Sonnet 5", "claude-sonnet-5", 3],
    ["Opus 5", "claude-opus-5", 4],
    ["Fable 5", "claude-fable-5", 4],
    ["Opus 4.8", "claude-opus-4-8", 4],
  ],
  [
    ["Opus 4.7", "claude-opus-4-7", 4],
    ["Opus 4.6", "claude-opus-4-6", 3],
    ["Sonnet 4.6", "claude-sonnet-4-6", 3],
  ],
] as const;
const ALL = PAGES.flat();
type Pick = { id: string; col: number };
const START: Pick = { id: "claude-sonnet-5-5", col: 2 };

const rgb = (hex: string): Rgb => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];
// the first ember went cool to hot. then grey, yellow, orange, and purple at the end
const COOL = {
  edge: "#B0AEA5 #8FB8EE #7FA6EC #9A93E8 #C07FD0 #D8688F #E0705A",
  core: "#8C8A82 #4F8FDB #6E7FE6 #A46CCB #D05E8E #D97757 #8E82E6",
};
const WARM = {
  edge: "#8FB8EE #B0AEA5 #C9C08A #E6CC6A #EDB45A #F0A06A #B3AAF0",
  core: "#4F8FDB #8C8A82 #B7A648 #E0B93A #E8962A #E2701F #8E82E6",
};
const inks = (c: typeof COOL) => ({
  edge: c.edge.split(" ").map(rgb),
  core: c.core.split(" ").map(rgb),
});
const RAMPS = { cool: inks(COOL), warm: inks(WARM) };
const PALE: Rgb = [255, 240, 179];

const PAGE = "#262624";
const TEXT = "#FAF9F5";
const QUIET = "#9C9A92";
const OFF = "#5C5B57";
const FACE = '-apple-system, "Helvetica Neue", Arial, sans-serif';

const NAMES = 9; // characters kept for the model names
const PITCH = 2;
const ASPECT = 2.4; // a line is about this many characters tall
const LEVELS = 10;
const TAIL = 2.2;
const SETTLE = 0.35;
const CATCH = 0.075;

const clamp = (n: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, n));
const apart = (a: Point, b: Point) =>
  Math.hypot(a.x - b.x, (a.y - b.y) * ASPECT);
const toward = (a: Point, b: Point, s: number): Point => ({
  x: a.x + (b.x - a.x) * s,
  y: a.y + (b.y - a.y) * s,
});
const blend = (a: Rgb, b: Rgb, s: number): Rgb => [
  a[0] + (b[0] - a[0]) * s,
  a[1] + (b[1] - a[1]) * s,
  a[2] + (b[2] - a[2]) * s,
];
const css = (c: Rgb) => `rgb(${c.map(Math.round).join(" ")})`;
const hash = (x: number, y: number, t: number) => {
  let n =
    (Math.imul(x + 11, 374761393) +
      Math.imul(y + 7, 668265263) +
      Math.imul(t + 3, 1274126177)) |
    0;
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};

/** denser towards the dot, with rays on the way out */
const glyphFor = (level: number, dx: number, dy: number) => {
  if (level <= 0) return ".";
  if (level === 1) return ":";
  if (level >= 8) return "#";
  if (level === 7) return "*";
  if (level === 6) return "+";
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ay < ax * 0.45) return level >= 4 ? "=" : "-";
  if (ax < ay * 0.45) return level >= 3 ? "|" : "'";
  if (level === 2) return "~";
  if (level === 5) return "x";
  return dx > 0 === dy < 0 ? "/" : "\\";
};

/** the mod fits itself to the pane it's in, so this fits itself to the page */
const layoutFor = (w: number, h: number) => {
  const pad = w < 460 ? 12 : 24;
  const inner = Math.floor((w - pad * 2) / (w < 460 ? 7.6 : 8.4));
  const cell = clamp(Math.floor((inner - NAMES - 3) / COLS), 3, 9);
  const box = (name: string) => name.length + ((name.length - cell) % 2 && 1);
  const gutter = Math.max(
    Math.ceil((box("Ultracode") - cell) / 2),
    Math.min(6 - Math.floor(cell / 2), inner - NAMES - cell * COLS),
  );
  const field = NAMES + cell * COLS + gutter;
  // one line of names if they clear each other, or they step down over more
  const lay = (which: 0 | 1, lines: number) => {
    const slots: Slot[] = [];
    const ends = Array(lines).fill(0);
    for (let col = 0; col < COLS; col++) {
      const label = EFFORTS[col][which];
      const x = NAMES + cell * col + cell / 2;
      const line = col % lines;
      if (x - box(label) / 2 < ends[line]) return null;
      ends[line] = x + box(label) / 2;
      if (ends[line] > field) return null;
      slots.push({ x, col, line, label });
    }
    return { slots, lines };
  };
  const head = lay(0, 1) ??
    lay(0, 2) ??
    lay(0, 3) ??
    lay(1, 2) ??
    lay(1, 3) ?? { slots: [], lines: 1 };
  const cw = (w - pad * 2) / field;
  const top = head.lines + 1;
  const lines = top + 3 * PITCH + 1;
  const rh = Math.min(cw * 2.7, (h - pad * 2) / (lines + 0.6));
  return {
    cell,
    field,
    gutter,
    head,
    cw,
    rh,
    top,
    pad,
    oy: (h - rh * lines) / 2,
  };
};
type Layout = ReturnType<typeof layoutFor>;
const centre = (l: Layout, col: number) =>
  col * l.cell + Math.floor(l.cell / 2);

// what it plays until you touch it. the third one lets go past sonnet's last
// level, and gets pulled back
const TOUR = [
  { to: [1, 5], sec: 0.9 },
  { to: [0, 6], sec: 0.7 },
  { to: [2, 5], sec: 0.9 },
  { to: [1, 0], sec: 1 },
  { to: [2, 2], sec: 0.7 },
] as const;
const REST = 1.1;

const fresh = () => ({
  pick: START,
  page: 0,
  held: false,
  over: null as Cell | null,
  hover: null as Cell | null,
  target: null as Point | null,
  head: null as Point | null,
  tail: null as Point | null,
  last: null as Point | null,
  heading: null as Point | null,
  trail: [] as (Point & { a: number })[],
  energy: 0,
  beat: 0,
  owed: 0,
  layout: null as Layout | null,
  scale: 1,
  auto: true,
  leg: 0,
  clock: 0,
  from: null as Point | null,
});
type Sim = ReturnType<typeof fresh>;

/** one tick of the mod's clock: every 16 ms now, every 70 before */
const step = (s: Sim, look: Look, calm: boolean) => {
  s.beat += 1;
  if (!s.target) {
    s.head = s.tail = s.last = s.heading = null;
    s.trail = [];
    return;
  }
  if (look === "stream") {
    s.head =
      s.held || !s.head || apart(s.head, s.target) < 0.1
        ? s.target
        : toward(s.head, s.target, SETTLE);
    if (calm || !s.tail || apart(s.tail, s.head) < 0.1) s.tail = s.head;
    else {
      s.tail = toward(s.tail, s.head, CATCH);
      const long = apart(s.tail, s.head);
      if (long > 5.4 * TAIL)
        s.tail = toward(s.head, s.tail, (5.4 * TAIL) / long);
    }
    return;
  }
  // the older ones only knew whole characters
  const to = { x: Math.round(s.target.x), y: Math.round(s.target.y) };
  s.head =
    s.held || !s.head || apart(s.head, to) < 0.4 ? to : toward(s.head, to, 0.5);
  const moved = s.last ? apart(s.head, s.last) : 0;
  if (moved > 0.4 && s.last) {
    s.heading = {
      x: (s.head.x - s.last.x) / moved,
      y: ((s.head.y - s.last.y) * ASPECT) / moved,
    };
    if (!calm) s.trail = [{ ...s.last, a: 0.8 }, ...s.trail].slice(0, 10);
    if (!calm) s.energy = Math.min(1, s.energy + moved * 0.09);
  } else s.energy = s.energy < 0.02 ? 0 : s.energy * 0.88;
  s.trail = s.trail
    .map((p) => ({ ...p, a: p.a * 0.72 }))
    .filter((p) => p.a > 0.12);
  s.last = s.head;
};

/** how hot one character is, 0 to 1. this is the bit that kept changing */
const heatOf = (s: Sim, look: Look, x: number, y: number) => {
  if (!s.head) return 0;
  const { head } = s;
  if (look === "stream") {
    const end = s.tail ?? head;
    const ax = head.x - end.x;
    const ay = (head.y - end.y) * ASPECT;
    const px = x - end.x;
    const py = (y - end.y) * ASPECT;
    const long = ax * ax + ay * ay;
    const along = long < 0.01 ? 1 : clamp((px * ax + py * ay) / long, 0, 1);
    const off = Math.hypot(px - ax * along, py - ay * along);
    const streak =
      (0.45 + 0.55 * along) *
      Math.max(0, 1 - off / (5.4 * (0.5 + 0.5 * along)));
    return Math.max(0, 1 - apart(head, { x, y }) / 5.4, streak);
  }
  const { energy, heading } = s;
  const round = (p: Point, r: number) =>
    Math.max(0, 1 - apart(p, { x, y }) / r);
  const shape = (p: Point, at: number) => {
    if (look === "glow") return round(p, 6.2 * at);
    if (look === "swell") return round(p, 6.2 * (1 + 0.7 * energy) * at);
    if (!heading || !energy) return round(p, 5.4 * at);
    const dx = x - p.x;
    const dy = (y - p.y) * ASPECT;
    const along = dx * heading.x + dy * heading.y;
    const across = dy * heading.x - dx * heading.y;
    if (look === "stretch") {
      const d = Math.hypot(along / (1 + 0.55 * energy), across);
      return Math.max(0, 1 - d / (5.4 * (1 + 0.8 * energy) * at));
    }
    const slim = 5.4 * (1 - 0.12 * energy);
    const length = along < 0 ? 5.4 * (1 + 1.3 * energy) : slim;
    return Math.max(0, 1 - Math.hypot(along / length, across / slim) / at);
  };
  const less = look === "tail" ? 0.7 : 0.8;
  return s.trail.reduce(
    (most, p) => Math.max(most, p.a * shape(p, less)),
    shape(head, 1),
  );
};

/** the colour of one character, and what character it is */
const emberAt = (
  s: Sim,
  look: Look,
  x: number,
  y: number,
  edge: Rgb,
  core: Rgb,
) => {
  const hot = heatOf(s, look, x, y);
  if (!s.head || hot <= 0.07) return null;
  const dx = x - s.head.x;
  const dy = (y - s.head.y) * ASPECT;
  const far = Math.hypot(dx, dy) * 1.15;
  const level = Math.min(LEVELS - 1, Math.floor(hot * LEVELS));
  if (look !== "stream") {
    const ripple =
      level >= LEVELS - 2 ? 0 : Math.round(1.3 * Math.sin(far - s.beat * 0.9));
    const spark = level < LEVELS - 3 && hash(x, y, s.beat) < 0.04;
    const warm =
      look !== "glow" && level < LEVELS - 3 ? Math.round(s.energy * 3) : 0;
    const l = spark ? LEVELS - 1 : clamp(level + ripple + warm, 0, LEVELS - 1);
    return {
      mark: glyphFor(level, dx, dy),
      ink: blend(edge, core, l / (LEVELS - 1)),
      dim: l < 3,
      bold: l === LEVELS - 1,
    };
  }
  const time = s.beat * 0.016;
  const born = time / 0.5;
  const spark =
    hash(x, y, Math.floor(born)) < 0.05
      ? Math.sin(Math.PI * (born - Math.floor(born)))
      : 0;
  const warm = clamp(
    hot + (1 - hot) * (0.16 * Math.sin(far - time * 5.2) + 0.45 * spark),
    0,
    1,
  );
  // at rest, one or two marks step to their neighbour for a moment
  const rests = !s.tail || apart(s.tail, s.head) < 0.3;
  const turn =
    rests && level < LEVELS - 2
      ? hash(x * 3 + 1, y * 5 + 2, Math.floor(time / 0.9))
      : 1;
  const nudge = turn < 0.015 ? 1 : turn < 0.03 ? -1 : 0;
  return {
    mark: glyphFor(clamp(level + nudge, 0, LEVELS - 1), dx, dy),
    ink: blend(blend(edge, PALE, 0.5 * (1 - warm)), core, warm),
    dim: false,
    bold: warm >= 0.92,
  };
};

const rowOf = (s: Sim) => PAGES[s.page].findIndex((m) => m[1] === s.pick.id);
/** a level a model doesn't have is pulled back to the last one it does */
const snapTo = (s: Sim, row: number, col: number): Cell => {
  const r = clamp(row, 0, PAGES[s.page].length - 1);
  return { row: r, col: clamp(col, 0, PAGES[s.page][r][2]) };
};
/** the dot goes where the pointer is, and the nearest cell lights up */
const hold = (s: Sim, l: Layout, p: Point) => {
  s.target = {
    x: clamp(p.x, 1, l.cell * COLS - 2),
    y: clamp(p.y, 0, (PAGES[s.page].length - 1) * PITCH),
  };
  s.over = snapTo(
    s,
    Math.round(s.target.y / PITCH),
    Math.floor((s.target.x + 0.5) / l.cell),
  );
};

const paint = (
  ctx: CanvasRenderingContext2D,
  s: Sim,
  l: Layout,
  look: Look,
  w: number,
  h: number,
) => {
  const models = PAGES[s.page];
  const at = s.over ?? { row: rowOf(s), col: s.pick.col };
  const size = Math.min(14, l.cw * 1.58);
  const px = (x: number) => l.pad + x * l.cw;
  const py = (line: number) => l.oy + (line + 0.5) * l.rh;
  const write = (
    text: string,
    x: number,
    y: number,
    ink: string,
    bold = false,
  ) => {
    ctx.font = `${bold ? 600 : 400} ${size}px ${FACE}`;
    ctx.fillStyle = ink;
    ctx.fillText(text, x, y);
  };
  ctx.fillStyle = PAGE;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  for (const slot of l.head.slots) {
    const on = at.row >= 0 && slot.col === at.col;
    const lit = on || s.hover?.col === slot.col;
    write(slot.label, px(slot.x), py(slot.line), lit ? TEXT : QUIET, on);
  }
  ctx.textAlign = "left";
  models.forEach(([name], row) => {
    const on = row === at.row;
    const lit = on || s.hover?.row === row;
    write(name, px(0), py(l.top + row * PITCH), lit ? TEXT : QUIET, on);
  });

  ctx.textAlign = "center";
  const ramp = look === "glow" || look === "swell" ? RAMPS.cool : RAMPS.warm;
  const over = s.head
    ? clamp((s.head.x - Math.floor(l.cell / 2)) / l.cell, 0, COLS - 1)
    : 0;
  const low = Math.floor(over);
  const high = Math.min(COLS - 1, low + 1);
  const edge = blend(ramp.edge[low], ramp.edge[high], over - low);
  const core = blend(ramp.core[low], ramp.core[high], over - low);
  const dot = s.held ? s.target : s.head;
  for (let y = -1; y <= (models.length - 1) * PITCH + 1; y++) {
    const model = y >= 0 && y % PITCH === 0 ? models[y / PITCH] : undefined;
    for (let x = 0; x < l.cell * COLS + l.gutter; x++) {
      // the dot is big, so nothing else goes there
      if (dot && Math.abs(y - dot.y) < 0.6 && Math.abs(x - dot.x) < 1.4)
        continue;
      const glow = emberAt(s, look, x, y, edge, core);
      const col = Math.floor(x / l.cell);
      const cx = px(NAMES + x + 0.5);
      const cy = py(l.top + y);
      if (model && col < COLS && x === centre(l, col)) {
        const lit = s.hover?.row === y / PITCH && s.hover.col === col;
        ctx.fillStyle =
          col > model[2] ? OFF : lit ? TEXT : glow ? css(glow.ink) : QUIET;
        ctx.beginPath();
        ctx.arc(cx, cy, 2, 0, 7);
        ctx.fill();
      } else if (glow) {
        ctx.globalAlpha = glow.dim ? 0.5 : 1;
        write(glow.mark, cx, cy, css(glow.ink), glow.bold);
        ctx.globalAlpha = 1;
      }
    }
  }
  if (!dot) return;
  const x = px(NAMES + dot.x + 0.5);
  const y = py(l.top + dot.y);
  ctx.fillStyle = css(core);
  ctx.beginPath();
  ctx.arc(x, y, Math.min(7.5, l.cw * 0.86), 0, 7);
  ctx.fill();
  if (!s.auto) return;
  // the hand doing the dragging, until it's yours
  ctx.save();
  ctx.translate(x + 1, y + 1);
  ctx.beginPath();
  for (const [a, b] of [
    [0, 0],
    [0, 16.5],
    [3.8, 13],
    [6.4, 18.8],
    [9, 17.6],
    [6.4, 12],
    [11.6, 12],
  ])
    ctx.lineTo(a, b);
  ctx.closePath();
  ctx.fillStyle = "#000";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1.4;
  ctx.fill();
  ctx.stroke();
  ctx.restore();
};

/** the grid itself. it plays on its own until you take the dot */
export function Board({
  look = "stream",
  mini,
  page = 0,
  onPick,
}: {
  look?: Look;
  mini?: boolean;
  page?: number;
  onPick?: (pick: Pick) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const sim = useRef<Sim>(fresh());
  const [pick, setPick] = useState(START);

  const choose = (to: Cell) => {
    const s = sim.current;
    s.pick = { id: PAGES[s.page][to.row][1], col: to.col };
    s.over = null;
    s.held = false;
    setPick(s.pick);
    onPick?.(s.pick);
  };

  const play = (s: Sim, l: Layout, dt: number) => {
    s.clock += dt;
    if (s.clock < REST) return;
    const { to, sec } = TOUR[s.leg];
    const end = { x: centre(l, to[1]), y: to[0] * PITCH };
    s.from ??= s.head ?? end;
    s.held = true;
    const u = Math.min(1, (s.clock - REST) / sec);
    const e = u * u * u * (10 - 15 * u + 6 * u * u);
    const bend = 0.1 * Math.sin(Math.PI * e);
    hold(s, l, {
      x: s.from.x + (end.x - s.from.x) * e,
      y:
        s.from.y +
        (end.y - s.from.y) * e +
        ((end.x - s.from.x) / ASPECT) * bend,
    });
    if (u < 1) return;
    if (s.over) choose(s.over);
    s.leg = (s.leg + 1) % TOUR.length;
    s.clock = 0;
    s.from = null;
  };

  useFrame(
    ref,
    (dt) => {
      if (!ref.current) return;
      const s = sim.current;
      const { ctx, w, h } = sized(ref.current);
      if (!ctx || !w) return;
      // beside the next link it's tiny, so it's drawn bigger and shrunk
      s.scale = mini ? Math.min(1, w / 430) : 1;
      const vw = w / s.scale;
      const vh = h / s.scale;
      const l = layoutFor(vw, vh);
      s.layout = l;
      const calm = still();
      if (calm) s.auto = false;
      if (s.page !== page) {
        s.page = page;
        s.auto = s.held = false;
        s.over = s.hover = null;
      }
      if (s.auto) play(s, l, dt);
      if (!s.held) {
        const row = rowOf(s);
        s.target =
          row < 0 ? null : { x: centre(l, s.pick.col), y: row * PITCH };
      }
      const tick = look === "stream" ? 0.016 : 0.07;
      s.owed += dt;
      if (!s.head && s.target) step(s, look, calm);
      while (s.owed >= tick) {
        s.owed -= tick;
        step(s, look, calm);
      }
      if (calm) s.beat = 40;
      ctx.scale(s.scale, s.scale);
      paint(ctx, s, l, look, vw, vh);
    },
    !mini,
  );

  const where = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const l = sim.current.layout;
    if (!l) return null;
    const box = e.currentTarget.getBoundingClientRect();
    return {
      l,
      x: (e.clientX - box.x - l.pad) / l.cw - NAMES - 0.5,
      y: (e.clientY - box.y - l.oy) / l.rh - l.top - 0.5,
    };
  };
  const cellAt = (s: Sim, l: Layout, p: Point): Cell | null => {
    const row = Math.floor((p.y + 1) / PITCH);
    if (p.y < -1 || row >= PAGES[s.page].length) return null;
    if (p.x < 0) return snapTo(s, row, s.pick.col);
    if (p.x + 0.5 >= l.cell * COLS) return null;
    return snapTo(s, row, Math.floor((p.x + 0.5) / l.cell));
  };
  const letGo = () => {
    const s = sim.current;
    if (!s.auto && s.held && s.over) choose(s.over);
  };

  const label = ALL.find((m) => m[1] === pick.id)?.[0];
  return (
    <canvas
      ref={ref}
      className={mini ? undefined : "toy-grab"}
      style={{
        display: "block",
        width: "100%",
        ...(mini ? { aspectRatio: "430 / 262" } : { height: 280 }),
        borderRadius: 10,
        background: PAGE,
      }}
      {...(mini
        ? { "aria-hidden": true }
        : {
            role: "slider",
            tabIndex: 0,
            "aria-label": "Model and effort. Arrow keys move the dot",
            "aria-valuemin": 0,
            "aria-valuemax": COLS - 1,
            "aria-valuenow": pick.col,
            "aria-valuetext": `${label}, ${EFFORTS[pick.col][0]}`,
            onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => {
              const p = where(e);
              if (!p || e.button) return;
              const s = sim.current;
              s.auto = s.held = false;
              s.over = s.hover = null;
              const to = cellAt(s, p.l, p);
              if (!to) return;
              // a name is a plain pick, there's nothing to drag there
              if (p.x < -0.5) return choose(to);
              e.currentTarget.setPointerCapture(e.pointerId);
              s.held = true;
              hold(s, p.l, p);
            },
            onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => {
              const s = sim.current;
              const p = where(e);
              if (!p || s.auto) return;
              if (s.held) hold(s, p.l, p);
              else if (e.pointerType === "mouse") s.hover = cellAt(s, p.l, p);
            },
            onPointerLeave: () => {
              sim.current.hover = null;
            },
            onPointerUp: letGo,
            onPointerCancel: letGo,
            onKeyDown: (e: React.KeyboardEvent) => {
              const by = {
                ArrowLeft: [0, -1],
                ArrowRight: [0, 1],
                ArrowUp: [-1, 0],
                ArrowDown: [1, 0],
              }[e.key];
              if (!by) return;
              e.preventDefault();
              const s = sim.current;
              s.auto = false;
              s.hover = null;
              const row = rowOf(s);
              choose(
                row < 0
                  ? snapTo(s, 0, s.pick.col)
                  : snapTo(s, row + by[0], s.pick.col + by[1]),
              );
            },
          })}
    />
  );
}

export function Picker({ mini }: { mini?: boolean }) {
  const [pick, setPick] = useState(START);
  const [page, setPage] = useState(0);
  if (mini) return <Board mini />;
  const [name] = ALL.find((m) => m[1] === pick.id) ?? ALL[0];
  const effort = EFFORTS[pick.col];
  return (
    <div>
      <Board page={page} onPick={setPick} />
      <div className="toy-row" style={{ justifyContent: "space-between" }}>
        <span>
          Your next prompt goes to {name}
          {pick.col ? ` at ${effort[0]}` : ""}.
          <br />
          <output style={{ color: "#767676" }}>
            {pick.id}
            {effort[2] ? `, ${effort[2]}` : ", session's effort"}
            {pick.col === 6 ? ' + "ultracode"' : ""}
          </output>
        </span>
        <button
          type="button"
          className="toy-do"
          onClick={() => setPage((page + 1) % PAGES.length)}
        >
          {page + 1 < PAGES.length ? "More models" : "First models"}
        </button>
      </div>
    </div>
  );
}
