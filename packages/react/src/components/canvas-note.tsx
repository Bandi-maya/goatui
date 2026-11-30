"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type NoteTone = "yellow" | "green" | "blue" | "pink" | "gray";
export interface CanvasNoteProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  author?: string;
  tone?: NoteTone;
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  /** Votes shown as dots on the corner. */
  votes?: number;
}

const tones: Record<NoteTone, string> = { yellow: "bg-yellow-200 text-yellow-950", green: "bg-green-200 text-green-950", blue: "bg-sky-200 text-sky-950", pink: "bg-pink-200 text-pink-950", gray: "bg-neutral-200 text-neutral-900" };

/** A note for a board. Press it or hit Enter to edit the text in place, Escape or leaving the box saves, and a tone sets its color. */
const CanvasNote = React.forwardRef<HTMLElement, CanvasNoteProps>(({ author, tone = "yellow", value, defaultValue = "", onValueChange, votes = 0, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const text = value ?? inner;
  const [editing, setEditing] = React.useState(false);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const btn = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => { if (editing) { area.current?.focus(); area.current?.setSelectionRange(text.length, text.length); } }, [editing]);
  const stop = () => { setEditing(false); btn.current?.focus(); };
  const change = (t: string) => { if (value === undefined) setInner(t); onValueChange?.(t); };
  return (
    <article ref={ref} className={cn("relative h-44 w-44 max-w-full self-start rounded-2xl p-3 shadow-sm", tones[tone], className)} {...props}>
      {editing ? <textarea ref={area} aria-label="Note text" value={text} onChange={(e) => change(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={(e) => { if (e.key === "Escape") stop(); }} className="h-[calc(100%-1.25rem)] w-full resize-none bg-transparent text-sm leading-snug focus-visible:outline-none" />
        : <button ref={btn} type="button" aria-label={"Edit note: " + (text || "empty")} onClick={() => setEditing(true)} className="block h-[calc(100%-1.25rem)] w-full overflow-hidden whitespace-pre-wrap break-words rounded-lg text-left text-sm leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{text || <span className="opacity-60">Type something</span>}</button>}
      <p className="absolute bottom-2 left-3 right-3 m-0 flex items-center justify-between text-xs opacity-70"><span className="truncate">{author}</span>{votes > 0 && <span aria-label={votes + " votes"} className="flex gap-0.5">{Array.from({ length: Math.min(votes, 5) }, (_, i) => <span key={i} aria-hidden className="h-2 w-2 rounded-full bg-current" />)}</span>}</p>
    </article>
  );
});
CanvasNote.displayName = "CanvasNote";
export { CanvasNote };
