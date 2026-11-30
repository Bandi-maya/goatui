"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HouseRulesNoteCardProps extends Base {
  title?: string;
  rules: string[];
  onEdit?: () => void;
}

/** Numbered house rules note. */
export const HouseRulesNoteCard = React.forwardRef<HTMLDivElement, HouseRulesNoteCardProps>(({ title = "House rules", rules, onEdit, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-center justify-between gap-2"><p className="m-0 text-sm font-bold text-foreground">{label ?? title}</p>{onEdit && <button type="button" onClick={onEdit} aria-label={`Edit ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}</div>
    <ol className="m-0 mt-2 grid list-decimal gap-1 pl-5 text-sm text-foreground">{rules.map((r) => <li key={r}>{r}</li>)}</ol>
  </div>
));
HouseRulesNoteCard.displayName = "HouseRulesNoteCard";
