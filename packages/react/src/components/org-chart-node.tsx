"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrgChartNodeProps {
  name: string;
  title: string;
  /** Direct reports count shown when no children are given. */
  reports?: number;
  /** Nested OrgChartNode elements. */
  children?: React.ReactNode;
  defaultExpanded?: boolean;
  onSelect?: () => void;
  selected?: boolean;
  className?: string;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

/** One person in the reporting tree. Nest nodes as children; the toggle shows or hides the branch. */
function OrgChartNode({ name, title, reports, children, defaultExpanded = true, onSelect, selected, className }: OrgChartNodeProps) {
  const [open, setOpen] = React.useState(defaultExpanded);
  const has = React.Children.count(children) > 0;
  const gid = React.useId();
  const n = has ? React.Children.count(children) : reports ?? 0;
  return (
    <li role="treeitem" aria-expanded={has ? open : undefined} aria-selected={selected} className={cn("list-none", className)}>
      <div className={cn("flex items-center gap-2 rounded-2xl border bg-card p-2 text-card-foreground", selected ? "border-primary" : "border-border")}>
        <button type="button" onClick={onSelect} className="flex min-h-11 flex-1 items-center gap-3 rounded-xl p-1 text-left transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none">
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground">{initials(name)}</span>
          <span><span className="block text-sm font-medium text-foreground">{name}</span><span className="block text-xs text-muted-foreground">{title}{n > 0 ? `, ${n} report${n === 1 ? "" : "s"}` : ""}</span></span>
        </button>
        {has && <button type="button" aria-expanded={open} aria-controls={gid} aria-label={`${open ? "Collapse" : "Expand"} ${name}'s team`} onClick={() => setOpen(!open)} className="min-h-11 min-w-11 rounded-xl text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "\u2212" : "+"}</button>}
      </div>
      {has && open && <ul id={gid} role="group" className="ml-5 mt-2 space-y-2 border-l border-border pl-4">{children}</ul>}
    </li>
  );
}

export { OrgChartNode };
