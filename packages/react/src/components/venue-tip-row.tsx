"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VenueTipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  kind: "dress" | "location" | "arrive" | "bring";
  /** Short heading, for example Smart casual. */
  heading: string;
  /** The tip. */
  detail: string;
  /** Extra line such as an address or a minutes figure. */
  meta?: string;
}

const KW = { dress: "Dress code", location: "Where", arrive: "Arrive", bring: "Bring" };
const ICON = { dress: "M7 3l3 2 3-2 4 3-2 3-2-1v9H7V8L5 9 3 6z", location: "M10 18s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10zM10 10a2 2 0 100-4 2 2 0 000 4z", arrive: "M10 3a7 7 0 100 14 7 7 0 000-14zM10 6v4l3 2", bring: "M4 7h12v10H4zM7 7V5a3 3 0 016 0v2" };

/** A dress code and location tip row. A line icon, a kind label in words (Dress code, Where, Arrive, Bring), a heading, the tip and an extra line such as an address. */
const VenueTipRow = React.forwardRef<HTMLDivElement, VenueTipRowProps>(({ kind, heading, detail, meta, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-start gap-3 border-b border-border py-2", className)} {...props}>
    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-foreground"><svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[kind]} /></svg></span>
    <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-muted-foreground">{KW[kind]}</p><p className="text-sm font-semibold text-foreground">{heading}</p><p className="text-sm text-foreground">{detail}</p>{meta && <p className="text-xs text-muted-foreground">{meta}</p>}</div>
  </div>
));
VenueTipRow.displayName = "VenueTipRow";

export { VenueTipRow };
