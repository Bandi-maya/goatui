"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface OutlineTreeNode { id: string; label: string; children?: OutlineTreeNode[]; /** Small text on the right, such as a count. */ meta?: string }

export interface OutlineTreeProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange" | "defaultValue"> {
  nodes: OutlineTreeNode[];
  /** Controlled selected node id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
  /** Ids open on first render. */
  defaultExpanded?: string[];
}

function flatten(nodes: OutlineTreeNode[], open: Set<string>, depth = 0, out: { node: OutlineTreeNode; depth: number }[] = []) {
  for (const n of nodes) { out.push({ node: n, depth }); if (n.children?.length && open.has(n.id)) flatten(n.children, open, depth + 1, out); }
  return out;
}

/** A nested outline with chevron toggles and indent guides. Arrow keys move, Right opens, Left closes or jumps to the parent, Enter selects. */
const OutlineTree = React.forwardRef<HTMLUListElement, OutlineTreeProps>(({ nodes, value, defaultValue = null, onValueChange, defaultExpanded = [], className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  const [open, setOpen] = React.useState(() => new Set(defaultExpanded));
  const [focusId, setFocusId] = React.useState<string | null>(null);
  const rows = flatten(nodes, open);
  const active = focusId ?? sel ?? rows[0]?.node.id;
  const refs = React.useRef(new Map<string, HTMLButtonElement>());
  const toggle = (id: string, to?: boolean) => setOpen((s) => { const n = new Set(s); (to ?? !n.has(id)) ? n.add(id) : n.delete(id); return n; });
  const move = (id: string) => { setFocusId(id); refs.current.get(id)?.focus(); };
  const parentOf = (id: string): string | null => { const find = (ns: OutlineTreeNode[], p: string | null): string | null | undefined => { for (const n of ns) { if (n.id === id) return p; const r = n.children && find(n.children, n.id); if (r !== undefined) return r; } return undefined; }; return find(nodes, null) ?? null; };
  const onKey = (e: React.KeyboardEvent, node: OutlineTreeNode) => {
    const i = rows.findIndex((r) => r.node.id === node.id);
    if (e.key === "ArrowDown") { e.preventDefault(); rows[i + 1] && move(rows[i + 1].node.id); }
    else if (e.key === "ArrowUp") { e.preventDefault(); rows[i - 1] && move(rows[i - 1].node.id); }
    else if (e.key === "ArrowRight" && node.children?.length) { e.preventDefault(); if (!open.has(node.id)) toggle(node.id, true); else move(node.children[0].id); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (node.children?.length && open.has(node.id)) toggle(node.id, false); else { const p = parentOf(node.id); if (p) move(p); } }
    else if (e.key === "Home") { e.preventDefault(); move(rows[0].node.id); }
    else if (e.key === "End") { e.preventDefault(); move(rows[rows.length - 1].node.id); }
  };
  const render = (list: OutlineTreeNode[], depth: number): React.ReactNode => list.map((n) => {
    const has = !!n.children?.length; const isOpen = open.has(n.id);
    return (
      <li key={n.id} role="none">
        <div className="flex items-center" style={{ paddingLeft: depth * 16 }}>
          <button type="button" role="treeitem" aria-level={depth + 1} aria-expanded={has ? isOpen : undefined} aria-selected={sel === n.id} tabIndex={active === n.id ? 0 : -1} ref={(el) => { el ? refs.current.set(n.id, el) : refs.current.delete(n.id); }} onKeyDown={(e) => onKey(e, n)} onFocus={() => setFocusId(n.id)} onClick={() => { setSel(n.id); if (has) toggle(n.id); }} className={cn("flex h-11 min-w-0 flex-1 items-center gap-1 rounded-full pl-2 pr-3 text-left text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", sel === n.id ? "bg-primary text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">{has && <ChevronRightIcon className={cn("h-3.5 w-3.5 transition-transform duration-200 ease-out", isOpen && "rotate-90")} aria-hidden />}</span>
            <span className="min-w-0 flex-1 truncate">{n.label}</span>
            {n.meta && <span className="text-xs tabular-nums opacity-70">{n.meta}</span>}
          </button>
        </div>
        {has && isOpen && <ul role="group" className="m-0 ml-[1.1rem] list-none border-l border-border p-0" style={{ marginLeft: depth * 16 + 18 }}>{render(n.children!, 0)}</ul>}
      </li>
    );
  });
  return <ul ref={ref} role="tree" className={cn("m-0 w-72 max-w-full list-none p-0", className)} {...props}>{render(nodes, 0)}</ul>;
});
OutlineTree.displayName = "OutlineTree";

export { OutlineTree };
