"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeliveryMapCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0 to 1 along the route. */
  progress: number;
  /** Arrival text, such as "6:42 PM". */
  eta: string;
  courier?: string;
  /** Status line under the map. */
  status?: string;
}

const PATH = "M 24 120 C 70 120, 70 60, 120 60 S 190 100, 236 40";

/** A static delivery map drawn in SVG: a street grid, the route, the courier dot placed by progress along it, and an ETA. No map library. */
const DeliveryMapCard = React.forwardRef<HTMLDivElement, DeliveryMapCardProps>(({ progress, eta, courier = "Courier", status, className, ...props }, ref) => {
  const path = React.useRef<SVGPathElement>(null);
  const p = Math.min(Math.max(progress, 0), 1);
  const [pt, setPt] = React.useState({ x: 24, y: 120 });
  React.useEffect(() => { const el = path.current; if (el?.getTotalLength) { const q = el.getPointAtLength(el.getTotalLength() * p); setPt({ x: q.x, y: q.y }); } }, [p]);
  return (
    <div ref={ref} className={cn("w-80 max-w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
      <svg role="img" aria-label={courier + " is " + Math.round(p * 100) + " percent of the way"} viewBox="0 0 260 150" className="block h-auto w-full bg-muted">
        <g stroke="currentColor" className="text-border" strokeWidth="6" strokeLinecap="round" fill="none"><path d="M0 30H260M0 90H260M60 0V150M180 0V150" /></g>
        <path ref={path} d={PATH} fill="none" className="stroke-border" strokeWidth="5" strokeLinecap="round" />
        <path d={PATH} fill="none" className="stroke-primary" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} style={{ transition: "stroke-dashoffset 600ms ease-out" }} />
        <circle cx="24" cy="120" r="6" className="fill-card stroke-primary" strokeWidth="3" />
        <rect x="228" y="32" width="16" height="16" rx="8" className="fill-primary" />
        <circle cx={pt.x} cy={pt.y} r="8" className="fill-card stroke-primary" strokeWidth="4" />
      </svg>
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0"><p className="m-0 text-xs text-muted-foreground">Arriving by</p><p className="m-0 text-xl font-semibold tabular-nums">{eta}</p></div>
        <div className="min-w-0 text-right"><p className="m-0 truncate text-sm font-medium">{courier}</p>{status && <p className="m-0 truncate text-xs text-muted-foreground">{status}</p>}</div>
      </div>
    </div>
  );
});
DeliveryMapCard.displayName = "DeliveryMapCard";

export { DeliveryMapCard };
