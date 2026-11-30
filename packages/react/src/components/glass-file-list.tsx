"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus, selectionLens, useActiveRect } from "./glass-surface";

export interface GlassFile { id: string; name: string; size?: string }

export interface GlassFileListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "defaultValue" | "onSelect"> {
  files: readonly GlassFile[];
  selectedId?: string | null;
  defaultSelectedId?: string | null;
  onSelectedChange?: (id: string) => void;
  /** Accessible name. Default "Files". */
  label?: string;
}

/** File list on a glass lens. A selection lens slides to the chosen row. Rows are toggle buttons. */
export function GlassFileList({ files, selectedId, defaultSelectedId = null, onSelectedChange, label = "Files", className, ...props }: GlassFileListProps) {
  const [sel, setSel] = useControllable<string | null>(selectedId, defaultSelectedId, (v) => v && onSelectedChange?.(v));
  const ref = React.useRef<HTMLDivElement>(null);
  const ind = useActiveRect(ref, "[aria-pressed='true']", sel);
  const extra = React.useMemo(() => selectionLens(ind), [ind]);
  return (
    <GlassSurface radius={16} extraDraw={extra} className={cn("p-1.5", className)}>
      <div ref={ref}>
        <ul aria-label={label} className="m-0 list-none p-0" {...props}>
          {files.map((f) => (
            <li key={f.id}>
              <button type="button" aria-pressed={f.id === sel} onClick={() => setSel(f.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-full px-3 text-left text-sm", glassFocus)}>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 shrink-0 text-white/70"><path d="M5 2.5h6l4 4V16a1.5 1.5 0 0 1-1.5 1.5h-8.5A1.5 1.5 0 0 1 3.5 16V4A1.5 1.5 0 0 1 5 2.5Z" /><path d="M11 2.5v4h4" /></svg>
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                {f.size && <span className="text-xs text-white/60">{f.size}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </GlassSurface>
  );
}
