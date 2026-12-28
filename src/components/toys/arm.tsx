import { useRef, useState } from "react";
import { gen, Paths } from "@/components/sketch";
import { inSvg, useFrame } from "./use-frame";

/*
 * understudy: you're the lead. carry the block to the bowl and the gates look
 * at how you did it. if it counts, the arm does it again, exactly your way.
 * the three gates are real ones from the project, with their real limits.
 */

const TABLE = 214;
const HOME = { x: 150, y: TABLE - 11 };
const BOWL = { x: 318, w: 62 };
const SHOULDER = { x: 226, y: TABLE - 4 };
const UPPER = 98;
const FORE = 96;
const CM = 22 / 3; // the block is a 3 cm cube, 22 units across

const ink = (seed: number, weight = 1.6) => ({
  seed,
  roughness: 0.9,
  stroke: "#141414",
  strokeWidth: weight,
});
const SET = [
  gen.line(18, TABLE, 404, TABLE, ink(3, 1.8)),
  gen.rectangle(SHOULDER.x - 17, TABLE - 9, 34, 9, {
    ...ink(5),
    fill: "#fff",
    fillStyle: "solid",
  }),
];
const BOWL_BACK = [gen.ellipse(BOWL.x, TABLE - 30, BOWL.w, 10, ink(11, 1.3))];
const BOWL_FRONT = [
  gen.path(
    `M${BOWL.x - 31} ${TABLE - 30} C${BOWL.x - 27} ${TABLE + 2} ${BOWL.x + 27} ${TABLE + 2} ${BOWL.x + 31} ${TABLE - 30} C${BOWL.x + 20} ${TABLE - 23} ${BOWL.x - 20} ${TABLE - 23} ${BOWL.x - 31} ${TABLE - 30} Z`,
    { ...ink(13), fill: "#fff", fillStyle: "solid" },
  ),
];
const BLOCK = [
  gen.rectangle(-11, -11, 22, 22, {
    ...ink(17, 1.5),
    fill: "#d6402b",
    fillStyle: "hachure",
    hachureGap: 2.6,
    fillWeight: 1.5,
  }),
];

type Point = { x: number; y: number };
const REST: Point = { x: 226, y: 62 };

/** where the elbow goes for the hand to be here; it bends up and away */
const elbow = (hand: Point): Point => {
  const dx = hand.x - SHOULDER.x;
  const dy = hand.y - SHOULDER.y;
  const d = Math.min(UPPER + FORE - 1, Math.hypot(dx, dy) || 1);
  const cos = (UPPER ** 2 + d ** 2 - FORE ** 2) / (2 * UPPER * d);
  const bend = Math.acos(Math.max(-1, Math.min(1, cos)));
  const a = Math.atan2(dy, dx) + (dx < 0 ? bend : -bend);
  return {
    x: SHOULDER.x + Math.cos(a) * UPPER,
    y: SHOULDER.y + Math.sin(a) * UPPER,
  };
};

/** a tidy demonstration, for when nobody's there to give one */
const EXAMPLE: Point[] = Array.from({ length: 50 }, (_, i) => {
  const t = i / 49;
  return {
    x: HOME.x + (BOWL.x - HOME.x) * (t * t * (3 - 2 * t)),
    y: HOME.y - Math.sin(Math.PI * Math.min(1, t * 1.02)) * 92 - t * 6,
  };
});

type Say = { ok?: boolean; text: string };
const ASK: Say = { text: "carry the red block to the bowl" };

const judge = (path: Point[]): Say => {
  const end = path[path.length - 1];
  const lift = (HOME.y - Math.min(...path.map((p) => p.y))) / CM;
  const carry = Math.abs(end.x - HOME.x) / CM;
  if (lift < 3)
    return {
      ok: false,
      text: `thrown out: lifted ${Math.max(0, lift).toFixed(1)} cm, it takes 3`,
    };
  if (carry < 5)
    return {
      ok: false,
      text: `thrown out: carried ${carry.toFixed(1)} cm, it takes 5`,
    };
  if (Math.abs(end.x - BOWL.x) > 24 || end.y > TABLE - 6)
    return { ok: false, text: "thrown out: it didn't end up in the bowl" };
  return {
    ok: true,
    text: `it counts: up ${lift.toFixed(1)} cm, across ${carry.toFixed(1)}. now the robot`,
  };
};

