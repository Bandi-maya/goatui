"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BadgeTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  /** Badge image. Without it an initial shows. */
  src?: string;
  earned: boolean;
  /** Earned date or progress text, for example "Earned Nov 3" or "3 of 5". */
  detail?: string;
  onSelect?: () => void;
}

/** Collection tile for one badge. Unearned badges are dimmed and say so in text. */
export const BadgeTile = React.forwardRef<HTMLDivElement, BadgeTileProps>(({ name, src, earned, detail, onSelect, className, label, ...props }, ref) => {
  const inner = (
    <>
      <span className={cn("flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-lg font-bold text-muted-foreground", !earned && "opacity-40 grayscale")}>{src ? <img src={src} alt="" className="block h-full w-full object-cover" /> : name.slice(0, 1).toUpperCase()}</span>
      <span className="text-xs font-semibold text-foreground">{name}</span>
      <span className="text-[11px] text-muted-foreground">{earned ? detail ?? "Earned" : detail ? `Locked, ${detail}` : "Locked"}</span>
    </>
  );
  const cls = "box-border grid w-28 justify-items-center gap-1 rounded-xl border border-border bg-card p-3 text-center";
  return onSelect
    ? <div ref={ref} className={className} {...props}><button type="button" aria-label={label ?? `${name}, ${earned ? "earned" : "locked"}`} onClick={onSelect} className={cn(cls, "w-full appearance-none transition-transform hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100")}>{inner}</button></div>
    : <div ref={ref} role="group" aria-label={label ?? `${name}, ${earned ? "earned" : "locked"}`} className={cn(cls, className)} {...props}>{inner}</div>;
});
BadgeTile.displayName = "BadgeTile";
