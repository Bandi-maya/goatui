"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface CaseFilePaper {
  title: string;
  body: string;
}

export interface CaseFileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  /** Small stamp at the top of the cover. */
  stamp?: string;
  subtitle?: string;
  /** Short tab code on the folder edge. */
  tab?: string;
  /** Up to three papers fan out of the folder. */
  papers: readonly CaseFilePaper[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const FAN = [
  { rot: -7, x: -26, y: -6 },
  { rot: 0, x: 0, y: -16 },
  { rot: 7, x: 26, y: -4 },
];

/** A folder whose cover tips open and fans its papers out. */
const CaseFile = React.forwardRef<HTMLDivElement, CaseFileProps>(
  ({ title, stamp, subtitle, tab, papers, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const p = useSpring(isOpen ? 1 : 0, { stiffness: 130, damping: 15 });
    return (
      <div ref={ref} className={cn("relative h-[250px] w-full max-w-[320px] pt-10 [perspective:900px]", className)} {...props}>
        <div className="absolute inset-x-3 top-2 bottom-8" aria-hidden={!isOpen}>
          {papers.slice(0, 3).map((pp, i) => {
            const f = FAN[i];
            return (
              <div
                key={pp.title}
                className="absolute inset-x-2 bottom-0 top-0 flex flex-col gap-1 rounded-md border border-border bg-card p-3 text-card-foreground shadow"
                style={{ transform: `translate(${(f.x * p).toFixed(1)}px, ${(f.y * p).toFixed(1)}px) rotate(${(f.rot * p).toFixed(2)}deg)`, zIndex: i }}
              >
                <strong className="text-xs">{pp.title}</strong>
                <span className="text-[11px] leading-snug text-muted-foreground">{pp.body}</span>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => {
            if (open === undefined) setInner(!isOpen);
            onOpenChange?.(!isOpen);
          }}
          style={{ transform: `rotateX(${(-58 * p).toFixed(2)}deg)`, transformOrigin: "bottom" }}
          className="absolute inset-x-0 bottom-0 z-10 h-[150px] rounded-xl border border-border bg-secondary p-4 text-left text-secondary-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {tab ? <i className="absolute -top-6 left-4 rounded-t-md border border-b-0 border-border bg-secondary px-3 py-1 text-[10px] font-semibold not-italic">{tab}</i> : null}
          {stamp ? <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{stamp}</span> : null}
          <h3 className="mt-2 text-lg font-bold leading-tight">{title}</h3>
          {subtitle ? <span className="block text-xs text-muted-foreground">{subtitle}</span> : null}
          <span className="mt-3 block text-xs font-semibold text-primary">{isOpen ? "Close file" : "Open file"}</span>
        </button>
      </div>
    );
  }
);
CaseFile.displayName = "CaseFile";

export { CaseFile };
