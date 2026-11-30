"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface CanvasTool {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Single key shown in the tooltip and set as aria-keyshortcuts. The app wires the key itself. */
  shortcut?: string;
  disabled?: boolean;
}

export interface CanvasToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tools: readonly CanvasTool[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  orientation?: "horizontal" | "vertical";
}

/** Tool palette for a canvas. A toolbar with one pressed tool; arrow keys move focus, Enter or Space picks. */
const CanvasToolbar = React.forwardRef<HTMLDivElement, CanvasToolbarProps>(({ tools, value, defaultValue, onValueChange, orientation = "vertical", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? tools[0]?.id);
  const v = value ?? inner;
  const onKeyDown = useRovingKeys({ vertical: orientation === "vertical" });
  const hasSel = tools.some((t) => t.id === v && !t.disabled);
  return (
    <div ref={ref} role="toolbar" aria-label="Canvas tools" aria-orientation={orientation} onKeyDown={onKeyDown} className={cn("inline-flex gap-1 rounded-2xl border border-border bg-card p-1", orientation === "vertical" ? "flex-col" : "flex-row", className)} {...props}>
      {tools.map((t, i) => {
        const on = t.id === v;
        return (
          <button key={t.id} type="button" aria-label={t.label} aria-pressed={on} aria-keyshortcuts={t.shortcut} title={t.shortcut ? `${t.label} (${t.shortcut})` : t.label} disabled={t.disabled} data-roving tabIndex={on || (!hasSel && i === 0) ? 0 : -1}
            onClick={() => { if (value === undefined) setInner(t.id); onValueChange?.(t.id); }}
            className={cn("flex size-10 cursor-pointer items-center justify-center rounded-xl text-lg transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <span aria-hidden>{t.icon}</span>
          </button>
        );
      })}
    </div>
  );
});
CanvasToolbar.displayName = "CanvasToolbar";

export { CanvasToolbar };
