"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronRightIcon, FileIcon, FolderIcon } from "../lib/nav-icons";

export interface FileTreeNode {
  id: string;
  label: string;
  children?: readonly FileTreeNode[];
}

export interface FileTreeSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  nodes: readonly FileTreeNode[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Folder ids open on first render. */
  defaultExpanded?: readonly string[];
}

interface Row {
  node: FileTreeNode;
  depth: number;
  parent?: string;
}

function flatten(nodes: readonly FileTreeNode[], open: ReadonlySet<string>, depth = 0, parent?: string, out: Row[] = []): Row[] {
  for (const n of nodes) {
    out.push({ node: n, depth, parent });
    if (n.children && open.has(n.id)) flatten(n.children, open, depth + 1, n.id, out);
  }
  return out;
}

/** Multi-level tree navigation. Arrow keys move, right and left open and close folders. */
const FileTreeSidebar = React.forwardRef<HTMLElement, FileTreeSidebarProps>(
  ({ nodes, value, defaultValue, onValueChange, defaultExpanded = [], className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue);
    const [open, setOpen] = React.useState<ReadonlySet<string>>(new Set(defaultExpanded));
    const [focusId, setFocusId] = React.useState(nodes[0]?.id);
    const active = value ?? inner;
    const rows = flatten(nodes, open);
    const refs = React.useRef(new Map<string, HTMLButtonElement>());

    const toggle = (id: string, next?: boolean) =>
      setOpen((s) => {
        const c = new Set(s);
        const want = next ?? !c.has(id);
        if (want) c.add(id);
        else c.delete(id);
        return c;
      });
    const select = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };
    const focusRow = (id?: string) => {
      if (!id) return;
      setFocusId(id);
      refs.current.get(id)?.focus();
    };
    const onKey = (e: React.KeyboardEvent, i: number) => {
      const row = rows[i];
      const isFolder = !!row.node.children;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        focusRow(rows[i + 1]?.node.id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        focusRow(rows[i - 1]?.node.id);
      } else if (e.key === "ArrowRight" && isFolder) {
        e.preventDefault();
        if (!open.has(row.node.id)) toggle(row.node.id, true);
        else focusRow(row.node.children?.[0]?.id);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (isFolder && open.has(row.node.id)) toggle(row.node.id, false);
        else focusRow(row.parent);
      }
    };

    const renderLevel = (list: readonly FileTreeNode[], depth: number): React.ReactNode => (
      <ul role={depth === 0 ? "tree" : "group"} aria-label={depth === 0 ? "Files" : undefined} className="flex flex-col">
        {list.map((n) => {
          const isFolder = !!n.children;
          const isOpen = open.has(n.id);
          const i = rows.findIndex((r) => r.node.id === n.id);
          const on = n.id === active;
          return (
            <li key={n.id} role="treeitem" aria-expanded={isFolder ? isOpen : undefined} aria-selected={on}>
              <button
                ref={(el) => {
                  if (el) refs.current.set(n.id, el);
                  else refs.current.delete(n.id);
                }}
                type="button"
                tabIndex={focusId === n.id ? 0 : -1}
                onFocus={() => setFocusId(n.id)}
                onKeyDown={(e) => i >= 0 && onKey(e, i)}
                onClick={() => (isFolder ? toggle(n.id) : select(n.id))}
                style={{ paddingLeft: 8 + depth * 14 }}
                className={cn(
                  "flex h-9 w-full items-center gap-2 rounded-md pr-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                )}
              >
                {isFolder ? (
                  <ChevronRightIcon className={cn("h-3.5 w-3.5 shrink-0 transition-transform duration-150", isOpen && "rotate-90")} />
                ) : (
                  <span className="w-3.5 shrink-0" />
                )}
                {isFolder ? <FolderIcon className="h-4 w-4 shrink-0 text-muted-foreground" /> : <FileIcon className={cn("h-4 w-4 shrink-0", on ? "" : "text-muted-foreground")} />}
                <span className="min-w-0 truncate">{n.label}</span>
              </button>
              <AnimatePresence initial={false}>
                {isFolder && isOpen && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
                    className="overflow-hidden"
                  >
                    {renderLevel(n.children!, depth + 1)}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    );

    return (
      <nav ref={ref} aria-label="File tree" className={cn("w-60 max-w-full rounded-md border border-border bg-card p-1.5", className)} {...props}>
        {renderLevel(nodes, 0)}
      </nav>
    );
  }
);
FileTreeSidebar.displayName = "FileTreeSidebar";

export { FileTreeSidebar };
