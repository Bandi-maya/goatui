"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FileKind = "pdf" | "image" | "doc" | "sheet" | "slides" | "audio" | "video" | "zip" | "text";

export interface FileTypeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  name: string;
  kind: FileKind;
  /** Size text, for example 2.4 MB. */
  size: string;
  /** Modified text, for example Today. */
  modified?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  onOpen?: () => void;
}

const TAG: Record<FileKind, string> = { pdf: "PDF", image: "IMG", doc: "DOC", sheet: "XLS", slides: "PPT", audio: "AUD", video: "VID", zip: "ZIP", text: "TXT" };
const WORD: Record<FileKind, string> = { pdf: "PDF document", image: "Image", doc: "Document", sheet: "Spreadsheet", slides: "Slides", audio: "Audio", video: "Video", zip: "Archive", text: "Text file" };

/** A file row. A page shaped icon with a three letter type tag, the name, the type in words with size and date, a checkbox, and an Open button. The type is both the tag and the words, so no colour is needed to tell files apart. */
const FileTypeRow = React.forwardRef<HTMLDivElement, FileTypeRowProps>(({ name, kind, size, modified, selected = false, onSelectedChange, onOpen, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", selected && "bg-muted", className)} {...props}>
    {onSelectedChange && <input type="checkbox" aria-label={`Select ${name}`} checked={selected} onChange={(e) => onSelectedChange(e.target.checked)} className="h-5 w-5 shrink-0 rounded-md border-2 border-foreground accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />}
    <span aria-hidden className="relative flex h-11 w-9 shrink-0 items-end justify-center rounded-sm border-2 border-foreground pb-0.5 text-[10px] font-semibold text-foreground"><span className="absolute right-0 top-0 h-2.5 w-2.5 border-b-2 border-l-2 border-foreground bg-card" />{TAG[kind]}</span>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{name}</p><p className="truncate text-xs text-muted-foreground">{WORD[kind]}, {size}{modified ? `, ${modified}` : ""}</p></div>
    {onOpen && <button type="button" aria-label={`Open ${name}`} onClick={onOpen} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Open</button>}
  </div>
));
FileTypeRow.displayName = "FileTypeRow";

export { FileTypeRow };
