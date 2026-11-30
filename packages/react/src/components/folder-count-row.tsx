"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FolderCountRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  name: string;
  items: number;
  /** Subfolder count, optional. */
  folders?: number;
  /** Modified text. */
  modified?: string;
  shared?: boolean;
}

/** A folder row as one button. A folder stroke icon, the name, an item count in words (Empty, 1 item, 12 items), optional subfolders and date, a Shared mark, and a chevron that says it opens. */
const FolderCountRow = React.forwardRef<HTMLButtonElement, FolderCountRowProps>(({ name, items, folders, modified, shared, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} className={cn("flex min-h-14 w-full max-w-md items-center gap-3 rounded-md border-b border-border px-1 py-2 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
    <svg aria-hidden viewBox="0 0 24 20" className="h-7 w-8 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M2 5a1 1 0 011-1h6l2 2h10a1 1 0 011 1v9a1 1 0 01-1 1H3a1 1 0 01-1-1z" /></svg>
    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-foreground">{name}{shared && <span className="ml-2 rounded-md border border-foreground px-1.5 text-xs font-semibold">Shared</span>}</span><span className="block truncate text-xs text-muted-foreground">{items === 0 ? "Empty" : `${items} item${items === 1 ? "" : "s"}`}{folders ? `, ${folders} folder${folders === 1 ? "" : "s"}` : ""}{modified ? `, ${modified}` : ""}</span></span>
    <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg>
  </button>
));
FolderCountRow.displayName = "FolderCountRow";

export { FolderCountRow };
