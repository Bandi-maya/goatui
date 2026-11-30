"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ChevronDownIcon, InitialsAvatar } from "../lib/select-shared";

export interface SwimlaneHeaderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  title?: string;
  count?: number;
  /** Owner avatar, when the lane is per person. */
  owner?: string;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
}

/** Swimlane header row: collapsible lane with owner avatar and card count. */
export const SwimlaneHeaderRow = React.forwardRef<HTMLDivElement, SwimlaneHeaderRowProps>(function SwimlaneHeaderRow(
  { className, title = "Backend", count = 6, owner, expanded, defaultExpanded = true, onToggle, ...props }, ref
) {
  const isControlled = expanded !== undefined;
  const [internal, setInternal] = React.useState(defaultExpanded);
  const open = isControlled ? expanded! : internal;
  const toggle = () => {
    if (!isControlled) setInternal(!open);
    onToggle?.(!open);
  };
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        className={cn("flex w-full items-center gap-2 rounded-lg bg-muted/40 px-3 py-2 text-left hover:bg-muted/60", FOCUS_RING)}
      >
        <ChevronDownIcon className={cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none", !open && "-rotate-90")} />
        {owner && <InitialsAvatar name={owner} size={20} />}
        <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{title}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{count} cards</span>
      </button>
    </div>
  );
});
