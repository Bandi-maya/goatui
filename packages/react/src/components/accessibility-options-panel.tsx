"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface AccessibilityOptions {
  reduceMotion: boolean;
  highContrast: boolean;
  largerText: boolean;
  underlineLinks: boolean;
}

export interface AccessibilityOptionsPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options?: AccessibilityOptions;
  onChange?: (options: AccessibilityOptions) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const ROWS: { key: keyof AccessibilityOptions; label: string; detail: string }[] = [
  { key: "reduceMotion", label: "Reduce motion", detail: "Calm animations and transitions" },
  { key: "highContrast", label: "High contrast", detail: "Stronger text and border colors" },
  { key: "largerText", label: "Larger text", detail: "Bump the base size up a step" },
  { key: "underlineLinks", label: "Always underline links", detail: "No relying on color alone" },
];

const AccessibilityOptionsPanel = React.forwardRef<HTMLDivElement, AccessibilityOptionsPanelProps>(
  ({ options, onChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [internal, setInternal] = React.useState<AccessibilityOptions>({
      reduceMotion: false,
      highContrast: false,
      largerText: false,
      underlineLinks: false,
    });
    const state = options ?? internal;

    const setKey = (key: keyof AccessibilityOptions, on: boolean) => {
      const next = { ...state, [key]: on };
      setInternal(next);
      onChange?.(next);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <p className="border-b border-border px-4 py-3 text-sm font-semibold tracking-tight">Accessibility</p>
        <ul className="divide-y divide-border">
          {ROWS.map((r) => {
            const on = state[r.key];
            return (
              <li key={r.key} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{r.label}</p>
                  <p className="text-xs text-muted-foreground">{r.detail}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={r.label}
                  onClick={() => setKey(r.key, !on)}
                  className={cn("relative h-5 w-9 shrink-0 rounded-full transition-colors", on ? "bg-primary" : "bg-muted")}
                >
                  <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
                </button>
              </li>
            );
          })}
        </ul>
        <div className={cn("border-t border-border px-4 py-3", state.highContrast && "bg-foreground/[0.03]")}>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Preview</p>
          <motion.p
            layout={!reduce && !state.reduceMotion}
            transition={reduce || state.reduceMotion ? { duration: 0 } : SPRING}
            className="mt-1"
            style={{ fontSize: state.largerText ? 17 : 14 }}
          >
            Settings apply everywhere, including{" "}
            <a
              href="#preview"
              onClick={(e) => e.preventDefault()}
              className={cn("text-primary", state.underlineLinks ? "underline" : "no-underline", state.highContrast ? "font-semibold" : "font-medium")}
            >
              your public pages
            </a>
            .
          </motion.p>
        </div>
      </div>
    );
  }
);
AccessibilityOptionsPanel.displayName = "AccessibilityOptionsPanel";

export { AccessibilityOptionsPanel };
