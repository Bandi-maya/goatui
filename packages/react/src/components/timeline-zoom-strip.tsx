"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface TimelinePhase {
  label: string;
  /** 0-100 start and end across the full timeline. */
  start: number;
  end: number;
  tone?: "primary" | "success" | "warning";
}

export interface TimelineZoomStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  phases?: TimelinePhase[];
  /** Viewport window start, 0-100. */
  value?: number;
  defaultValue?: number;
  onChange?: (start: number) => void;
  /** Window width in percent. Default 25. */
  windowSize?: number;
}

const TONE: Record<NonNullable<TimelinePhase["tone"]>, string> = {
  primary: "bg-primary/60",
  success: "bg-success/60",
  warning: "bg-warning/60",
};

const DEMO: TimelinePhase[] = [
  { label: "Discovery", start: 0, end: 20, tone: "success" },
  { label: "Build", start: 20, end: 65, tone: "primary" },
  { label: "Beta", start: 65, end: 85, tone: "warning" },
  { label: "GA", start: 85, end: 100, tone: "primary" },
];

/** Timeline zoom strip: mini-map of phases with a draggable viewport window. */
export const TimelineZoomStrip = React.forwardRef<HTMLDivElement, TimelineZoomStripProps>(function TimelineZoomStrip(
  { className, phases = DEMO, value, defaultValue = 20, onChange, windowSize = 25, ...props }, ref
) {
  const [startRaw, setStart] = useControllable<number | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const start = Math.max(0, Math.min(100 - windowSize, startRaw ?? 0));
  const trackRef = React.useRef<HTMLDivElement>(null);
  const moveTo = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setStart(Math.max(0, Math.min(100 - windowSize, Math.round(pct - windowSize / 2))));
  };
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-valuemin={0}
        aria-valuemax={100 - windowSize}
        aria-valuenow={start}
        aria-label="Timeline viewport"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); setStart(Math.max(0, start - 5)); }
          if (e.key === "ArrowRight") { e.preventDefault(); setStart(Math.min(100 - windowSize, start + 5)); }
        }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); moveTo(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons === 1) moveTo(e.clientX); }}
        className={cn("relative h-8 w-full cursor-ew-resize rounded-lg bg-muted/60", FOCUS_RING)}
      >
        {phases.map((p) => (
          <span
            key={p.label}
            title={`${p.label} (${p.start}-${p.end}%)`}
            className={cn("absolute top-1/2 h-2 -translate-y-1/2 rounded-full", TONE[p.tone ?? "primary"])}
            style={{ left: `${p.start}%`, width: `${p.end - p.start}%` }}
          />
        ))}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 rounded-lg border-2 border-primary bg-primary/10 transition-[left] duration-100 ease-out motion-reduce:transition-none"
          style={{ left: `${start}%`, width: `${windowSize}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
        <span>Viewport {start}-{start + windowSize}%</span>
        <span>{phases.length} phases</span>
      </div>
    </div>
  );
});
