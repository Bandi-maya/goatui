"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RoutineTemplateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  name: string;
  exercises: number;
  minutes: number;
  /** For example Last done 3 days ago. */
  lastDone?: string;
  pinned?: boolean;
  defaultPinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
  onStart?: () => void;
  onEdit?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A saved workout template. Name and a line of counts, a Pin toggle that moves it to the top of a list, Edit and Start. A pinned row says Pinned in words and fills the pin. */
const RoutineTemplateRow = React.forwardRef<HTMLDivElement, RoutineTemplateRowProps>(({ name, exercises, minutes, lastDone, pinned, defaultPinned = false, onPinnedChange, onStart, onEdit, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPinned), on = pinned ?? inner;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-2 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <button type="button" aria-pressed={on} aria-label={`${on ? "Unpin" : "Pin"} ${name}`} onClick={() => { setInner(!on); onPinnedChange?.(!on); }} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2", on ? "border-foreground bg-foreground text-background" : "border-border text-foreground", focus)}>
        <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M7 3h6l-1 5 3 3v2H5v-2l3-3z M10 13v4" /></svg>
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground">{on && <><span className="font-semibold text-foreground">Pinned</span>{", "}</>}{exercises} exercises, {minutes} min{lastDone ? `, ${lastDone}` : ""}</p>
      </div>
      {onEdit && <button type="button" onClick={onEdit} aria-label={`Edit ${name}`} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Edit</button>}
      {onStart && <button type="button" onClick={onStart} aria-label={`Start ${name}`} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Start</button>}
    </div>
  );
});
RoutineTemplateRow.displayName = "RoutineTemplateRow";

export { RoutineTemplateRow };
