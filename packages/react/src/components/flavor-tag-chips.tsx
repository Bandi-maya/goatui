"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FlavorTag { id: string; label: string }
export interface FlavorTagChipsProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  tags: FlavorTag[];
  /** Selected tag ids. */
  value?: string[];
  /** When set the chips are toggle buttons. Without it they are plain tags. */
  onValueChange?: (value: string[]) => void;
  /** Most tags that can be picked. */
  maxSelected?: number;
}

/** Flavor tags. Pick several when onValueChange is given. Selected chips show a check, not only a color. */
export const FlavorTagChips = React.forwardRef<HTMLDivElement, FlavorTagChipsProps>(({ tags, value = [], onValueChange, maxSelected, className, label, ...props }, ref) => {
  const full = maxSelected !== undefined && value.length >= maxSelected;
  const toggle = (id: string) => onValueChange?.(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <div ref={ref} role="group" aria-label={label ?? "Flavors"} className={cn("flex flex-wrap gap-1.5", className)} {...props}>
      {tags.map((t) => {
        const on = value.includes(t.id);
        const cls = cn("box-border inline-flex h-8 items-center rounded-full border px-3 text-xs font-semibold", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-transparent text-foreground");
        if (!onValueChange) return <span key={t.id} className={cls}>{t.label}</span>;
        return <button key={t.id} type="button" aria-pressed={on} disabled={!on && full} onClick={() => toggle(t.id)} className={cn(cls, "appearance-none transition-transform active:scale-95 disabled:opacity-40 hover:bg-muted motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{on && <span aria-hidden className="mr-1">{"\u2713"}</span>}{t.label}</button>;
      })}
    </div>
  );
});
FlavorTagChips.displayName = "FlavorTagChips";
