"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InteractiveBentoCardProps extends React.ComponentPropsWithoutRef<"div"> {
  title?: string;
  caption?: string;
  series?: number[];
  unit?: string;
}

const DEFAULT_SERIES = [22, 31, 28, 42, 39, 55, 51, 66, 62, 78, 74, 90];

/** Bento card with pointer-tracked tilt, glow and a live sparkline. */
const InteractiveBentoCard = React.forwardRef<HTMLDivElement, InteractiveBentoCardProps>(
  ({ title = "Render time", caption = "Median across the last 12 releases", series = DEFAULT_SERIES, unit = "ms", className, ...props }, ref) => {
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    const [tilt, setTilt] = React.useState(false);
    const max = Math.max(...series);
    const pts = series.map((v, i) => `${(i * (300 / (series.length - 1))).toFixed(1)},${(64 - (v / max) * 56).toFixed(1)}`).join(" ");
    const last = series[series.length - 1];
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const el = innerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    };
    const clear = () => {
      const el = innerRef.current;
      if (!el) return;
      setTilt(false);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    return (
      <div
        ref={(el) => {
          innerRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
        }}
        className={cn(
          "relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-transform duration-300 [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transform-none",
          className
        )}
        onPointerMove={(e) => {
          setTilt(true);
          onMove(e);
        }}
        onPointerLeave={clear}
        {...props}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            tilt ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "hsl(var(--primary) / 0.12)" }}
          aria-hidden="true"
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <b className="block text-sm font-bold text-foreground">{title}</b>
            <span className="mt-0.5 block text-[11px] text-muted-foreground">{caption}</span>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold text-foreground">
            <i className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            Live
          </span>
        </div>
        <div className="relative mt-3 flex items-baseline gap-2">
          <b className="text-2xl font-bold tracking-tight text-foreground">
            {last} {unit}
          </b>
          <span className="text-[11px] font-semibold text-success">-12% vs previous</span>
        </div>
        <svg className="relative mt-2 block h-[72px] w-full" viewBox="0 0 300 72" preserveAspectRatio="none" role="img" aria-label={`Line chart rising to ${last} ${unit}`}>
          <defs>
            <linearGradient id="hcaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity=".18" />
              <stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,72 ${pts} 300,72`} fill="url(#hcaFill)" />
          <polyline points={pts} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div className="relative mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>p50 across all routes</span>
          <span className="font-mono">updated 4 s ago</span>
        </div>
      </div>
    );
  }
);
InteractiveBentoCard.displayName = "InteractiveBentoCard";

export { InteractiveBentoCard };
