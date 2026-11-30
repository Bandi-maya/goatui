"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface PublishChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface DraftPublishCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPublish"> {
  draftLabel?: string;
  savedLabel?: string;
  checklist?: PublishChecklistItem[];
  onPublish?: () => void;
  onEdit?: () => void;
}

const DEFAULT_CHECKLIST: PublishChecklistItem[] = [
  { id: "pc-1", label: "Photos added", done: true },
  { id: "pc-2", label: "Price set", done: true },
  { id: "pc-3", label: "Shipping profile chosen", done: false },
];

const DraftPublishCard = React.forwardRef<HTMLDivElement, DraftPublishCardProps>(
  (
    {
      className,
      draftLabel = "Block-printed table runner",
      savedLabel = "Draft saved 4 minutes ago",
      checklist = DEFAULT_CHECKLIST,
      onPublish,
      onEdit,
      ...props
    },
    ref
  ) => {
    const ready = checklist.every((c) => c.done);
    const done = checklist.filter((c) => c.done).length;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 truncate font-serif text-lg text-foreground">{draftLabel}</h3>
          <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            Draft
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{savedLabel}</p>
        <ul className="mt-2 space-y-1">
          {checklist.map((c) => (
            <li key={c.id} className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full",
                  c.done ? "bg-success/10 text-success" : "border border-border text-transparent"
                )}
              >
                <CheckIcon className="h-2.5 w-2.5" aria-hidden />
              </span>
              <span className={c.done ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex gap-2 border-t border-dashed border-border pt-3">
          <button
            type="button"
            onClick={onEdit}
            className="flex-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Keep editing
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={onPublish}
            className="flex-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {ready ? "Publish listing" : `Publish - ${done}/${checklist.length} ready`}
          </button>
        </div>
      </div>
    );
  }
);
DraftPublishCard.displayName = "DraftPublishCard";

export { DraftPublishCard };
