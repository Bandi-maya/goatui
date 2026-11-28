"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Folder01Icon, Doc01Icon } from "@hugeicons/core-free-icons";

export interface TreeNode {
  id: string | number;
  name: string;
  size?: string;
  modified?: string;
  children?: TreeNode[];
}

export interface TreeTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  nodes?: TreeNode[];
  title?: string;
  defaultExpanded?: Array<string | number>;
  onChange?: (selectedId: string | number | null) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.97 };

function defaultNodes(): TreeNode[] {
  return [
    {
      id: "ui",
      name: "components",
      size: "18 files",
      modified: "Nov 28",
      children: [
        { id: "ui-table", name: "tree-table.tsx", size: "6.2 KB", modified: "Nov 28" },
        { id: "ui-cal", name: "calendar.tsx", size: "8.4 KB", modified: "Nov 27" },
        {
          id: "ui-forms",
          name: "forms",
          size: "3 files",
          modified: "Nov 26",
          children: [
            { id: "ui-forms-picker", name: "date-picker.tsx", size: "5.1 KB", modified: "Nov 26" },
            { id: "ui-forms-time", name: "time-picker.tsx", size: "3.8 KB", modified: "Nov 25" },
          ],
        },
      ],
    },
    {
      id: "lib",
      name: "lib",
      size: "4 files",
      modified: "Nov 24",
      children: [
        { id: "lib-registry", name: "registry.ts", size: "12.9 KB", modified: "Nov 24" },
        { id: "lib-utils", name: "utils.ts", size: "1.2 KB", modified: "Nov 22" },
      ],
    },
    { id: "readme", name: "README.md", size: "2.4 KB", modified: "Nov 20" },
  ];
}

interface FlatRow {
  node: TreeNode;
  depth: number;
  hasChildren: boolean;
}

const TreeTable = React.forwardRef<HTMLDivElement, TreeTableProps>(
  (
    {
      className,
      nodes = defaultNodes(),
      title = "Repository",
      defaultExpanded = ["ui"],
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [expanded, setExpanded] = React.useState<Set<string | number>>(new Set(defaultExpanded));
    const [selected, setSelected] = React.useState<string | number | null>(null);

    const toggle = (id: string | number) =>
      setExpanded((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });

    const rows: FlatRow[] = [];
    const walk = (list: TreeNode[], depth: number) => {
      for (const node of list) {
        const hasChildren = !!node.children?.length;
        rows.push({ node, depth, hasChildren });
        if (hasChildren && expanded.has(node.id)) walk(node.children!, depth + 1);
      }
    };
    walk(nodes, 0);

    const pick = (id: string | number) => {
      const next = selected === id ? null : id;
      setSelected(next);
      onChange?.(next);
    };

    const selectedNode = rows.find((r) => r.node.id === selected)?.node ?? null;

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>

        {/* Header (Size + Modified are hidden below sm; both resurface in the detail strip) */}
        <div className="flex items-center gap-2 border-b border-border pb-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-muted-foreground/70">
          <span className="min-w-0 flex-1">Name</span>
          <span className="hidden w-16 shrink-0 text-right sm:block">Size</span>
          <span className="hidden w-16 shrink-0 text-right sm:block">Modified</span>
        </div>

        <ul className="divide-y divide-border/60">
          <AnimatePresence initial={false}>
            {rows.map(({ node, depth, hasChildren }) => {
              const isSel = selected === node.id;
              const isOpen = expanded.has(node.id);
              return (
                <motion.li
                  key={node.id}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                >
                  <div
                    className={clsx(
                      "flex items-center gap-2 rounded-md px-1 py-1.5 transition-colors duration-100",
                      isSel ? "bg-primary/5" : "hover:bg-muted/60"
                    )}
                  >
                    <div
                      className="flex min-w-0 flex-1 items-center gap-1"
                      style={{ paddingLeft: depth * 14 }}
                    >
                      {hasChildren ? (
                        <motion.button
                          type="button"
                          whileTap={reduceMotion ? undefined : TAP}
                          onClick={() => toggle(node.id)}
                          aria-label={isOpen ? `Collapse ${node.name}` : `Expand ${node.name}`}
                          aria-expanded={isOpen}
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <motion.span
                            animate={{ rotate: isOpen ? 0 : -90 }}
                            transition={{ duration: 0.18, ease: EASE_OUT }}
                            className="flex"
                          >
                            <HugeiconsIcon icon={ArrowDown01Icon} size={12} strokeWidth={2} />
                          </motion.span>
                        </motion.button>
                      ) : (
                        <span className="h-5 w-5 shrink-0" />
                      )}
                      <button
                        type="button"
                        onClick={() => pick(node.id)}
                        aria-pressed={isSel}
                        className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md py-0.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <HugeiconsIcon
                          icon={hasChildren ? Folder01Icon : Doc01Icon}
                          size={14}
                          strokeWidth={2}
                          className={clsx("shrink-0", hasChildren ? "text-primary" : "text-muted-foreground")}
                        />
                        <span
                          className={clsx(
                            "truncate text-[11px] sm:text-xs",
                            hasChildren ? "font-bold text-foreground" : "font-medium text-foreground"
                          )}
                        >
                          {node.name}
                        </span>
                      </button>
                    </div>
                    <span className="hidden w-16 shrink-0 text-right text-[10px] sm:text-[11px] tabular-nums text-muted-foreground sm:block">
                      {node.size ?? "-"}
                    </span>
                    <span className="hidden w-16 shrink-0 text-right text-[10px] sm:text-[11px] tabular-nums text-muted-foreground sm:block">
                      {node.modified ?? "-"}
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {/* Detail strip: selection summary; resurfaces the Modified value below sm */}
        <div
          className={clsx(
            "mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border px-2.5 py-2 transition-colors duration-150",
            selectedNode ? "border-primary/40 bg-primary/5" : "border-dashed border-border"
          )}
        >
          {selectedNode ? (
            <>
              <p className="min-w-0 flex-1 truncate text-[11px] sm:text-xs font-semibold text-foreground">
                {selectedNode.name}
              </p>
              <p className="shrink-0 text-[10px] sm:text-[11px] tabular-nums text-muted-foreground">
                {selectedNode.size ?? "-"}
                {selectedNode.modified ? ` · ${selectedNode.modified}` : ""}
              </p>
            </>
          ) : (
            <p className="text-[11px] sm:text-xs text-muted-foreground">Select a file or folder</p>
          )}
        </div>
      </div>
    );
  }
);
TreeTable.displayName = "TreeTable";

export default TreeTable;
