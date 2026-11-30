"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FolderIcon, FileIcon, type StatusTone, TONE_BG_MAP, TONE_TEXT_MAP } from "../lib/table-shared";

export type FileKind = "folder" | "image" | "code" | "doc" | "sheet" | "file";

export interface FileManagerEntry {
  name: string;
  kind: FileKind;
  /** Size in MB; 0 renders a dash and no bar. */
  size: number;
  modified: string;
  /** Folder contents shown when the folder opens. */
  children?: FileManagerEntry[];
}

export interface FileManagerTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Root folder path segments for the breadcrumb. */
  path?: string[];
  entries?: FileManagerEntry[];
  onOpenFolder?: (entry: FileManagerEntry, depth: number) => void;
}

const KIND_TONE: Record<FileKind, StatusTone> = {
  folder: "warning",
  image: "success",
  code: "accent",
  doc: "destructive",
  sheet: "accent",
  file: "muted",
};

const DEMO_PATH = ["goatui", "public", "assets"];
const DEMO_ENTRIES: FileManagerEntry[] = [
  {
    name: "brand-assets", kind: "folder", size: 0, modified: "Nov 20",
    children: [
      { name: "logo.svg", kind: "image", size: 0.02, modified: "Nov 20" },
      { name: "social-card.png", kind: "image", size: 1.2, modified: "Nov 21" },
    ],
  },
  { name: "goatui-hero.png", kind: "image", size: 1.8, modified: "Nov 22" },
  { name: "tokens.json", kind: "code", size: 0.04, modified: "Nov 23" },
  { name: "pitch-deck.pdf", kind: "doc", size: 4.6, modified: "Nov 18" },
  { name: "registry.csv", kind: "sheet", size: 0.9, modified: "Nov 24" },
];

/** File listing with breadcrumbs, typed icons and relative size bars. */
const FileManagerTable = React.forwardRef<HTMLDivElement, FileManagerTableProps>(
  ({ path = DEMO_PATH, entries = DEMO_ENTRIES, onOpenFolder, className, ...props }, ref) => {
    const [stack, setStack] = React.useState<FileManagerEntry[][]>([entries]);
    const current = stack[stack.length - 1];
    const crumbs = [...path, ...stack.slice(1).map((lvl) => lvl[0]?.name ?? "")].filter(Boolean);
    const max = Math.max(...current.map((f) => f.size), 0.01);
    const openFolder = (f: FileManagerEntry, depth: number) => {
      if (f.kind !== "folder") return;
      if (f.children) setStack((s) => [...s, f.children!]);
      onOpenFolder?.(f, depth);
    };
    const jumpTo = (i: number) => setStack((s) => s.slice(0, i - path.length + 1));
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card p-3", className)} {...props}>
        <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-[12px] text-muted-foreground">
          {crumbs.map((c, i) => (
            <React.Fragment key={`${c}-${i}`}>
              {i > 0 && <span aria-hidden>/</span>}
              {i === crumbs.length - 1 ? (
                <strong className="text-foreground">{c}</strong>
              ) : i >= path.length ? (
                <button type="button" onClick={() => jumpTo(i)} className="rounded hover:text-foreground hover:underline">
                  {c}
                </button>
              ) : (
                <span>{c}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-2 py-2">Name</th>
              <th className="w-40 px-2 py-2">Size</th>
              <th className="w-20 px-2 py-2">Modified</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {current.map((f) => {
              const tone = KIND_TONE[f.kind];
              return (
                <tr
                  key={f.name}
                  onClick={() => openFolder(f, stack.length)}
                  className={cn("transition-colors hover:bg-muted/40", f.kind === "folder" && "cursor-pointer")}
                >
                  <td className="px-2 py-2">
                    <span className="flex items-center gap-2 text-foreground">
                      <span className={cn("grid size-7 shrink-0 place-items-center rounded-md", TONE_BG_MAP[tone], TONE_TEXT_MAP[tone])}>
                        {f.kind === "folder" ? <FolderIcon size={14} /> : <FileIcon size={13} />}
                      </span>
                      {f.name}
                    </span>
                  </td>
                  <td className="px-2 py-2">
                    {f.size > 0 ? (
                      <span className="flex items-center gap-2">
                        <span className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                          <i className="block h-full rounded-full bg-primary" style={{ width: `${(f.size / max) * 100}%` }} />
                        </span>
                        <span className="text-[12px] tabular-nums text-muted-foreground">{f.size} MB</span>
                      </span>
                    ) : (
                      <span className="text-[12px] text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-[12px] tabular-nums text-muted-foreground">{f.modified}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
FileManagerTable.displayName = "FileManagerTable";

export { FileManagerTable };
