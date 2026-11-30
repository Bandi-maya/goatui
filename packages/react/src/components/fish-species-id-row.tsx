"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishSpeciesIdRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Common name. */
  name: string;
  /** Scientific name. */
  latinName?: string;
  /** Match confidence from 0 to 100. Supplied by the parent. */
  confidence: number;
  /** Features that match, for example Forked tail. */
  features?: string[];
  /** Called when Confirm species is pressed. */
  onConfirm?: () => void;
}

/** A fish species ID row. Common and scientific name, the match confidence in words (High match, Possible match, Low match, check again) with a frame from the success, warning and plain tokens, matching features and a Confirm species button. The score comes from the parent. */
const FishSpeciesIdRow = React.forwardRef<HTMLDivElement, FishSpeciesIdRowProps>(({ name, latinName, confidence, features, onConfirm, className, ...props }, ref) => {
  const c = Math.max(0, Math.min(100, Math.round(confidence)));
  const word = c >= 80 ? "High match" : c >= 50 ? "Possible match" : "Low match, check again";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", c >= 80 ? "border-success" : c >= 50 ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{name}</p>{latinName && <p className="text-xs italic text-muted-foreground">{latinName}</p>}<p className="mt-0.5 text-xs font-semibold text-foreground">{word}, {c}%</p>{features && features.length > 0 && <p className="text-xs text-muted-foreground">{features.join(", ")}</p>}</div>
      {onConfirm && <button type="button" onClick={onConfirm} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Confirm species</button>}
    </div>
  );
});
FishSpeciesIdRow.displayName = "FishSpeciesIdRow";

export { FishSpeciesIdRow };
