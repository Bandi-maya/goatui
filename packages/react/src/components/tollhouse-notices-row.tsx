"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseNoticesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Notice kinds with the notices posted. */
  kinds: TollhouseNotice[];
}

export interface TollhouseNotice {
  id: string;
  /** Kind as written, such as Weight. */
  label: string;
  /** Notices posted of this kind. */
  notices: number;
}

/** A posted notices row. A pinned card for each kind with its count and the largest solid, and a line in words (Notices 3 kinds, 7 notices, most Weight). Counts are props from the booth, display only, nothing is advised. */
const TollhouseNoticesRow = React.forwardRef<HTMLDivElement, TollhouseNoticesRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.notices, 0);
  const top = Math.max(0, ...kinds.map((k) => k.notices));
  const most = kinds.find((k) => k.notices === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-2 text-xs font-bold tabular-nums">{kinds.map((k) => (<li key={k.id} className={cn("relative flex min-w-0 flex-1 flex-col items-center rounded-md border-2 border-foreground px-1 pb-2 pt-3", k === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="absolute left-1/2 top-1 block h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-current" /><span className="text-base">{k.notices}</span><span className="max-w-full truncate">{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Notices none posted" : `Notices ${kinds.length} ${kinds.length === 1 ? "kind" : "kinds"}, ${total} ${total === 1 ? "notice" : "notices"}, most ${most.label}`}</p>
    </div>
  );
});
TollhouseNoticesRow.displayName = "TollhouseNoticesRow";

export { TollhouseNoticesRow };
