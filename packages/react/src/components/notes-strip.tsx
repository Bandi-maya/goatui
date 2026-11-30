"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LessonNote {
  id: string;
  /** Video timestamp label, e.g. "04:12". */
  at?: string;
  text: string;
}

export interface NotesStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  "aria-label": string;
  title?: string;
  notes: LessonNote[];
  /** Called with the new note text when the composer submits. */
  onAdd?: (text: string) => void;
  onSeek?: (note: LessonNote) => void;
  placeholder?: string;
}

/** Note-taking side strip: timestamped notes with a small composer. */
const NotesStrip = React.forwardRef<HTMLElement, NotesStripProps>(
  ({ className, "aria-label": ariaLabel, title = "Notes", notes, onAdd, onSeek, placeholder = "Add a note...", ...props }, ref) => {
    const [draft, setDraft] = React.useState("");
    const uid = React.useId();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card">
            <h2 className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
            {notes.length === 0 ? (
              <p className="px-4 py-4 text-sm text-muted-foreground">No notes yet. Timestamped notes appear here.</p>
            ) : (
              <ul aria-label="Saved notes" className="max-h-64 space-y-1 overflow-y-auto px-2 py-2">
                {notes.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => onSeek?.(n)}
                      className="flex min-h-9 w-full items-start gap-2 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {n.at && <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">{n.at}</span>}
                      <span className="min-w-0 flex-1 text-sm text-foreground">{n.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {onAdd && (
              <form
                className="flex gap-2 border-t border-border p-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = draft.trim();
                  if (!t) return;
                  onAdd(t);
                  setDraft("");
                }}
              >
                <label htmlFor={uid} className="sr-only">New note</label>
                <input
                  id={uid}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={placeholder}
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Add
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }
);
NotesStrip.displayName = "NotesStrip";

export { NotesStrip };
