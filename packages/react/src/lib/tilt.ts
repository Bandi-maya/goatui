"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";

/** Pointer tilt: rotate towards the cursor plus a glare position. No tilt under reduced motion. */
export function useTilt(maxDeg = 9, scale = 1.015) {
  const reduce = useReducedMotion();
  const [st, setSt] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50, on: false });
  const onPointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduce) return;
      const r = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - r.left) / Math.max(1, r.width);
      const py = (e.clientY - r.top) / Math.max(1, r.height);
      setSt({ rx: (0.5 - py) * maxDeg, ry: (px - 0.5) * maxDeg, gx: px * 100, gy: py * 100, on: true });
    },
    [reduce, maxDeg]
  );
  const onPointerLeave = React.useCallback(() => setSt((s) => ({ ...s, rx: 0, ry: 0, on: false })), []);
  const tiltStyle: React.CSSProperties = {
    transform: `perspective(700px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg)${st.on ? ` scale(${scale})` : ""}`,
    transition: st.on ? "transform 80ms linear" : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
    transformStyle: "preserve-3d",
  };
  const glareStyle: React.CSSProperties = {
    background: `hsl(var(--primary) / 0.16)`,
    opacity: st.on ? 1 : 0,
  };
  return { handlers: { onPointerMove, onPointerLeave }, tiltStyle, glareStyle };
}
