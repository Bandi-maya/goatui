"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface PathSegment {
  id: string;
  label: string;
}

export interface PathBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  segments: PathSegment[];
  onNavigate?: (segment: PathSegment, index: number) => void;
  /** Segments kept visible at the end before the rest fold into "...". */
  maxVisible?: number;
  separator?: React.ReactNode;
  label?: string;
}

/** Breadcrumb path bar for a file tree. The last segment is the current page. Long paths fold the middle into a button that expands them. */
const PathBar = React.forwardRef<HTMLElement, PathBarProps>(
  ({ segments, onNavigate, maxVisible = 4, separator = "/", label = "Path", className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const fold = !open && segments.length > maxVisible;
    const hidden = fold ? segments.length - (maxVisible - 1) : 0;
    const shown = segments.map((s, i) => ({ s, i })).filter(({ i }) => !fold || i === 0 || i >= hidden);
    return (
      <nav ref={ref} aria-label={label} className={cn("text-sm", className)} {...props}>
        <ol className="flex flex-wrap items-center gap-1">
          {shown.map(({ s, i }, k) => {
            const last = i === segments.length - 1;
            return (
              <React.Fragment key={s.id}>
                {k > 0 ? <li aria-hidden className="text-muted-foreground">{separator}</li> : null}
                {fold && i === hidden ? (
                  <>
                    <li><button type="button" aria-label="Show hidden folders" onClick={() => setOpen(true)} className="rounded px-1.5 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">...</button></li>
                    <li aria-hidden className="text-muted-foreground">{separator}</li>
                  </>
                ) : null}
                <li>
                  {last ? <span aria-current="page" className="px-1.5 font-medium text-foreground">{s.label}</span>
                    : <button type="button" onClick={() => onNavigate?.(s, i)} className="rounded px-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{s.label}</button>}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </nav>
    );
  }
);
PathBar.displayName = "PathBar";
export { PathBar };
