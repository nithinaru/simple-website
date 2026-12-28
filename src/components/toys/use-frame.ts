import { type RefObject, useEffect, useEffectEvent } from "react";

/** someone who has asked their computer for less movement */
export const still = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * run something every frame while `ref` is on screen. dt is in seconds, and
 * capped, so coming back to the tab doesn't make anything leap. with reduced
 * motion it runs once, with a dt of 0, and that's the picture.
 */
export function useFrame(
  ref: RefObject<Element | null>,
  tick: (dt: number, t: number) => void,
  /** it only moves when you move it, so it can run for everyone */
  yours = false,
) {
  const run = useEffectEvent(tick);
  // biome-ignore lint/correctness/useExhaustiveDependencies: run is an effect event
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (still() && !yours) {
      run(0, 0);
      return;
    }
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      run(last ? Math.min(0.05, (now - last) / 1000) : 0, now / 1000);
      last = now;
      raf = requestAnimationFrame(frame);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, yours]);
}

/**
 * dragging a drawing shouldn't drag the page. a mouse would start selecting
 * the text underneath, and a finger would scroll, since touch-action does
 * nothing on a shape inside an svg.
 */
export function useGrip(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mouse = (e: MouseEvent) => {
      const on = e.target as Element;
      if (e.button || on.closest("a, button, label, input")) return;
      if (!on.closest("svg, canvas, .toy-grab")) return;
      e.preventDefault();
    };
    const touch = (e: TouchEvent) => {
      const grab = (e.target as Element).closest(".toy-grab, .tape-strip");
      if (grab && getComputedStyle(grab).touchAction === "none")
        e.preventDefault();
    };
    el.addEventListener("mousedown", mouse);
    el.addEventListener("touchstart", touch, { passive: false });
    return () => {
      el.removeEventListener("mousedown", mouse);
      el.removeEventListener("touchstart", touch);
    };
  }, [ref]);
}

/** where a pointer is, in the units of the svg's own viewBox */
export const inSvg = (svg: SVGSVGElement, e: React.PointerEvent) => {
  const m = svg.getScreenCTM();
  if (!m) return { x: 0, y: 0 };
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
};

/** size a canvas for the screen it's on, and hand back its pen in css px */
export const sized = (canvas: HTMLCanvasElement) => {
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const fresh =
    canvas.width !== Math.round(w * ratio) ||
    canvas.height !== Math.round(h * ratio);
  if (fresh) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, w, h, fresh };
};
