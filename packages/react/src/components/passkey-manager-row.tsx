"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, KeyIcon, LaptopIcon, SmartphoneIcon, TrashIcon } from "../lib/icons";
import { Input } from "./input";

export interface PasskeyManagerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  device?: "laptop" | "phone";
  createdLabel?: string;
  lastUsedLabel?: string;
  onRename?: (name: string) => void;
  onRemove?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const PasskeyManagerRow = React.forwardRef<HTMLDivElement, PasskeyManagerRowProps>(
  ({
    name = "MacBook Pro Touch ID",
    device = "laptop",
    createdLabel = "Added Mar 2026",
    lastUsedLabel = "Used 2h ago",
    onRename,
    onRemove,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [editing, setEditing] = React.useState(false);
    const [draft, setDraft] = React.useState(name);
    const [confirmRemove, setConfirmRemove] = React.useState(false);

    const save = () => {
      const trimmed = draft.trim();
      if (trimmed) onRename?.(trimmed);
      setEditing(false);
    };

    return (
      <motion.div
        ref={ref}
        layout={!reduce}
        transition={reduce ? { duration: 0 } : SPRING}
        className={cn("flex w-full max-w-md items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm", className)}
        {...props}
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <KeyIcon className="h-4 w-4" />
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-card bg-muted text-muted-foreground">
            {device === "phone" ? <SmartphoneIcon className="h-2.5 w-2.5" /> : <LaptopIcon className="h-2.5 w-2.5" />}
          </span>
        </span>
        <div className="min-w-0 flex-1">
          {editing ? (
            <span className="flex items-center gap-1.5">
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") save(); if (e.key === "Escape") setEditing(false); }}
                aria-label="Passkey name"
                className="h-7 py-0 text-sm"
                autoFocus
              />
              <button type="button" aria-label="Save name" onClick={save} className="rounded-lg p-1 text-success hover:bg-muted">
                <CheckIcon className="h-3.5 w-3.5" />
              </button>
            </span>
          ) : (
            <button type="button" onClick={() => { setDraft(name); setEditing(true); }} className="block truncate text-sm font-medium hover:underline" title="Rename">
              {name}
            </button>
          )}
          <p className="text-[11px] text-muted-foreground">{createdLabel} - {lastUsedLabel}</p>
        </div>
        {confirmRemove ? (
          <span className="flex shrink-0 items-center gap-1.5">
            <button type="button" onClick={onRemove} className="rounded-lg bg-destructive px-2 py-1 text-xs font-medium text-destructive-foreground">Remove</button>
            <button type="button" onClick={() => setConfirmRemove(false)} className="text-xs font-medium text-muted-foreground hover:text-foreground">Keep</button>
          </span>
        ) : (
          <button type="button" aria-label={`Remove passkey ${name}`} onClick={() => setConfirmRemove(true)} className="shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive">
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </motion.div>
    );
  }
);
PasskeyManagerRow.displayName = "PasskeyManagerRow";

export { PasskeyManagerRow };
