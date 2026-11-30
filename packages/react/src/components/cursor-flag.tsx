import * as React from "react";
import { cn } from "../lib/utils";

export interface CursorFlagProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  /** Any CSS color for the dot and flag. */
  color?: string;
  /** Shown after the name, such as "typing". */
  activity?: string;
}

/** A collaborator's presence marker: a haloed dot with a name flag beside it. The color is carried by a dot and a text label, never by color alone. */
const CursorFlag = React.forwardRef<HTMLDivElement, CursorFlagProps>(({ name, color = "#3b82f6", activity, className, ...props }, ref) => (
  <div ref={ref} role="img" aria-label={name + (activity ? ", " + activity : "") + " is here"} className={cn("inline-flex max-w-full items-center gap-1.5", className)} {...props}>
    <span aria-hidden className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center"><span className="absolute inset-0 rounded-full opacity-25" style={{ background: color }} /><span className="h-2.5 w-2.5 rounded-full border-2 border-white" style={{ background: color }} /></span>
    <span aria-hidden className="min-w-0 truncate rounded-full rounded-tl-sm px-2.5 py-0.5 text-xs font-medium text-white shadow-sm" style={{ background: color }}>{name}{activity ? " · " + activity : ""}</span>
  </div>
));
CursorFlag.displayName = "CursorFlag";
export { CursorFlag };
