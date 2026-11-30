"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChipAttachment { id: string; name: string; kind: "image" | "file" | "audio"; /** Size text, such as 2.4 MB. */ size?: string }
export interface AttachmentChipRowProps extends React.HTMLAttributes<HTMLUListElement> {
  items: readonly ChipAttachment[];
  onRemove?: (id: string) => void;
}

const ICON = { image: <path d="M3 4h14v12H3z M3 14l4-4 3 3 3-3 4 4" />, file: <path d="M5 2h7l4 4v12H5z M12 2v4h4" />, audio: <path d="M3 8v4M7 5v10M11 7v6M15 4v12" /> };
const WORD = { image: "Image", file: "File", audio: "Audio" };

/** Files queued in the composer as a scrolling row of chips. Each chip has a kind icon, a cut name, a size and a remove button. */
const AttachmentChipRow = React.forwardRef<HTMLUListElement, AttachmentChipRowProps>(({ items, onRemove, className, ...props }, ref) => (
  <ul ref={ref} aria-label={`${items.length} ${items.length === 1 ? "attachment" : "attachments"}`} className={cn("flex gap-2 overflow-x-auto p-1", className)} {...props}>
    {items.map((a) => (
      <li key={a.id} className="flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-border bg-card pl-2 pr-1">
        <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">{ICON[a.kind]}</svg>
        <span className="max-w-32"><span className="block truncate text-sm text-foreground"><span className="sr-only">{WORD[a.kind]}: </span>{a.name}</span>{a.size && <span className="block text-[11px] leading-none text-muted-foreground">{a.size}</span>}</span>
        {onRemove && <button type="button" aria-label={`Remove ${a.name}`} onClick={() => onRemove(a.id)} className={cn("flex h-9 w-9 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
      </li>
    ))}
  </ul>
));
AttachmentChipRow.displayName = "AttachmentChipRow";

export { AttachmentChipRow };
