"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Assignee { id: string; name: string }

export interface AssigneeStackProps extends React.HTMLAttributes<HTMLDivElement> {
  people: Assignee[];
  /** How many faces show before "+N". */
  max?: number;
  /** Called when the +N chip is pressed. */
  onOverflowClick?: () => void;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
const SHADES = ["bg-muted", "bg-muted", "bg-muted"];

/** Overlapping assignee initials with a card-colored ring, plus a pressable "+N" for the rest. Names are in each face's label. */
const AssigneeStack = React.forwardRef<HTMLDivElement, AssigneeStackProps>(({ people, max = 3, onOverflowClick, className, ...props }, ref) => {
  const shown = people.slice(0, max); const extra = people.length - shown.length;
  return (
    <div ref={ref} role="group" aria-label={"Assignees: " + (people.map((p) => p.name).join(", ") || "none")} className={cn("inline-flex items-center", className)} {...props}>
      {shown.map((p, i) => <span key={p.id} title={p.name} aria-label={p.name} className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-xs font-medium text-foreground ring-2 ring-card", SHADES[i % 3], i > 0 && "-ml-2")}>{initials(p.name)}</span>)}
      {extra > 0 && (
        <button type="button" aria-label={extra + " more assignees"} onClick={onOverflowClick} className="relative -ml-2 inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-primary px-2 text-xs font-medium tabular-nums text-primary-foreground ring-2 ring-card before:absolute before:-inset-2 before:content-[''] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+{extra}</button>
      )}
    </div>
  );
});
AssigneeStack.displayName = "AssigneeStack";

export { AssigneeStack };
