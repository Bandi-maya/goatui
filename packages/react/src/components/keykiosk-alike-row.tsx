"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskAlikeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Keyed-alike groups of padlocks. */
  groups: KeykioskGroup[];
}

export interface KeykioskGroup {
  id: string;
  /** Group as written. */
  label: string;
  /** Padlocks in the group. */
  locks: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A keyed alike row. A padlock shape for each group with its name and the locks that share a key, and a line in words (Alike 2 groups, 7 locks). Counts are props from the desk, nothing is advised. */
const KeykioskAlikeRow = React.forwardRef<HTMLDivElement, KeykioskAlikeRowProps>(({ groups, className, ...props }, ref) => {
  const total = groups.reduce((a, g) => a + g.locks, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{groups.map((g) => (<li key={g.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums text-foreground"><svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg><span className="flex flex-col"><span>{g.label}</span><span>{plural(g.locks, "lock")}</span></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{groups.length === 0 ? "Alike none grouped" : `Alike ${plural(groups.length, "group")}, ${total} locks`}</p>
    </div>
  );
});
KeykioskAlikeRow.displayName = "KeykioskAlikeRow";

export { KeykioskAlikeRow };
