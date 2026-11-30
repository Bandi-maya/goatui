"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { FolderIcon, FileIcon, ChevronRightIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface TreeFileNode {
  name: string;
  size: string;
  kind: "folder" | "file";
  children?: TreeFileNode[];
}

export interface TreeFileTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  nodes?: TreeFileNode[];
  /** Names of folders open by default. */
  defaultOpen?: string[];
}

const DEMO_TREE: TreeFileNode[] = [
  {
    name: "components", size: "412 KB", kind: "folder",
    children: [
      { name: "TableFamily.tsx", size: "48 KB", kind: "file" },
      { name: "TableFamily.css", size: "21 KB", kind: "file" },
      { name: "ButtonFamily.tsx", size: "36 KB", kind: "file" },
    ],
  },
  {
    name: "app", size: "88 KB", kind: "folder",
    children: [
      { name: "layout.tsx", size: "2 KB", kind: "file" },
      { name: "page.tsx", size: "6 KB", kind: "file" },
    ],
  },
  { name: "package.json", size: "1 KB", kind: "file" },
];

/** File tree as a table: folders disclose their children. */
const TreeFileTable = React.forwardRef<HTMLDivElement, TreeFileTableProps>(
  ({ nodes = DEMO_TREE, defaultOpen = ["components"], className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState<Set<string>>(new Set(defaultOpen));
    const toggle = (n: string) =>
      setOpen((s) => {
        const x = new Set(s);
        if (x.has(n)) x.delete(n);
        else x.add(n);
        return x;
      });
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2.5">Name</th>
              <th className="px-3 py-2.5 text-right">Size</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {nodes.map((n) => {
              const isOpen = open.has(n.name);
              return (
                <React.Fragment key={n.name}>
                  <tr className="transition-colors hover:bg-muted/40">
                    <td className="px-3 py-2.5">
                      <span className="flex items-center gap-1.5">
                        {n.kind === "folder" ? (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={`Toggle ${n.name}`}
                            onClick={() => toggle(n.name)}
                            className={cn("grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
                          >
                            <motion.span animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.15 }}>
                              <ChevronRightIcon size={12} />
                            </motion.span>
                          </button>
                        ) : (
                          <span className="inline-block w-6" />
                        )}
                        <span className={n.kind === "folder" ? "text-primary" : "text-muted-foreground"}>
                          {n.kind === "folder" ? <FolderIcon size={14} /> : <FileIcon size={13} />}
                        </span>
                        <strong className="font-semibold text-foreground">{n.name}</strong>
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-muted-foreground">{n.size}</td>
                  </tr>
                  {isOpen &&
                    n.children?.map((c) => (
                      <tr key={c.name} className="bg-muted/20">
                        <td className="py-2 pl-[52px] pr-3">
                          <span className="flex items-center gap-1.5 text-foreground">
                            <span className="text-muted-foreground"><FileIcon size={13} /></span>
                            {c.name}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">{c.size}</td>
                      </tr>
                    ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
TreeFileTable.displayName = "TreeFileTable";

export { TreeFileTable };
