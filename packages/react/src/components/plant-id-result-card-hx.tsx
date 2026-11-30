"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlantIdResultCardPropsHx extends Base {
  /** Common name. */
  name: string;
  /** Latin name. */
  species?: string;
  /** Match confidence 0 to 100, from the app. */
  confidence: number;
  src?: string;
  onSave?: () => void;
}

/** Plant ID result with a photo, names and a confidence. No identification happens in the component. */
export const PlantIdResultCardHx = React.forwardRef<HTMLDivElement, PlantIdResultCardPropsHx>(({ name, species, confidence, src, onSave, className, label, ...props }, ref) => {
  const c = Math.min(100, Math.max(0, Math.round(confidence)));
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">{src && <img src={src} alt="" className="h-full w-full object-cover" />}</div>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? name}</p>{species && <p className="m-0 truncate text-xs italic text-muted-foreground">{species}</p>}<p className="m-0 mt-0.5 text-xs font-semibold tabular-nums text-foreground">{c}% match</p></div>
      {onSave && <button type="button" onClick={onSave} aria-label={`Save ${name}`} className="h-8 shrink-0 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Save</button>}
    </div>
  );
});
PlantIdResultCardHx.displayName = "PlantIdResultCardHx";
