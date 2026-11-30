"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon } from "../lib/icons";

export interface SitterContact {
  label: string;
  value: string;
}

/** Who to call, day or night. */
export interface EmergencyContactRowProps extends React.HTMLAttributes<HTMLDivElement> {
  line?: string;
  contacts?: SitterContact[];
}

export const EmergencyContactRow = React.forwardRef<HTMLDivElement, EmergencyContactRowProps>(
  function EmergencyContactRow(
    {
      className,
      line = "answered around the clock, every day",
      contacts = [
        { label: "Your sitter, Bea", value: "07700 900461" },
        { label: "The office", value: "01632 960888" },
      ],
      ...props
    },
    ref
  ) {
    const [shown, setShown] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Emergency contact</p>
          <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
            24/7
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">If anything feels off while we have your pet, {line}.</p>
        <ul className="mt-2 space-y-1">
          {contacts.map((c) => (
            <li key={c.label} className="flex items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground">{c.label}</span>
              <span className="tabular-nums text-foreground">{shown ? c.value : "•••• ••• ••••"}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={shown}
          onClick={() => setShown((v) => !v)}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            shown ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {shown ? <EyeOffIcon className="h-3.5 w-3.5" /> : <EyeIcon className="h-3.5 w-3.5" />}
          {shown ? "Hide numbers" : "Show numbers"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shown
            ? "Save them now; you will hopefully never need them."
            : "Numbers stay hidden until you ask, to keep our team off spam lists."}
        </p>
      </div>
    );
  }
);

export default EmergencyContactRow;
