"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface PackageStop {
  title: string;
  detail: string;
  done: boolean;
}

export interface PackageTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  reference?: string;
  status?: string;
  stops: readonly PackageStop[];
  notifyLabel?: string;
  notify?: boolean;
  defaultNotify?: boolean;
  onNotifyChange?: (notify: boolean) => void;
}

/** A vertical shipment timeline. The rail fills to the last completed stop. */
const PackageTracker = React.forwardRef<HTMLDivElement, PackageTrackerProps>(
  ({ title, reference, status, stops, notifyLabel = "Text me when it is outside", notify, defaultNotify = true, onNotifyChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultNotify);
    const on = notify ?? inner;
    const done = stops.filter((s) => s.done).length;
    const pct = useSpring(stops.length > 1 ? (Math.max(0, done - 1) / (stops.length - 1)) * 100 : 0, { stiffness: 110, damping: 18 });
    return (
      <div ref={ref} className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <strong className="block leading-tight">{title}</strong>
            {reference ? <span className="text-xs text-muted-foreground">{reference}</span> : null}
          </div>
          {status ? <span className="shrink-0 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">{status}</span> : null}
        </div>
        <ol className="relative mt-4 space-y-4 pl-6">
          <i aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-border" />
          <i aria-hidden="true" className="absolute left-[7px] top-2 w-0.5 bg-primary" style={{ height: `calc((100% - 1rem) * ${(pct / 100).toFixed(3)})` }} />
          {stops.map((s) => (
            <li key={s.title} className="relative" aria-current={undefined}>
              <i aria-hidden="true" className={cn("absolute -left-6 top-0.5 size-4 rounded-full border-2", s.done ? "border-primary bg-primary" : "border-border bg-card")} />
              <strong className={cn("block text-sm", !s.done && "text-muted-foreground")}>{s.title}</strong>
              <span className="text-xs text-muted-foreground">{s.detail}</span>
              <span className="sr-only">{s.done ? " (done)" : " (pending)"}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3 text-sm">
          <span id="pkg-notify-label">{notifyLabel}</span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="pkg-notify-label"
            onClick={() => {
              if (notify === undefined) setInner(!on);
              onNotifyChange?.(!on);
            }}
            className="grid min-h-11 min-w-11 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className={cn("flex h-6 w-10 items-center rounded-full p-0.5 transition-colors", on ? "bg-primary" : "bg-secondary")}>
              <i className={cn("size-5 rounded-full bg-card shadow transition-transform", on && "translate-x-4")} />
            </span>
          </button>
        </div>
      </div>
    );
  }
);
PackageTracker.displayName = "PackageTracker";

export { PackageTracker };
