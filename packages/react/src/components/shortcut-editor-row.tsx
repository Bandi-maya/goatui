"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { RotateCcwIcon } from "../lib/icons";

export interface ShortcutEditorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  action?: string;
  keys?: string[];
  defaultKeys?: string[];
  conflictsWith?: string;
  onChange?: (keys: string[]) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-md border border-border bg-muted px-1.5 text-[11px] font-semibold shadow-sm">
      {children}
    </kbd>
  );
}

const ShortcutEditorRow = React.forwardRef<HTMLDivElement, ShortcutEditorRowProps>(
  ({ action = "Quick search", keys, defaultKeys = ["Ctrl", "K"], conflictsWith, onChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [internal, setInternal] = React.useState(defaultKeys);
    const [recording, setRecording] = React.useState(false);
    const current = keys ?? internal;

    const finish = (next: string[]) => {
      setInternal(next);
      onChange?.(next);
      setRecording(false);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (!recording) return;
      e.preventDefault();
      if (e.key === "Escape") { setRecording(false); return; }
      const parts: string[] = [];
      if (e.ctrlKey || e.metaKey) parts.push("Ctrl");
      if (e.shiftKey) parts.push("Shift");
      if (e.altKey) parts.push("Alt");
      const key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
      if (!["Control", "Shift", "Alt", "Meta"].includes(key)) parts.push(key);
      if (parts.length && !["Control", "Shift", "Alt", "Meta"].includes(key)) finish(parts);
    };

    return (
      <div
        ref={ref}
        tabIndex={recording ? 0 : undefined}
        onKeyDown={onKeyDown}
        className={cn("flex w-full max-w-md items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm outline-none", recording ? "border-primary ring-2 ring-ring/40" : "border-border", className)}
        {...props}
      >
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{action}</p>
          {recording ? (
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-primary"
            >
              Press the new shortcut - Esc cancels
            </motion.p>
          ) : conflictsWith ? (
            <p className="text-xs text-warning">Conflicts with {conflictsWith}</p>
          ) : null}
        </div>
        <span className="flex shrink-0 items-center gap-1" aria-label={`Current shortcut: ${current.join(" plus ")}`}>
          {current.map((k, i) => (
            <React.Fragment key={`${k}-${i}`}>
              {i > 0 ? <span className="text-[11px] text-muted-foreground">+</span> : null}
              <Kbd>{k}</Kbd>
            </React.Fragment>
          ))}
        </span>
        <button
          type="button"
          onClick={() => setRecording((r) => !r)}
          className={cn("shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium", recording ? "bg-muted text-muted-foreground" : "text-primary hover:underline")}
        >
          {recording ? "Cancel" : "Edit"}
        </button>
        <button
          type="button"
          aria-label="Reset shortcut to default"
          onClick={() => finish(defaultKeys)}
          className="shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <RotateCcwIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }
);
ShortcutEditorRow.displayName = "ShortcutEditorRow";

export { ShortcutEditorRow };
