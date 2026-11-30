"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassEmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional icon. A search icon is the default. */
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

/** Empty state on a glass lens with an optional action button. */
export function GlassEmptyState({ title, description, icon, actionLabel, onAction, className, ...props }: GlassEmptyStateProps) {
  return (
    <GlassSurface radius={20} className={cn("px-6 py-8 text-center", className)} {...props}>
      <span aria-hidden="true" className="mx-auto mb-3 grid size-12 place-items-center rounded-full border border-white/25 bg-white/10">
        {icon ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /><path d="M8.5 11h5" /></svg>
        )}
      </span>
      <strong className="block text-base">{title}</strong>
      {description && <p className="mx-auto mt-1 max-w-xs text-sm text-white/65">{description}</p>}
      {actionLabel && (
        <button type="button" onClick={onAction} className={cn("mt-4 min-h-11 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-medium", glassFocus)}>
          {actionLabel}
        </button>
      )}
    </GlassSurface>
  );
}
