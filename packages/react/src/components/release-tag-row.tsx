"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export type ReleaseTone = "added" | "changed" | "fixed" | "removed" | "neutral";
export interface ReleaseTag { id: string; label: string; count?: number; tone?: ReleaseTone }
export interface ReleaseTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tags: ReleaseTag[];
  /** Ids of the tags that are on. Empty means all entries show. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (ids: string[]) => void;
}

const dot: Record<ReleaseTone, string> = { added: "bg-emerald-500", changed: "bg-sky-500", fixed: "bg-amber-400", removed: "bg-red-500", neutral: "bg-muted-foreground/60" };

/** A row of changelog tags such as Added, Changed and Fixed, each with a count. They filter: press to turn one on or off, and no tags on means show everything. */
const ReleaseTagRow = React.forwardRef<HTMLDivElement, ReleaseTagRowProps>(({ tags, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [on, setOn] = useControllable<string[]>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} role="group" aria-label="Filter by change type" className={cn("flex max-w-full flex-wrap gap-2", className)} {...props}>
      {tags.map((t) => {
        const a = on.includes(t.id);
        return (
          <button key={t.id} type="button" aria-pressed={a} onClick={() => setOn(a ? on.filter((x) => x !== t.id) : [...on, t.id])} className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", a ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>
            <span aria-hidden className={cn("h-2 w-2 rounded-full", dot[t.tone ?? "neutral"])} />{t.label}{t.count !== undefined && <span className="tabular-nums opacity-70">{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
});
ReleaseTagRow.displayName = "ReleaseTagRow";
export { ReleaseTagRow };
