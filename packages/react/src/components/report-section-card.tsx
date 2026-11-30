"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReportSectionCardProps extends Omit<LoaderBaseProps, "title"> {
  title: string;
  /** Short caption under the title. */
  description?: string;
  /** Shows the drag handle. Pass the dnd-kit or HTML5 listeners through handleProps. */
  draggable?: boolean;
  handleProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  dragging?: boolean;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove?: () => void;
}

/** Report section with a drag handle plus keyboard move up and down buttons. */
export const ReportSectionCard = React.forwardRef<HTMLDivElement, ReportSectionCardProps>(({ title, description, draggable = true, handleProps, dragging, onMoveUp, onMoveDown, onRemove, children, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full gap-3 rounded-xl border bg-card p-3 transition-shadow", dragging ? "border-primary shadow-lg" : "border-border", className)} {...props}>
    <div className="flex items-center gap-2">
      {draggable && <button type="button" aria-label={`Drag ${title}`} {...handleProps} className={cn("grid size-7 shrink-0 cursor-grab appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing", handleProps?.className)}><span aria-hidden="true" className="text-base leading-none">⋮⋮</span></button>}
      <div className="grid min-w-0 flex-1"><h3 className="m-0 truncate text-sm font-semibold text-foreground">{title}</h3>{description && <p className="m-0 truncate text-xs text-muted-foreground">{description}</p>}</div>
      {onMoveUp && <button type="button" aria-label={`Move ${title} up`} onClick={onMoveUp} className="size-7 appearance-none rounded-md border border-border bg-transparent p-0 text-xs text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden="true">↑</span></button>}
      {onMoveDown && <button type="button" aria-label={`Move ${title} down`} onClick={onMoveDown} className="size-7 appearance-none rounded-md border border-border bg-transparent p-0 text-xs text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden="true">↓</span></button>}
      {onRemove && <button type="button" aria-label={`Remove ${title}`} onClick={onRemove} className="size-7 appearance-none rounded-md border-0 bg-transparent p-0 text-destructive hover:bg-destructive/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden="true">✕</span></button>}
    </div>
    {children}
  </section>
));
ReportSectionCard.displayName = "ReportSectionCard";
