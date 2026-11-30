"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Portal } from "./portal";
import { PinIcon } from "../lib/geo";

export interface PinDropSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  open: boolean;
  onConfirm: () => void;
  /** Called for Cancel, Escape and the backdrop. */
  onCancel: () => void;
  /** Resolved address of the dropped pin. */
  address?: string;
  /** Shown while the address is looked up. */
  resolving?: boolean;
  coordinates?: { lat: number; lng: number };
  title?: string;
  confirmLabel?: string;
  /** Extra fields such as a note for the courier. */
  children?: React.ReactNode;
  /** Render in place instead of in document.body. */
  inline?: boolean;
}

/** Bottom sheet that confirms a dropped pin. A modal dialog: focus moves to Confirm, Tab stays inside, Escape cancels, focus goes back when it closes. Disabled Confirm while the address is resolving. */
export function PinDropSheet({ open, onConfirm, onCancel, address, resolving = false, coordinates, title = "Confirm this spot", confirmLabel = "Confirm location", children, inline = false, className, ...props }: PinDropSheetProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const confirmRef = React.useRef<HTMLButtonElement>(null);
  const titleId = React.useId();
  const returnTo = React.useRef<Element | null>(null);

  React.useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement;
    confirmRef.current?.focus();
    return () => { (returnTo.current as HTMLElement | null)?.focus?.(); };
  }, [open]);

  if (!open) return null;
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.stopPropagation(); onCancel(); return; }
    if (e.key !== "Tab" || !ref.current) return;
    const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button:not([disabled]), input, textarea, select, a[href]"));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const sheet = (
    <div className={cn(inline ? "relative" : "fixed inset-0 z-50", "flex items-end justify-center")}>
      <div data-backdrop className={cn("absolute inset-0 bg-black/50")} onClick={onCancel} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown} className={cn("relative w-full max-w-md space-y-4 rounded-t-2xl border border-border bg-card p-5 text-card-foreground shadow-xl", className)} {...props}>
        <div className="flex items-start gap-3">
          <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-primary"><PinIcon width={20} height={20} /></span>
          <div className="min-w-0">
            <h2 id={titleId} className="font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground" aria-live="polite">{resolving ? "Finding the address..." : address ?? "No address found for this spot"}</p>
            {coordinates && <p className="text-xs tabular-nums text-muted-foreground">{coordinates.lat.toFixed(5)}, {coordinates.lng.toFixed(5)}</p>}
          </div>
        </div>
        {children}
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={onCancel} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">Cancel</button>
          <button ref={confirmRef} type="button" onClick={onConfirm} disabled={resolving} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
  return inline ? sheet : <Portal>{sheet}</Portal>;
}
