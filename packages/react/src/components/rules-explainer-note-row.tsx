"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RulesExplainerNoteRowProps extends Base {
  /** Rule topic, for example "Trading". */
  topic: string;
  note: string;
  /** Page reference text, for example "Rulebook p. 6". */
  source?: string;
}

/** Rules explainer note with an optional rulebook page. */
export const RulesExplainerNoteRow = React.forwardRef<HTMLDivElement, RulesExplainerNoteRowProps>(({ topic, note, source, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <p className="m-0 text-sm font-semibold text-foreground">{label ?? topic}</p>
    <p className="m-0 mt-0.5 break-words text-sm text-foreground">{note}</p>
    {source && <p className="m-0 mt-1 text-xs text-muted-foreground">{source}</p>}
  </div>
));
RulesExplainerNoteRow.displayName = "RulesExplainerNoteRow";
