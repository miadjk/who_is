"use client";

import { useEffect, useRef, useState } from "react";
import { Butterfly } from "./Butterfly";

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], input, textarea, select, summary, label';
const MAX_SPARKLES = 8;
const SPARKLE_SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"/></svg>';

/**
 * Butterfly cursor with a light sparkle trail.
 * - Only for devices with a precise hovering pointer (mouse/trackpad).
 * - Disabled entirely when the visitor prefers reduced motion.
 * - Never captures clicks (pointer-events: none); a precise dot marks the real hotspot.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const sparkLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    const root = rootRef.current!;
    const dot = dotRef.current!;
    const fly = flyRef.current!;
    const tilt = tiltRef.current!;
    const layer = sparkLayerRef.current!;

    // fixed pool of sparkle nodes, reused round-robin
    const pool = Array.from({ length: MAX_SPARKLES }, () => {
      const s = document.createElement("span");
      s.className = "absolute left-0 top-0 h-2.5 w-2.5 text-pinkpurple opacity-0";
      s.innerHTML = SPARKLE_SVG;
      layer.appendChild(s);
      return s;
    });
    let poolIdx = 0;

    let mx = -100, my = -100, bx = -100, by = -100;
    let visible = false;
    let raf = 0;
    let lastSpark = 0, sx = 0, sy = 0;

    const setVisible = (v: boolean) => {
      visible = v;
      root.style.opacity = v ? "1" : "0";
    };

    const spark = (x: number, y: number) => {
      const el = pool[poolIdx];
      poolIdx = (poolIdx + 1) % MAX_SPARKLES;
      const dx = (Math.random() - 0.5) * 18;
      const size = 0.6 + Math.random() * 0.7;
      el.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(0) rotate(0deg)`, opacity: 0 },
          { transform: `translate(${x + dx * 0.4}px, ${y + 4}px) scale(${size}) rotate(45deg)`, opacity: 0.9, offset: 0.3 },
          { transform: `translate(${x + dx}px, ${y + 18}px) scale(0) rotate(120deg)`, opacity: 0 },
        ],
        { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        // touch or pen on a hybrid device: hand back the native cursor
        html.classList.remove("has-custom-cursor");
        setVisible(false);
        return;
      }
      html.classList.add("has-custom-cursor");
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        bx = mx;
        by = my;
        setVisible(true);
      }

      const target = e.target as Element | null;
      const interactive = target?.closest?.(INTERACTIVE);
      const card = !interactive && target?.closest?.("[data-cursor]");
      root.dataset.state = interactive ? "hover" : card ? "card" : "idle";

      const now = performance.now();
      if (now - lastSpark > 70 && Math.hypot(mx - sx, my - sy) > 42) {
        spark(mx, my);
        lastSpark = now;
        sx = mx;
        sy = my;
      }
    };

    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false); // left the window (or entered an iframe)
    };
    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");

    const loop = () => {
      bx += (mx - bx) * 0.16;
      by += (my - by) * 0.16;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      fly.style.transform = `translate3d(${bx + 12}px, ${by + 10}px, 0)`;
      const lean = Math.max(-28, Math.min(28, (mx - bx) * 0.9));
      tilt.style.transform = `rotate(${lean}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.classList.remove("has-custom-cursor");
      pool.forEach((s) => s.remove());
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden
      data-state="idle"
      data-pressed="false"
      className="group pointer-events-none fixed inset-0 z-[9999] opacity-0 transition-opacity duration-300"
    >
      <div ref={sparkLayerRef} className="absolute inset-0" />

      <div ref={flyRef} className="absolute left-0 top-0 will-change-transform">
        <div ref={tiltRef} className="transition-transform duration-200 ease-out">
          <div className="transition-transform duration-300 ease-out group-data-[state=card]:scale-125 group-data-[state=hover]:-translate-y-1 group-data-[state=hover]:scale-[1.35]">
            <Butterfly flap className="h-6 w-6 drop-shadow-[0_2px_3px_rgba(136,102,222,0.35)]" />
          </div>
        </div>
      </div>

      <div ref={dotRef} className="absolute left-0 top-0 will-change-transform">
        <div className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-transparent bg-deeppurple transition-all duration-300 ease-out group-data-[pressed=true]:scale-75 group-data-[state=card]:h-12 group-data-[state=card]:w-12 group-data-[state=card]:border-pinkpurple/40 group-data-[state=card]:bg-pinkpurple/5 group-data-[state=hover]:h-8 group-data-[state=hover]:w-8 group-data-[state=hover]:border-deeppurple/60 group-data-[state=hover]:bg-lavender/25 dark:bg-lavender" />
      </div>
    </div>
  );
}
