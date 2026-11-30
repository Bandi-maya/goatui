"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FieldNoteCardProps extends Base {
  title: string;
  /** Note text. */
  note: string;
  /** Date text passed in. */
  date: string;
  /** Short tags. */
  tags?: string[];
  onEdit?: () => void;
}

/** Field note card with a title, date, note and tags. */
export const FieldNoteCard = React.forwardRef<HTMLDivElement, FieldNoteCardProps>(({ title, note, date, tags, onEdit, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2"><p className="m-0 w-0 min-w-0 flex-1 truncate text-sm font-bold text-foreground">{label ?? title}</p><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span></div>
    <p className="m-0 mt-1 text-sm text-foreground">{note}</p>
    {tags && tags.length > 0 && <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">{tags.map((t) => <li key={t} className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">{t}</li>)}</ul>}
    {onEdit && <button type="button" onClick={onEdit} aria-label={`Edit note: ${title}`} className="mt-2 h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
  </div>
));
FieldNoteCard.displayName = "FieldNoteCard";
