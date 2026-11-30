"use client";

import * as React from "react";
import { cn } from "./utils";

/** Small on/off switch used inside the legal components. */
export function MiniSwitch({ checked, onChange, label, disabled, describedBy }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean; describedBy?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} aria-describedby={describedBy} disabled={disabled} onClick={() => onChange(!checked)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span className={cn("relative h-6 w-11 rounded-full transition-colors duration-200 motion-reduce:transition-none", checked ? "bg-primary" : "bg-muted")}>
        <span className={cn("absolute top-0.5 left-0.5 size-5 rounded-full bg-background shadow transition-transform duration-200 motion-reduce:transition-none", checked && "translate-x-5")} />
      </span>
    </button>
  );
}

export const primaryBtn = "inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:bg-primary/90 active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export const quietBtn = "inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-5 text-sm font-medium text-foreground transition-transform hover:bg-muted active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export const dangerBtn = "inline-flex min-h-11 items-center justify-center rounded-xl bg-destructive px-5 text-sm font-semibold text-destructive-foreground transition-transform active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
