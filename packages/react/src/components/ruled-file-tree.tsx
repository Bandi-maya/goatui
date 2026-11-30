"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon, FileIcon, FolderIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface RuledFileNode { name: string; /** Present for folders. */ children?: RuledFileNode[]; /** Short badge for a file, such as "M" or "new". */ badge?: string }

export interface RuledFileTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  files: RuledFileNode[];
  /** Controlled selected path, such as "src/index.ts". */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (path: string) => void;
  /** Folder paths open on first render. */
  defaultOpen?: string[];
}

/** A compact file tree with a vertical rule per depth, folders sorted first, and a badge slot for change markers. Selecting a file fills its row. */
const RuledFileTree = React.forwardRef<HTMLDivElement, RuledFileTreeProps>(({ files, value, defaultValue = null, onValueChange, defaultOpen = [], className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  const [open, setOpen] = React.useState(() => new Set(defaultOpen));
  const sort = (l: RuledFileNode[]) => [...l].sort((a, b) => Number(!!b.children) - Number(!!a.children) || a.name.localeCompare(b.name));
  const render = (list: RuledFileNode[], base: string, depth: number): React.ReactNode => sort(list).map((f) => {
    const path = base ? base + "/" + f.name : f.name; const dir = !!f.children; const isOpen = open.has(path);
    return (
      <li key={path}>
        <button type="button" aria-expanded={dir ? isOpen : undefined} aria-current={sel === path ? "true" : undefined} onClick={() => (dir ? setOpen((s) => { const n = new Set(s); n.has(path) ? n.delete(path) : n.add(path); return n; }) : setSel(path))} className={cn("flex h-11 w-full items-center gap-2 rounded-full pr-3 text-left font-mono text-[13px] transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", sel === path ? "bg-primary text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")} style={{ paddingLeft: 8 + depth * 14 }}>
          {dir ? <ChevronRightIcon className={cn("h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out", isOpen && "rotate-90")} aria-hidden /> : <span className="w-3.5 shrink-0" />}
          {dir ? <FolderIcon className="h-4 w-4 shrink-0" aria-hidden /> : <FileIcon className="h-4 w-4 shrink-0" aria-hidden />}
          <span className="min-w-0 flex-1 truncate">{f.name}</span>
          {f.badge && <span className="rounded-full border border-current px-1.5 text-[10px] leading-4 opacity-80">{f.badge}</span>}
        </button>
        {dir && isOpen && <ul className="m-0 ml-[1.1rem] list-none border-l border-border p-0" style={{ marginLeft: 8 + depth * 14 + 7 }}>{render(f.children!, path, depth + 1)}</ul>}
      </li>
    );
  });
  return <div ref={ref} className={cn("w-72 max-w-full", className)} {...props}><ul className="m-0 list-none p-0">{render(files, "", 0)}</ul></div>;
});
RuledFileTree.displayName = "RuledFileTree";

export { RuledFileTree };
