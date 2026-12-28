import { useRef, useState } from "react";
import { at } from "@/components/story-bits";
import { still, useFrame } from "./use-frame";

/*
 * the finished fair, filmed once round the tower and cut into 48 pictures on
 * one sheet. it turns slowly by itself until you take hold of it.
 */

const SHOTS = 48;
const ACROSS = 6;
const DOWN = SHOTS / ACROSS;
const wrap = (n: number) => ((n % SHOTS) + SHOTS) % SHOTS;

export function Spin() {
  const ref = useRef<HTMLDivElement>(null);
  const turn = useRef(0);
  const held = useRef<number | null>(null);
  const yours = useRef(false);
  const [shot, setShot] = useState(0);

  const go = (to: number) => {
    turn.current = wrap(to);
    setShot(Math.floor(turn.current));
  };
  const take = () => {
    yours.current = true;
  };

  useFrame(ref, (dt) => {
    if (!yours.current && !still()) go(turn.current + dt * 4);
  });

  return (
    <div
      ref={ref}
      className="toy-grab"
      role="slider"
      tabIndex={0}
      aria-label="Walk round the Tower of Jewels"
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round((shot / SHOTS) * 360)}
      aria-valuetext={`${Math.round((shot / SHOTS) * 360)} degrees round`}
      style={{
        aspectRatio: "16 / 10",
        touchAction: "pan-y",
        backgroundColor: "#d9cdb8",
        backgroundImage: `url(${at("jewel-city-spin.webp")})`,
        backgroundSize: `${ACROSS * 100}% ${DOWN * 100}%`,
        backgroundPosition: `${((shot % ACROSS) / (ACROSS - 1)) * 100}% ${(Math.floor(shot / ACROSS) / (DOWN - 1)) * 100}%`,
      }}
      onPointerDown={(e) => {
        take();
        held.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (held.current === null) return;
        const wide = e.currentTarget.clientWidth;
        go(turn.current - ((e.clientX - held.current) / wide) * SHOTS * 0.7);
        held.current = e.clientX;
      }}
      onPointerUp={() => {
        held.current = null;
      }}
      onPointerCancel={() => {
        held.current = null;
      }}
      onKeyDown={(e) => {
        const step = {
          ArrowRight: 1,
          ArrowUp: 1,
          ArrowLeft: -1,
          ArrowDown: -1,
        }[e.key];
        if (!step) return;
        e.preventDefault();
        take();
        go(Math.floor(turn.current) + step);
      }}
    />
  );
}
