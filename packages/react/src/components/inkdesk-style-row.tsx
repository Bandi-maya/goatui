"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskStyleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Style the client asked for. */
  want: string;
  /** Artists with the styles they do. */
  artists: InkdeskStyleArtist[];
}

export interface InkdeskStyleArtist {
  id: string;
  /** Artist as written. */
  name: string;
  /** Styles the artist lists. */
  styles: string[];
}

/** An artist styles row. Each artist with the styles they list and Does the asked style with a tick or Does not with a cross and a dashed outline, and a line that counts them (2 of 3 artists do Fine line, or No artist does Fine line). Styles are props from the studio, nobody is recommended. */
const InkdeskStyleRow = React.forwardRef<HTMLDivElement, InkdeskStyleRowProps>(({ want, artists, className, ...props }, ref) => {
  const does = (a: InkdeskStyleArtist) => a.styles.some((s) => s.toLowerCase() === want.toLowerCase());
  const k = artists.filter(does).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {artists.map((a) => { const ok = does(a); return (
          <li key={a.id} className={cn("rounded-md border-2 bg-card p-3", ok ? "border-border" : "border-dashed border-border")}>
            <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-foreground">{a.name}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{ok ? `Does ${want}` : `Does not do ${want}`}</span></div>
            <span className="mt-1 block text-xs text-muted-foreground">{a.styles.join(", ")}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{k === 0 ? `No artist does ${want}` : `${k} of ${artists.length} artists do ${want}`}</p>
    </div>
  );
});
InkdeskStyleRow.displayName = "InkdeskStyleRow";

export { InkdeskStyleRow };
