"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface NightHighlightCardProps extends Base {
  /** Award, for example "Comeback of the night". */
  award: string;
  player: string;
  detail?: string;
}

/** Card for a highlight of the night, such as a comeback or a lucky streak. */
export const NightHighlightCard = React.forwardRef<HTMLDivElement, NightHighlightCardProps>(({ award, player, detail, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? award}</p>
    <p className="m-0 mt-0.5 text-base font-bold text-foreground">{player}</p>
    {detail && <p className="m-0 text-xs text-muted-foreground">{detail}</p>}
  </div>
));
NightHighlightCard.displayName = "NightHighlightCard";
