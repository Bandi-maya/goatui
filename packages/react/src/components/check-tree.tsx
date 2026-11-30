"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";

export interface CheckTreeNode {
  id: string;
  label: string;
  children?: readonly CheckTreeNode[];
}

export interface CheckTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  nodes: readonly CheckTreeNode[];
  /** Checked leaf ids. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (leafIds: string[]) => void;
  /** Ids open at first render. Defaults to every parent. */
  defaultExpanded?: readonly string[];
  label?: string;
}

function leaves(n: CheckTreeNode): string[] {
  return n.children?.length ? n.children.flatMap(leaves) : [n.id];
}

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function allParents(nodes: readonly CheckTreeNode[]): string[] {
  return nodes.flatMap((n) => (n.children?.length ? [n.id, ...allParents(n.children)] : []));
}

/** Checkbox tree. A parent shows checked, mixed or empty from its leaves, and toggling it sets every leaf under it. */
export const CheckTree = React.forwardRef<HTMLDivElement, CheckTreeProps>(
  ({ nodes, value, defaultValue = [], onValueChange, defaultExpanded, label = "Options", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<readonly string[]>(defaultValue);
    const [open, setOpen] = React.useState<readonly string[]>(() => defaultExpanded ?? allParents(nodes));
    const checked = new Set(value ?? inner);
    const commit = (next: Set<string>) => {
      const arr = [...next];
      if (value === undefined) setInner(arr);
      onValueChange?.(arr);
    };
    const toggle = (n: CheckTreeNode) => {
      const ls = leaves(n);
      const all = ls.every((l) => checked.has(l));
      const next = new Set(checked);
      ls.forEach((l) => (all ? next.delete(l) : next.add(l)));
      commit(next);
    };
    const render = (list: readonly CheckTreeNode[], level: number): React.ReactNode => (
      <ul role={level === 0 ? "tree" : "group"} aria-label={level === 0 ? label : undefined} className="m-0 list-none p-0">
        {list.map((n) => {
          const ls = leaves(n);
          const on = ls.filter((l) => checked.has(l)).length;
          const state = on === 0 ? false : on === ls.length ? true : "mixed";
          const parent = !!n.children?.length;
          const expanded = open.includes(n.id);
          return (
            <li key={n.id} role="treeitem" aria-expanded={parent ? expanded : undefined} aria-checked={state}>
              <div className="flex items-center" style={{ paddingLeft: level * 20 }}>
                {parent ? (
                  <button type="button" aria-label={`${expanded ? "Collapse" : "Expand"} ${n.label}`} onClick={() => setOpen(expanded ? open.filter((x) => x !== n.id) : [...open, n.id])} className={cn("grid h-11 w-8 place-items-center rounded-full text-muted-foreground", ring)}>
                    <span className={cn("transition-transform duration-200 ease-out", expanded && "rotate-90")}><Chevron dir="right" size={14} /></span>
                  </button>
                ) : <span className="w-8" />}
                <button type="button" role="checkbox" aria-checked={state} onClick={() => toggle(n)} className={cn("flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl pr-3 text-left text-sm transition-transform duration-100 active:scale-[0.97]", ring)}>
                  <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-[background-color,border-color] duration-150", state ? "border-transparent bg-primary text-primary-foreground" : "border-input bg-background")}>
                    {state === true && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
                    {state === "mixed" && <span className="h-0.5 w-2.5 rounded-full bg-current" />}
                  </span>
                  <span className="truncate">{n.label}</span>
                </button>
              </div>
              {parent && expanded && render(n.children!, level + 1)}
            </li>
          );
        })}
      </ul>
    );
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-2 text-card-foreground", className)} {...props}>
        {render(nodes, 0)}
      </div>
    );
  },
);
CheckTree.displayName = "CheckTree";
