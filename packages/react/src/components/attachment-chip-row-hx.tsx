"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface MailAttachmentHx { id: string; name: string; /** Size text, for example "2.4 MB". */ size?: string }
export interface AttachmentChipRowPropsHx extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  files: MailAttachmentHx[];
  onOpen?: (id: string) => void;
  onRemove?: (id: string) => void;
}

const ext = (n: string) => (n.includes(".") ? n.split(".").pop()!.slice(0, 4).toUpperCase() : "FILE");

/** Attachment chips with file type, name and size. Open and remove are separate buttons. */
export const AttachmentChipRowHx = React.forwardRef<HTMLUListElement, AttachmentChipRowPropsHx>(({ files, onOpen, onRemove, className, label, ...props }, ref) => (
  <ul ref={ref} aria-label={label ?? "Attachments"} className={cn("m-0 flex list-none flex-wrap gap-2 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {files.map((f) => (
      <li key={f.id} className="box-border flex h-10 max-w-52 items-center gap-2 rounded-lg border border-border bg-card pl-2 pr-1">
        <span aria-hidden className="grid h-6 shrink-0 place-items-center rounded bg-muted px-1 text-[10px] font-bold text-foreground">{ext(f.name)}</span>
        <button type="button" onClick={() => onOpen?.(f.id)} disabled={!onOpen} aria-label={`Open ${f.name}`} className="m-0 min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="block truncate text-xs font-semibold text-foreground">{f.name}</span>{f.size && <span className="block text-[11px] tabular-nums text-muted-foreground">{f.size}</span>}</button>
        {onRemove && <button type="button" onClick={() => onRemove(f.id)} aria-label={`Remove ${f.name}`} className="grid h-7 w-7 shrink-0 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00D7"}</button>}
      </li>
    ))}
  </ul>
));
AttachmentChipRowHx.displayName = "AttachmentChipRowHx";
