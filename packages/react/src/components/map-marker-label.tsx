"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapMarkerLabelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  label: string;
  subtitle?: string;
  /** Number or letter inside the pin. */
  index?: string | number;
  tone?: "default" | "accent" | "danger" | "muted";
  selected?: boolean;
  /** Makes it a button. */
  onSelect?: () => void;
}

const tones = { default: "bg-foreground text-background", accent: "bg-primary text-primary-foreground", danger: "bg-destructive text-white", muted: "bg-muted text-foreground border border-border" } as const;

/** A map pin with a name tag, for drawing over your own map. Its tip sits at the bottom center, so place it with that point on the coordinate. Selected markers grow and lift. */
export function MapMarkerLabel({ label, subtitle, index, tone = "default", selected = false, onSelect, className, ...props }: MapMarkerLabelProps) {
  const inner = (
    <>
      <span className={cn("flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs shadow-md transition-transform motion-reduce:transition-none", tones[tone], selected && "-translate-y-1 scale-105")}>
        {index !== undefined && <span aria-hidden className="flex size-5 items-center justify-center rounded-full bg-background/20 font-semibold tabular-nums">{index}</span>}
        <span className="text-left"><span className="block font-medium leading-tight">{label}</span>{subtitle && <span className="block text-[11px] opacity-80">{subtitle}</span>}</span>
      </span>
      <span aria-hidden className={cn("-mt-1 block size-2.5 rotate-45 rounded-[2px]", tones[tone].split(" ")[0])} />
    </>
  );
  const cls = cn("inline-flex -translate-x-1/2 -translate-y-full flex-col items-center", className);
  if (onSelect) {
    return <button type="button" aria-pressed={selected} onClick={onSelect} className={cn(cls, "relative min-h-11 min-w-11 justify-end focus-visible:outline-2 focus-visible:outline-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
  }
  return <span className={cls} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{inner}</span>;
}
