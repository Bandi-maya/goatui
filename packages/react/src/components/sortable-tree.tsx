"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { findNode, flattenIds, indentNode, moveNode, outdentNode, type TreeNode } from "../lib/sortable-core";
import { DragHandle } from "./drag-handle";
import { ReorderButtons } from "./reorder-buttons";

export type { TreeNode };

export interface SortableTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  nodes: TreeNode[];
  onChange: (nodes: TreeNode[]) => void;
  /** Accessible name of the tree. Required. */
  label: string;
}

/** Reorder tree nodes. Handle keys: Space lifts, ArrowUp and ArrowDown move among siblings, ArrowRight indents under the sibling above, ArrowLeft outdents, Space drops, Escape cancels. The buttons do the same. No pointer dragging. */
export function SortableTree({ nodes, onChange, label, className, ...props }: SortableTreeProps) {
  const [lifted, setLifted] = React.useState<string | null>(null);
  const [say, setSay] = React.useState("");
  const snapshot = React.useRef<TreeNode[] | null>(null);
  const nodesRef = React.useRef(nodes); nodesRef.current = nodes;
  const handles = React.useRef(new Map<string, HTMLButtonElement>());
  const keepFocus = (id: string) => requestAnimationFrame?.(() => handles.current.get(id)?.focus());

  const apply = (id: string, fn: (t: TreeNode[], id: string) => TreeNode[], verb: string) => {
    const cur = nodesRef.current;
    const next = fn(cur, id);
    if (JSON.stringify(next) === JSON.stringify(cur)) return;
    onChange(next);
    const n = findNode(next, id);
    const pos = flattenIds(next).indexOf(id) + 1;
    setSay(`${n?.label ?? ""} ${verb}, row ${pos} of ${flattenIds(next).length}`);
    keepFocus(id);
  };
  const onKey = (e: React.KeyboardEvent, id: string) => {
    const k = e.key;
    const label = findNode(nodesRef.current, id)?.label ?? "";
    if (k === " " || k === "Enter") {
      e.preventDefault();
      if (lifted === id) { setLifted(null); snapshot.current = null; setSay(`${label} dropped`); }
      else { snapshot.current = nodesRef.current; setLifted(id); setSay(`${label} picked up`); }
      return;
    }
    if (lifted !== id) return;
    if (k === "Escape") { e.preventDefault(); if (snapshot.current) onChange(snapshot.current); snapshot.current = null; setLifted(null); setSay("Move cancelled"); keepFocus(id); return; }
    if (k === "ArrowUp") { e.preventDefault(); apply(id, (t, i) => moveNode(t, i, -1), "moved up"); }
    else if (k === "ArrowDown") { e.preventDefault(); apply(id, (t, i) => moveNode(t, i, 1), "moved down"); }
    else if (k === "ArrowRight") { e.preventDefault(); apply(id, indentNode, "indented"); }
    else if (k === "ArrowLeft") { e.preventDefault(); apply(id, outdentNode, "outdented"); }
  };

  const render = (list: TreeNode[], level: number): React.ReactNode => (
    <ul role={level === 1 ? "tree" : "group"} aria-label={level === 1 ? label : undefined} className={cn("space-y-1", level > 1 && "ml-6 mt-1 border-l border-border pl-2")}>
      {list.map((n, i) => {
        const sib = list;
        const canIndent = i > 0;
        const canOutdent = level > 1;
        return (
          <li key={n.id} role="treeitem" aria-level={level} aria-setsize={sib.length} aria-posinset={i + 1} aria-expanded={n.children?.length ? true : undefined}>
            <div className={cn("flex items-center gap-1 rounded-lg border bg-card px-1 text-sm", lifted === n.id ? "border-primary shadow-lg" : "border-border")}>
              <DragHandle ref={(h) => { if (h) handles.current.set(n.id, h); else handles.current.delete(n.id); }} itemLabel={n.label} aria-pressed={lifted === n.id} onKeyDown={(e) => onKey(e, n.id)} onBlur={() => { if (lifted === n.id) { setLifted(null); snapshot.current = null; } }} />
              <span className="min-w-0 flex-1 py-2">{n.label}</span>
              <ReorderButtons
                itemLabel={n.label}
                onMoveUp={() => apply(n.id, (t, id) => moveNode(t, id, -1), "moved up")}
                onMoveDown={() => apply(n.id, (t, id) => moveNode(t, id, 1), "moved down")}
                onIndent={() => apply(n.id, indentNode, "indented")}
                onOutdent={() => apply(n.id, outdentNode, "outdented")}
                canMoveUp={i > 0}
                canMoveDown={i < sib.length - 1}
                canIndent={canIndent}
                canOutdent={canOutdent}
              />
            </div>
            {n.children && n.children.length > 0 && render(n.children, level + 1)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className={className} {...props}>
      {render(nodes, 1)}
      <p role="status" aria-live="assertive" className="sr-only">{say}</p>
    </div>
  );
}
