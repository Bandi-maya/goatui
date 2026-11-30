"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NoteLink { id: string; label: string; href: string }
export interface ShowNotesBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Paragraphs of notes. */
  paragraphs: readonly string[];
  links?: readonly NoteLink[];
  /** Paragraphs shown before folding. */
  previewCount?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Episode show notes that fold. The first paragraphs show, the rest and the links appear under Show more, and the button says how much is hidden. */
const ShowNotesBlock = React.forwardRef<HTMLDivElement, ShowNotesBlockProps>(({ paragraphs, links = [], previewCount = 1, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen), on = open ?? inner, id = React.useId();
  const hidden = Math.max(paragraphs.length - previewCount, 0) + (links.length > 0 ? 1 : 0);
  return (
    <div ref={ref} className={cn("w-full max-w-lg rounded-md border border-border bg-card p-4", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">Show notes</h3>
      <div className="mt-2 flex flex-col gap-2 text-sm text-foreground">
        {paragraphs.slice(0, previewCount).map((p, i) => <p key={i}>{p}</p>)}
        <div id={id} hidden={!on} className="flex flex-col gap-2">
          {paragraphs.slice(previewCount).map((p, i) => <p key={i}>{p}</p>)}
          {links.length > 0 && <ul className="list-disc pl-5">{links.map((l) => <li key={l.id}><a href={l.href} className={cn("rounded-[2px] underline underline-offset-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{l.label}</a></li>)}</ul>}
        </div>
      </div>
      {hidden > 0 && <button type="button" aria-expanded={on} aria-controls={id} onClick={() => { setInner(!on); onOpenChange?.(!on); }} className={cn("mt-2 min-h-10 rounded-md text-sm font-medium text-foreground underline underline-offset-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{on ? "Show less" : `Show more (${paragraphs.length - previewCount > 0 ? `${paragraphs.length - previewCount} more ${paragraphs.length - previewCount === 1 ? "paragraph" : "paragraphs"}${links.length ? " and links" : ""}` : "links"})`}</button>}
    </div>
  );
});
ShowNotesBlock.displayName = "ShowNotesBlock";

export { ShowNotesBlock };
