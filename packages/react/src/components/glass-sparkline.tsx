"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassSparklineProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  /** Change text, such as "+18%". */
  delta?: string;
  /** Data points, oldest first. Needs at least two. */
  points: readonly number[];
}

/** Stat with a sparkline on a glass lens. The chart is decorative, so the whole card is one image with a text summary. */
export function GlassSparkline({ label, value, delta, points, className, ...props }: GlassSparklineProps) {
  const w = 220, h = 56, pad = 4;
  const ok = points.length >= 2;
  const min = ok ? Math.min(...points) : 0, max = ok ? Math.max(...points) : 1;
  const span = max - min || 1;
  const step = ok ? (w - pad * 2) / (points.length - 1) : 0;
  const pts = points.map((p, i) => [pad + i * step, h - pad - ((p - min) / span) * (h - pad * 2)] as const);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = ok ? `${line} L${(w - pad).toFixed(1)} ${h} L${pad} ${h} Z` : "";
  return (
    <GlassSurface radius={18} className={cn("w-full max-w-xs", className)}>
      <div role="img" aria-label={`${label} ${value}${delta ? ", " + delta : ""}`} className="p-4" {...props}>
        <div className="flex items-center justify-between text-xs text-white/70">
          <span>{label}</span>
          {delta && <span className="font-medium text-white">{delta}</span>}
        </div>
        <strong className="mt-0.5 block text-2xl tabular-nums">{value}</strong>
        {ok && (
          <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true" className="mt-2 h-14 w-full">
            <path d={area} fill="rgba(255,255,255,0.14)" />
            <path d={line} fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
      </div>
    </GlassSurface>
  );
}
