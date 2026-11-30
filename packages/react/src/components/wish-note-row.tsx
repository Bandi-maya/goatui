"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon } from "../lib/icons";

/** A private note pinned to a wished item: size, colour, anything a buyer should know. */
export interface WishNoteRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSave"> {
  itemName?: string;
  defaultNote?: string;
  visibleTo?: string;
  onSave?: (note: string) => void;
}

export const WishNoteRow = React.forwardRef<HTMLDivElement, WishNoteRowProps>(
  function WishNoteRow(
    {
      className,
      itemName = "Trail running shoes",
      defaultNote = "Size UK 8. Teal only, not the black one.",
      visibleTo = "people viewing your list",
      onSave,
      ...props
    },
    ref
  ) {
    const [note, setNote] = React.useState(defaultNote);
    const [saved, setSaved] = React.useState(true);
    const [editing, setEditing] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning">
          <FileIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{itemName}</p>
          {editing ? (
            <input
              type="text"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setSaved(false);
              }}
              aria-label="Wish note"
              className="mt-1 w-full rounded-md border border-border bg-transparent px-2 py-1 text-xs text-foreground"
            />
          ) : (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{note}</p>
          )}
          <p className="mt-1 text-xs text-muted-foreground">
            Visible to {visibleTo}. {saved ? "Saved." : "Unsaved changes."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (editing) {
              onSave?.(note);
              setSaved(true);
            }
            setEditing(!editing);
          }}
          className="shrink-0 rounded-full border border-border bg-transparent px-2.5 py-1 text-xs text-muted-foreground hover:border-primary/50"
        >
          {editing ? "Save" : "Edit"}
        </button>
      </div>
    );
  }
);

export default WishNoteRow;
