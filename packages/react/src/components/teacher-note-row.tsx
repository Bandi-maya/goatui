"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TeacherNoteItem {
  kind: "keep" | "fix";
  text: string;
}

export interface TeacherNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  teacher: string;
  /** Lesson date text. */
  date: string;
  items: readonly TeacherNoteItem[];
  read?: boolean;
  defaultRead?: boolean;
  onReadChange?: (read: boolean) => void;
}

/** A teacher feedback note row. The teacher and lesson date, a list where each note starts with the words Keep doing (tick) or Work on (arrow), and a Mark as read toggle. Unread notes have a heavy border and say New. */
const TeacherNoteRow = React.forwardRef<HTMLDivElement, TeacherNoteRowProps>(({ teacher, date, items, read, defaultRead = false, onReadChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultRead);
  const r = read ?? inner;
  const flip = () => { if (read === undefined) setInner(!r); onReadChange?.(!r); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", r ? "border-border" : "border-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{teacher}</p>
        <p className="flex items-center gap-2 text-xs tabular-nums text-muted-foreground">{!r && <span className="rounded-md border-2 border-foreground bg-foreground px-1.5 py-0.5 font-semibold text-background">New</span>}{date}</p>
      </div>
      <ul className="mt-2 flex flex-col gap-1.5">
        {items.map((it) => (
          <li key={it.text} className="flex gap-2 text-sm text-foreground">
            <span className={cn("mt-0.5 flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border-2 px-1.5 text-xs font-semibold", it.kind === "keep" ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground")}>
              {it.kind === "keep" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h11M11 5l5 5-5 5" /></svg>}
              {it.kind === "keep" ? "Keep doing" : "Work on"}
            </span>
            <span className="min-w-0 break-words">{it.text}</span>
          </li>
        ))}
      </ul>
      <button type="button" aria-pressed={r} onClick={flip} className="mt-2 min-h-10 w-full rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{r ? "Read, mark as unread" : "Mark as read"}</button>
    </div>
  );
});
TeacherNoteRow.displayName = "TeacherNoteRow";

export { TeacherNoteRow };
