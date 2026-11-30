"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, RotateCcwIcon } from "../lib/icons";
import { Button } from "./button";
import { Input } from "./input";

export interface ResetDefaultsConfirmProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onChange"> {
  affectedAreas?: string[];
  confirmWord?: string;
  onReset?: () => void | Promise<void>;
  onCancel?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_AREAS = ["Appearance and density", "Notification preferences", "Keyboard shortcuts", "Privacy and data sharing"];

const ResetDefaultsConfirm = React.forwardRef<HTMLDivElement, ResetDefaultsConfirmProps>(
  ({ affectedAreas = DEFAULT_AREAS, confirmWord = "RESET", onReset, onCancel, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [typed, setTyped] = React.useState("");
    const [state, setState] = React.useState<"idle" | "busy" | "done">("idle");
    const ready = typed.trim().toUpperCase() === confirmWord.toUpperCase();

    const run = async () => {
      if (!ready || state !== "idle") return;
      setState("busy");
      await onReset?.();
      setState("done");
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <AnimatePresence mode="wait" initial={false}>
          {state === "done" ? (
            <motion.div
              key="done"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="py-4 text-center"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckIcon className="h-5 w-5" />
              </span>
              <p className="mt-3 font-semibold tracking-tight">Back to defaults</p>
              <p className="mt-1 text-sm text-muted-foreground">Everything listed was reset. Your data was not touched.</p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={reduce ? undefined : { opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING}>
              <div className="flex items-center gap-2">
                <RotateCcwIcon className="h-4.5 w-4.5 text-warning" />
                <p className="font-semibold tracking-tight">Reset preferences</p>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">This puts these areas back to their defaults:</p>
              <ul className="mt-2 grid gap-1">
                {affectedAreas.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm">
                    <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/60" />
                    {a}
                  </li>
                ))}
              </ul>
              <label htmlFor="reset-confirm-input" className="mt-4 block text-xs font-medium text-muted-foreground">
                Type {confirmWord} to confirm
              </label>
              <Input
                id="reset-confirm-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={confirmWord}
                autoComplete="off"
                className="mt-1.5 font-mono"
              />
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button variant="destructive" disabled={!ready} loading={state === "busy"} onClick={run}>
                  Reset everything
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);
ResetDefaultsConfirm.displayName = "ResetDefaultsConfirm";

export { ResetDefaultsConfirm };
