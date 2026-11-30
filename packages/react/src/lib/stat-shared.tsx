import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

/** Ease-out count-up toward a target. Honors reduced motion (jumps straight to the value). */
export function useCountUp(target: number, durationSec = 1.2, decimals = 0): string {
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(reduce ? target : 0);
  React.useEffect(() => {
    if (reduce) { setDisplay(target); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (durationSec * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationSec, reduce]);
  return display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export interface SparklineProps {
  data: { value: number }[];
  /** "area" | "line" | "bar". */
  type?: "area" | "line" | "bar";
  className?: string;
  /** Stroke/fill uses currentColor; set text color via className. */
  height?: number;
}

/** Recharts-free inline SVG sparkline (area/line/bar). */
export function Sparkline({ data, type = "area", className, height = 56 }: SparklineProps) {
  const id = React.useId();
  if (!data.length) return null;
  const max = Math.max(...data.map((d) => d.value), 1);
  const w = 200;
  const h = 64;
  const pts = data.map((d, i) => `${(i / Math.max(data.length - 1, 1)) * w},${h - 4 - (d.value / max) * (h - 10)}`);
  if (type === "bar") {
    const bw = w / data.length;
    return (
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }} aria-hidden>
        {data.map((d, i) => (
          <rect key={i} x={i * bw + bw * 0.15} y={h - (d.value / max) * h} width={bw * 0.7} height={(d.value / max) * h} rx={2} className="fill-current" />
        ))}
      </svg>
    );
  }
  const line = pts.join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }} aria-hidden>
      {type === "area" && (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity={0.25} />
              <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon points={`0,${h} ${line} ${w},${h}`} fill={`url(#${id})`} />
        </>
      )}
      <polyline points={line} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function TrendBadge({ trend, trendType = "neutral", className }: { trend: React.ReactNode; trendType?: "positive" | "negative" | "neutral"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-0.5 rounded-full border px-2 py-0.5 text-[10px] font-bold",
        trendType === "positive" && "border-success/30 bg-success/10 text-success",
        trendType === "negative" && "border-destructive/30 bg-destructive/10 text-destructive",
        trendType === "neutral" && "border-border bg-muted text-muted-foreground",
        className
      )}
    >
      {trendType === "positive" && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="size-2.5" aria-hidden><path d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" /></svg>
      )}
      {trendType === "negative" && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="size-2.5" aria-hidden><path d="m19.5 19.5-15-15m0 0h11.25m-11.25 0v11.25" /></svg>
      )}
      {trend}
    </span>
  );
}
