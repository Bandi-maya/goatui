"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SNAP, headBase, useIds, useSingleOpen, useT, KitIcon, type KitIconName, type SingleOpenProps } from "../lib/accordion-kit";

export interface FileEntry {
  name: string;
  size: string;
  icon?: Extract<KitIconName, "file" | "image" | "chart" | "box">;
}

export interface FileFolder {
  value: string;
  name: string;
  /** Folder total, for example "12.4 MB". */
  size: string;
  files: readonly FileEntry[];
}

export interface FilesAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, SingleOpenProps {
  folders: readonly FileFolder[];
  /** Called when a file row is pressed. */
  onFileSelect?: (file: FileEntry, folder: FileFolder) => void;
}

/** A file-browser accordion. Folders open with a spring and sizes use tabular mono numerals. */
const FilesAccordion = React.forwardRef<HTMLDivElement, FilesAccordionProps>(
  ({ folders, value, defaultValue, onValueChange, onFileSelect, className, ...props }, ref) => {
    const d = useSingleOpen({ value, defaultValue, onValueChange });
    const ids = useIds();
    const t = useT();
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
        {folders.map((f) => {
          const open = d.isOpen(f.value);
          return (
            <div key={f.value} className="border-b border-border last:border-b-0">
              <h3>
                <button type="button" id={ids.h(f.value)} aria-expanded={open} aria-controls={ids.p(f.value)} onClick={() => d.toggle(f.value)} className={cn(headBase, "px-3")}>
                  <motion.span animate={{ rotate: open ? 0 : -90 }} transition={t(SPRING_SNAP)} className="text-muted-foreground">
                    <KitIcon name="chevron" size={12} />
                  </motion.span>
                  <KitIcon name="folder" size={15} className="text-primary" />
                  <span className="flex-1">{f.name}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{f.size}</span>
                </button>
              </h3>
              <Reveal open={open} id={ids.p(f.value)} labelledBy={ids.h(f.value)}>
                <ul className="pb-2">
                  {f.files.map((file) => (
                    <li key={file.name}>
                      <button type="button" onClick={() => onFileSelect?.(file, f)} className="flex min-h-11 w-full items-center gap-2 pl-10 pr-3 text-left text-sm text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                        <KitIcon name={file.icon ?? "file"} size={14} />
                        <span className="flex-1 text-foreground">{file.name}</span>
                        <span className="font-mono text-xs tabular-nums">{file.size}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          );
        })}
      </div>
    );
  }
);
FilesAccordion.displayName = "FilesAccordion";

export { FilesAccordion };
