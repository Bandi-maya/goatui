"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface FlightStatusProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  flight: string;
  status?: string;
  statusTone?: "ontime" | "delayed";
  from: { code: string; time: string };
  to: { code: string; time: string };
  /** Progress along the route, 0 to 100, while live. */
  progress?: number;
  details?: readonly { label: string; value: string }[];
  live?: boolean;
  defaultLive?: boolean;
  onLiveChange?: (live: boolean) => void;
}

/** Route tracker. The plane springs to its progress; the button replays departure. */
const FlightStatus = React.forwardRef<HTMLDivElement, FlightStatusProps>(
  ({ flight, status = "On time", statusTone = "ontime", from, to, progress = 62, details = [], live, defaultLive = true, onLiveChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultLive);
    const on = live ?? inner;
    const pct = useSpring(on ? Math.min(100, Math.max(0, progress)) : 0, { stiffness: 40, damping: 12 });
    return (
      <div ref={ref} className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">{flight}</span>
          <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", statusTone === "ontime" ? "bg-success/15 text-success" : "bg-warning/20 text-warning")}>{status}</span>
        </div>
        <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-3">
          <div><strong className="block text-2xl font-extrabold leading-none">{from.code}</strong><span className="text-xs tabular-nums text-muted-foreground">{from.time}</span></div>
          <div className="relative h-6" role="progressbar" aria-label="Flight progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
            <i className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-border" />
            <i className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-primary" style={{ width: `${pct.toFixed(1)}%` }} />
            <i aria-hidden="true" className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary not-italic" style={{ left: `${pct.toFixed(1)}%` }}>✈</i>
          </div>
          <div className="text-right"><strong className="block text-2xl font-extrabold leading-none">{to.code}</strong><span className="text-xs tabular-nums text-muted-foreground">{to.time}</span></div>
        </div>
        {details.length ? (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{d.label}</dt>
                <dd className="font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            if (live === undefined) setInner(!on);
            onLiveChange?.(!on);
          }}
          className="mt-4 min-h-11 w-full rounded-full border border-border px-4 text-sm font-semibold transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {on ? "Replay departure" : "Back to live"}
        </button>
      </div>
    );
  }
);
FlightStatus.displayName = "FlightStatus";

export { FlightStatus };
