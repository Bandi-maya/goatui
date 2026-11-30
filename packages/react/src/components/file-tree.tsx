"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FileTreeNode {
  id: string;
  name: string;
  /** Present on folders. */
  children?: readonly FileTreeNode[];
}

export interface FileTreeProps {
  nodes: readonly FileTreeNode[];
  /** Selected file id. */
  value?: string;
  defaultValue?: string;
  onSelect?: (node: FileTreeNode) => void;
  /** Folder ids open at first. */
  defaultExpanded?: readonly string[];
  className?: string;
}

type Flat = { node: FileTreeNode; depth: number };

const Folder = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill={open ? "currentColor" : "none"} fillOpacity={open ? 0.15 : 0} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" /></svg>
);
const File = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d="M4 2.5h5l3 3v8H4z" /><path d="M9 2.5v3h3" /></svg>
);

/** Tree of folders and files with icons. Up and Down move, Right opens, Left closes, Enter or Space selects a file. */
function FileTree({ nodes, value, defaultValue, onSelect, defaultExpanded = [], className }: FileTreeProps) {
  const [open, setOpen] = React.useState<Set<string>>(new Set(defaultExpanded));
  const [inner, setInner] = React.useState(defaultValue);
  const sel = value ?? inner;
  const flat = React.useMemo(() => {
    const out: Flat[] = [];
    const walk = (ns: readonly FileTreeNode[], depth: number) => ns.forEach((n) => { out.push({ node: n, depth }); if (n.children && open.has(n.id)) walk(n.children, depth + 1); });
    walk(nodes, 0);
    return out;
  }, [nodes, open]);
  const [focusId, setFocusId] = React.useState(nodes[0]?.id);
  const refs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const focus = (id: string) => { setFocusId(id); refs.current[id]?.focus(); };
  const toggle = (id: string, to?: boolean) => setOpen((s) => { const n = new Set(s); (to ?? !n.has(id)) ? n.add(id) : n.delete(id); return n; });
  const activate = (n: FileTreeNode) => {
    if (n.children) toggle(n.id);
    else { if (value === undefined) setInner(n.id); onSelect?.(n); }
  };
  const i0 = flat.findIndex((f) => f.node.id === focusId);
  return (
    <ul role="tree" aria-label="Files" className={cn("text-sm text-foreground", className)}>
      {flat.map(({ node, depth }, i) => {
        const isFolder = !!node.children;
        const expanded = open.has(node.id);
        return (
          <li key={node.id} role="none">
            <div
              ref={(el) => { refs.current[node.id] = el; }}
              role="treeitem"
              aria-level={depth + 1}
              aria-expanded={isFolder ? expanded : undefined}
              aria-selected={!isFolder ? node.id === sel : undefined}
              tabIndex={(i0 < 0 ? i === 0 : node.id === focusId) ? 0 : -1}
              onFocus={() => setFocusId(node.id)}
              onClick={() => activate(node)}
              onKeyDown={(e) => {
                const k = e.key;
                if (k === "ArrowDown") { e.preventDefault(); const n = flat[Math.min(i + 1, flat.length - 1)]; focus(n.node.id); }
                else if (k === "ArrowUp") { e.preventDefault(); focus(flat[Math.max(i - 1, 0)].node.id); }
                else if (k === "ArrowRight" && isFolder) { e.preventDefault(); if (!expanded) toggle(node.id, true); else if (flat[i + 1]) focus(flat[i + 1].node.id); }
                else if (k === "ArrowLeft") { e.preventDefault(); if (isFolder && expanded) toggle(node.id, false); else { for (let j = i - 1; j >= 0; j--) if (flat[j].depth < depth) { focus(flat[j].node.id); break; } } }
                else if (k === "Home") { e.preventDefault(); focus(flat[0].node.id); }
                else if (k === "End") { e.preventDefault(); focus(flat[flat.length - 1].node.id); }
                else if (k === "Enter" || k === " ") { e.preventDefault(); activate(node); }
              }}
              style={{ paddingLeft: 8 + depth * 16 }}
              className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-lg pr-2 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring", node.id === sel && "bg-primary/10 font-medium")}
            >
              {isFolder ? <Folder open={expanded} /> : <File />}
              <span className="truncate">{node.name}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export { FileTree };
