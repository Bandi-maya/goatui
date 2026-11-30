"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayRoomRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Room as written, for example Ducklings. */
  room: string;
  /** Children in the room now. */
  kids: number;
  /** Staff in the room now. */
  staff: number;
  /** Most children for each adult, as the setting states it. */
  limit: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A room ratio row. One round dot for each child and one square for each adult, the ratio in words (6 children, 2 staff, 3 to 1, limit 4 to 1) and a state with a frame and a mark (Within the stated ratio or Over the stated ratio). Counts and the limit are props from the setting, nothing is judged beyond that comparison. */
const PlayRoomRow = React.forwardRef<HTMLDivElement, PlayRoomRowProps>(({ room, kids, staff, limit, className, ...props }, ref) => {
  const ok = staff > 0 ? kids / staff <= limit : kids === 0;
  const ratio = staff > 0 ? `${Math.round((kids / staff) * 10) / 10} to 1` : "no staff";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "success" : "destructive"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{room}</p>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: kids }, (_, i) => <span key={`c${i}`} className="block h-3 w-3 rounded-full border-2 border-foreground bg-card" />)}{Array.from({ length: staff }, (_, i) => <span key={`s${i}`} className="block h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />)}</div>
      <p className="mt-1 text-xs text-foreground">{plural(kids, "child").replace("childs", "children")}, {plural(staff, "staff").replace("staffs", "staff")}, {ratio}, limit {limit} to 1</p>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{ok ? "Within the stated ratio" : "Over the stated ratio"}</p>
    </div>
  );
});
PlayRoomRow.displayName = "PlayRoomRow";

export { PlayRoomRow };
