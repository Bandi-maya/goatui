"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChartAnnotationFlagProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Short text, such as "Launch". */
  label: string;
  /** More detail, shown in the title tooltip and read by screen readers. */
  detail?: string;
  tone?: "default" | "accent" | "danger";
  /** Pole height in px. Default 24. */
  poleHeight?: number;
  selected?: boolean;
  /** Makes it a button. */
  onSelect?: () => void;
}

const tone = { default: "bg-foreground text-background", accent: "bg-primary text-primary-foreground", danger: "bg-destructive text-white" } as const;
const pole = { default: "bg-foreground", accent: "bg-primary", danger: "bg-destructive" } as const;

/** Flag on a pole that marks an event on a chart, such as a release or an outage. The pole's foot is at the bottom left, so put that point on the data coordinate. Pass onSelect to make it a button. */
export function ChartAnnotationFlag({ label, detail, tone: t = "default", poleHeight = 24, selected = false, onSelect, className, ...props }: ChartAnnotationFlagProps) {
  const inner = (
    <>
      <span className={cn("rounded-sm px-1.5 py-0.5 text-[11px] font-medium leading-tight", tone[t], selected && "ring-2 ring-ring")}>{label}</span>
      <span aria-hidden className={cn("w-px", pole[t])} style={{ height: poleHeight }} />
      {detail && <span className="sr-only">{detail}</span>}
    </>
  );
  const cls = cn("inline-flex -translate-y-full flex-col items-start", className);
  if (onSelect) return <button type="button" aria-pressed={selected} aria-label={detail ? `${label}: ${detail}` : label} title={detail} onClick={onSelect} className={cn(cls, "min-h-11 min-w-11 focus-visible:outline-2 focus-visible:outline-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
  return <span title={detail} className={cls} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{inner}</span>;
}
