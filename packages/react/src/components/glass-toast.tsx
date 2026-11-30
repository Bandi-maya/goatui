"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassToastItem { id: string | number; title: string; description?: string }

export interface GlassToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description?: string;
  onDismiss?: () => void;
}

/** One toast on a glass lens. */
export function GlassToast({ title, description, onDismiss, className, ...props }: GlassToastProps) {
  return (
    <GlassSurface radius={16} className={cn("w-full", className)} {...props}>
      <div className="flex items-start gap-3 py-2.5 pl-3.5 pr-1">
        <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-black">
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3"><path d="M3 7.5 6 10.5 11 4.5" /></svg>
        </span>
        <div className="min-w-0 flex-1">
          <strong className="block text-sm">{title}</strong>
          {description && <p className="m-0 text-xs text-white/65">{description}</p>}
        </div>
        {onDismiss && (
          <button type="button" aria-label={"Dismiss " + title} onClick={onDismiss} className={cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus)}>
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="size-3"><path d="M3 3l6 6M9 3 3 9" /></svg>
          </button>
        )}
      </div>
    </GlassSurface>
  );
}

export interface GlassToastStackProps extends React.HTMLAttributes<HTMLDivElement> {
  toasts: readonly GlassToastItem[];
  onDismiss: (id: GlassToastItem["id"]) => void;
}

/** A polite live region that stacks glass toasts. Controlled: you own the list. */
export function GlassToastStack({ toasts, onDismiss, className, ...props }: GlassToastStackProps) {
  return (
    <div role="status" aria-live="polite" className={cn("flex w-full max-w-sm flex-col gap-2", className)} {...props}>
      {toasts.map((t) => (
        <GlassToast key={t.id} title={t.title} description={t.description} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
}
