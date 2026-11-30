"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecordingTake {
  id: string;
  /** Take name, for example Take 1. */
  label: string;
  /** When it was recorded. */
  when: string;
  /** Length text. */
  length: string;
  /** Your own rating, 1 to 5. */
  rating: number;
}

export interface TakeCompareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** The two takes to compare. */
  takes: readonly [RecordingTake, RecordingTake];
  /** Id of the take you keep. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A recording take compare row. Two takes side by side with date, length and a one to five rating drawn as marks and written (Rated 4 of 5), as radio cards to pick the one to keep. The higher rated take carries the words Higher rated. */
const TakeCompareRow = React.forwardRef<HTMLDivElement, TakeCompareRowProps>(({ takes, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const pick = (id: string) => { if (value === undefined) setInner(id); onValueChange?.(id); };
  const best = takes[0].rating === takes[1].rating ? null : takes[0].rating > takes[1].rating ? takes[0].id : takes[1].id;
  return (
    <div ref={ref} role="radiogroup" aria-label="Take to keep" className={cn("grid w-full max-w-md grid-cols-2 gap-2", className)} {...props}>
      {takes.map((t) => { const on = v === t.id; return (
        <button key={t.id} type="button" role="radio" aria-checked={on} onClick={() => pick(t.id)} className={cn("flex flex-col gap-1 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground" : "border-border")}>
          <span className="flex items-center justify-between gap-1"><span className="text-sm font-semibold text-foreground">{t.label}</span><span aria-hidden className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2 border-foreground", on && "bg-foreground text-background")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span></span>
          <span className="text-xs tabular-nums text-muted-foreground">{t.when}, {t.length}</span>
          <span aria-hidden className="flex gap-0.5">{[1, 2, 3, 4, 5].map((i) => <span key={i} className={cn("h-2 flex-1 rounded-sm border border-foreground", i <= t.rating && "bg-foreground")} />)}</span>
          <span className="text-xs font-semibold text-foreground">Rated {t.rating} of 5</span>
          {best === t.id && <span className="w-fit rounded-md border-2 border-dashed border-foreground px-1.5 text-xs font-semibold text-foreground">Higher rated</span>}
          <span className="text-xs font-semibold text-foreground">{on ? "Keeping this one" : "Keep this one"}</span>
        </button>
      ); })}
    </div>
  );
});
TakeCompareRow.displayName = "TakeCompareRow";

export { TakeCompareRow };
