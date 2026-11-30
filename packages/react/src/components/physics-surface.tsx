"use client";

import * as React from "react";

export interface PhysicsSurfaceProps {
  children: React.ReactNode;
}

/**
 * Wrap any controls: every press drives a damped spring, not a fixed-duration
 * keyframe. Buttons, checkboxes, radios and sliders dip to 94% and spring back.
 * Disabled under prefers-reduced-motion.
 */
const PhysicsSurface = React.forwardRef<HTMLDivElement, PhysicsSurfaceProps>(({ children }, ref) => {
  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const node = root.current;
    if (!node) return;
    const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    const springs = new Map<HTMLElement, { x: number; v: number; target: number; raf: number; last: number }>();
    function press(event: Event) {
      if (motionQuery.matches) return;
      const raw = event.target as HTMLElement;
      const el = raw.closest<HTMLElement>("button,input[type=checkbox],input[type=radio],[role=slider]");
      if (!el || !node?.contains(el) || el.matches(":disabled")) return;
      if (event instanceof KeyboardEvent && ![" ", "Enter"].includes(event.key)) return;
      const s = springs.get(el) ?? { x: 1, v: 0, target: 1, raf: 0, last: 0 };
      s.target = 0.94;
      s.v -= 0.8;
      springs.set(el, s);
      const tick = (time: number) => {
        if (motionQuery.matches) {
          el.style.removeProperty("scale");
          s.raf = 0;
          return;
        }
        const dt = Math.min((time - s.last) / 1000 || 1 / 60, 1 / 30);
        s.last = time;
        s.v += (410 * (s.target - s.x) - 23 * s.v) * dt;
        s.x += s.v * dt;
        el.style.scale = String(s.x);
        if (Math.abs(s.target - s.x) > 0.0001 || Math.abs(s.v) > 0.0001) s.raf = requestAnimationFrame(tick);
        else {
          s.raf = 0;
          el.style.scale = String(s.target);
        }
      };
      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(tick);
      }
    }
    function release() {
      springs.forEach((s, el) => {
        s.target = 1;
        if (!s.raf) {
          s.last = performance.now();
          const step = (time: number) => {
            const dt = Math.min((time - s.last) / 1000 || 1 / 60, 1 / 30);
            s.last = time;
            s.v += (410 * (1 - s.x) - 23 * s.v) * dt;
            s.x += s.v * dt;
            el.style.scale = String(s.x);
            if (!motionQuery.matches && (Math.abs(1 - s.x) > 0.0001 || Math.abs(s.v) > 0.0001)) s.raf = requestAnimationFrame(step);
            else {
              s.raf = 0;
              el.style.removeProperty("scale");
            }
          };
          s.raf = requestAnimationFrame(step);
        }
      });
    }
    node.addEventListener("pointerdown", press);
    node.addEventListener("keydown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("keyup", release);
    return () => {
      node.removeEventListener("pointerdown", press);
      node.removeEventListener("keydown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("keyup", release);
      springs.forEach((s) => cancelAnimationFrame(s.raf));
    };
  }, []);
  return (
    <div
      className="contents"
      ref={(el) => {
        (root as React.MutableRefObject<HTMLDivElement | null>).current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
    >
      {children}
    </div>
  );
});
PhysicsSurface.displayName = "PhysicsSurface";

export { PhysicsSurface };
