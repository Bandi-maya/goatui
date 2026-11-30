"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FinishedProjectTileProps extends Base {
  title: string;
  src?: string;
  /** Hands-on hours. */
  hours?: number;
  /** Date text. */
  finishedOn?: string;
  onOpen?: () => void;
}

/** Finished project showcase tile. */
export const FinishedProjectTile = React.forwardRef<HTMLDivElement, FinishedProjectTileProps>(({ title, src, hours, finishedOn, onOpen, className, label, ...props }, ref) => {
  const inner = (
    <>
      <div className="grid aspect-square w-full place-items-center overflow-hidden rounded-md bg-muted">{src ? <img src={src} alt={`${title}, finished`} className="h-full w-full object-cover" /> : <p className="m-0 text-xs text-muted-foreground">No photo</p>}</div>
      <p className="m-0 mt-2 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{[finishedOn ? `Finished ${finishedOn}` : "", hours !== undefined ? `${hours} h` : ""].filter(Boolean).join(" \u00b7 ")}</p>
    </>
  );
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[11rem] rounded-xl border border-border bg-card p-2", className)} {...props}>
      {onOpen ? <button type="button" onClick={onOpen} aria-label={`Open ${title}`} className="block w-full appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{inner}</button> : inner}
    </div>
  );
});
FinishedProjectTile.displayName = "FinishedProjectTile";