export function Arm({ mini }: { mini?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const blockRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGPathElement>(null);
  const handRef = useRef<SVGPathElement>(null);
  const jointRef = useRef<SVGCircleElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const [say, setSay] = useState<Say>(ASK);
  const s = useRef({
    mode: "wait" as "wait" | "lead" | "drop" | "robot" | "done",
    block: { ...HOME },
    hand: { ...REST },
    path: [] as Point[],
    clock: 0,
    fall: 0,
    ok: false,
  });

  useFrame(
    svgRef,
    (dt) => {
      const now = s.current;
      if (mini && now.mode === "wait") {
        now.path = EXAMPLE;
        now.mode = "robot";
        now.clock = -0.6;
      }
      now.clock += dt;
      let want = REST;
      if (now.mode === "drop") {
        const inBowl = Math.abs(now.block.x - BOWL.x) < 24;
        const floor = inBowl ? TABLE - 18 : HOME.y;
        now.fall += dt * 1400;
        now.block.y = Math.min(floor, now.block.y + now.fall * dt);
        if (now.block.y >= floor && now.clock > 1.1) {
          now.block = { ...HOME };
          now.mode = now.ok ? "robot" : "wait";
          now.clock = -0.7;
        }
      } else if (now.mode === "robot") {
        // reach over, wait a beat, then follow the path it was shown
        const lasts = Math.max(1, Math.min(2.6, now.path.length / 40));
        const part = now.clock / lasts;
        const i = Math.max(0, Math.min(1, part)) * (now.path.length - 1);
        const from = now.path[Math.floor(i)];
        const to = now.path[Math.ceil(i)];
        const along = i % 1;
        const p = {
          x: from.x + (to.x - from.x) * along,
          y: from.y + (to.y - from.y) * along,
        };
        want = { x: p.x, y: p.y - 10 };
        if (part > 0) now.block = p;
        if (part >= 1) {
          now.block = { x: p.x, y: TABLE - 18 };
          now.mode = "done";
          now.clock = 0;
          if (!mini) setSay({ ok: true, text: "learnt. show it another way" });
        }
      } else if (now.mode === "done" && now.clock > (mini ? 1.2 : 2.2)) {
        now.block = { ...HOME };
        now.mode = "wait";
        now.path = [];
      }
      const quick = now.mode === "robot" && now.clock > 0;
      const k = dt ? 1 - Math.exp(-dt * (quick ? 40 : 7)) : 1;
      now.hand.x += (want.x - now.hand.x) * k;
      now.hand.y += (want.y - now.hand.y) * k;

      const e = elbow(now.hand);
      const h = now.hand;
      const open = now.mode === "robot" && now.clock > 0 ? 11 : 15;
      blockRef.current?.setAttribute(
        "transform",
        `translate(${now.block.x.toFixed(1)} ${now.block.y.toFixed(1)})`,
      );
      armRef.current?.setAttribute(
        "d",
        `M${SHOULDER.x} ${SHOULDER.y}L${e.x.toFixed(1)} ${e.y.toFixed(1)}L${h.x.toFixed(1)} ${(h.y - 12).toFixed(1)}`,
      );
      handRef.current?.setAttribute(
        "d",
        `M${(h.x - open).toFixed(1)} ${(h.y + 10).toFixed(1)}V${(h.y - 10).toFixed(1)}H${(h.x + open).toFixed(1)}V${(h.y + 10).toFixed(1)}`,
      );
      jointRef.current?.setAttribute("cx", e.x.toFixed(1));
      jointRef.current?.setAttribute("cy", e.y.toFixed(1));
      trailRef.current?.setAttribute(
        "d",
        now.path
          .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(""),
      );
    },
    !mini,
  );

  const showIt = () => {
    const now = s.current;
    if (now.mode === "lead" || now.mode === "drop") return;
    now.path = EXAMPLE;
    now.block = { ...HOME };
    now.mode = "robot";
    now.clock = -0.7;
    setSay(judge(EXAMPLE));
  };

  const drawing = (
    <svg
      ref={svgRef}
      className="toy-svg"
      viewBox="14 12 394 214"
      aria-hidden="true"
      onPointerMove={(e) => {
        const now = s.current;
        if (now.mode !== "lead" || !svgRef.current) return;
        const p = inSvg(svgRef.current, e);
        now.block = {
          x: Math.max(28, Math.min(394, p.x)),
          y: Math.max(26, Math.min(HOME.y, p.y)),
        };
        now.path.push(now.block);
      }}
      onPointerUp={() => {
        const now = s.current;
        if (now.mode !== "lead") return;
        const verdict = judge(now.path);
        now.ok = verdict.ok === true;
        now.mode = "drop";
        now.fall = 0;
        now.clock = 0;
        setSay(verdict);
      }}
    >
      <path
        ref={trailRef}
        fill="none"
        stroke="#1f4fff"
        strokeWidth="1.4"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />
      <Paths shapes={BOWL_BACK} />
      <path
        ref={armRef}
        fill="none"
        stroke="#141414"
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        ref={handRef}
        fill="none"
        stroke="#141414"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        ref={jointRef}
        r="6"
        fill="#fff"
        stroke="#141414"
        strokeWidth="2"
      />
      <Paths shapes={SET} />
      <g
        ref={blockRef}
        transform={`translate(${HOME.x} ${HOME.y})`}
        className={mini ? undefined : "toy-grab"}
        onPointerDown={
          mini
            ? undefined
            : (e) => {
                const now = s.current;
                if (now.mode === "drop" || now.mode === "robot") return;
                svgRef.current?.setPointerCapture(e.pointerId);
                now.mode = "lead";
                now.block = { ...HOME };
                now.path = [{ ...HOME }];
                setSay({ text: "watching" });
              }
        }
      >
        <rect x="-11" y="-11" width="22" height="22" fill="#fff" />
        <Paths shapes={BLOCK} />
        <circle r="26" fill="transparent" />
      </g>
      <Paths shapes={BOWL_FRONT} />
    </svg>
  );
  if (mini) return drawing;
  return (
    <div className="toy-arm">
      {drawing}
      <div className="toy-row">
        <output data-ok={say.ok}>{say.text}</output>
        <button type="button" className="toy-do" onClick={showIt}>
          do it for me
        </button>
      </div>
    </div>
  );
}
