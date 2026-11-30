"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, focusRing, useControllable } from "../lib/media-utils";

export interface EditorTool {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface ImageEditorToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  tools: readonly EditorTool[];
  tool?: string;
  defaultTool?: string;
  onToolChange?: (id: string) => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  /** Left-right arrow keys move between tools. */
  orientation?: "horizontal" | "vertical";
}

/** An editor toolbar: pick one tool, undo and redo. Arrow keys move between tools. */
const ImageEditorToolbar = React.forwardRef<HTMLDivElement, ImageEditorToolbarProps>(
  ({ tools, tool, defaultTool, onToolChange, canUndo = false, canRedo = false, onUndo, onRedo, orientation = "horizontal", className, ...props }, ref) => {
    const [active, setActive] = useControllable(tool, defaultTool ?? tools[0]?.id ?? "", onToolChange);
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const onKey = (e: React.KeyboardEvent, i: number) => {
      const next = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
      const prev = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
      let j = -1;
      if (e.key === next) j = (i + 1) % tools.length;
      if (e.key === prev) j = (i - 1 + tools.length) % tools.length;
      if (j >= 0) {
        e.preventDefault();
        setActive(tools[j].id);
        refs.current[j]?.focus();
      }
    };
    return (
      <div ref={ref} role="toolbar" aria-label="Image editor" aria-orientation={orientation} className={cn("inline-flex items-center gap-1 rounded-2xl border border-border bg-card p-1.5 text-card-foreground shadow-md", orientation === "vertical" && "flex-col", className)} {...props}>
        <div role="radiogroup" aria-label="Tools" className={cn("flex gap-1", orientation === "vertical" && "flex-col")}>
          {tools.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={t.id === active}
              aria-label={t.label}
              title={t.label}
              tabIndex={t.id === active ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn("grid size-11 place-items-center rounded-xl transition-[background-color,color,transform] active:scale-[0.94]", focusRing, t.id === active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}
            >
              {t.icon}
            </button>
          ))}
        </div>
        <span aria-hidden="true" className={cn("bg-border", orientation === "vertical" ? "my-1 h-px w-8" : "mx-1 h-6 w-px")} />
        <IconButton icon="undo" label="Undo" disabled={!canUndo} onClick={onUndo} />
        <IconButton icon="redo" label="Redo" disabled={!canRedo} onClick={onRedo} />
      </div>
    );
  }
);
ImageEditorToolbar.displayName = "ImageEditorToolbar";

export { ImageEditorToolbar };
