"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CampfireLevel = "allowed" | "restricted" | "banned";

export interface CampfireBanNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Area name. */
  area: string;
  /** Fire level. */
  level: CampfireLevel;
  /** Text for when the rule ends, for example until 30 Sep. */
  until?: string;
  /** Whether gas stoves are still allowed. */
  stovesAllowed?: boolean;
}

const LV: Record<CampfireLevel, { word: string; cls: string; line: string }> = {
  allowed: { word: "Campfires allowed", cls: "border-success", line: "Use the fire ring and put it out fully." },
  restricted: { word: "Campfires restricted", cls: "border-warning", line: "Only fires in the fire rings are allowed." },
  banned: { word: "Campfire ban in force", cls: "border-destructive", line: "No open fires at all." },
};

/** A campfire ban notice row. The area, a level in words (Campfires allowed, restricted, Campfire ban in force) with a coloured frame, the end date, a stoves line, and a mark that is a flame, a flame with a bar or a crossed flame. The parent supplies the current rule. */
const CampfireBanNoticeRow = React.forwardRef<HTMLDivElement, CampfireBanNoticeRowProps>(({ area, level, until, stovesAllowed = true, className, ...props }, ref) => (
  <div ref={ref} role="note" className={cn("flex w-full max-w-md items-start gap-3 rounded-md border-2 bg-card p-3", LV[level].cls, className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-6 w-6 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2c1 3 5 5 5 9a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z" />{level === "banned" && <path d="M3 17L17 3" />}{level === "restricted" && <path d="M6 17h8" />}</svg>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-foreground">{LV[level].word}{until ? `, ${until}` : ""}</p>
      <p className="text-xs text-muted-foreground">{area}</p>
      <p className="mt-1 text-xs text-foreground">{LV[level].line}</p>
      <p className="text-xs font-semibold text-foreground">{stovesAllowed ? "Gas stoves are allowed" : "Gas stoves are not allowed"}</p>
    </div>
  </div>
));
CampfireBanNoticeRow.displayName = "CampfireBanNoticeRow";

export { CampfireBanNoticeRow };
