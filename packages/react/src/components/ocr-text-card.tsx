"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OcrTextCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Recognised text. */
  text: string;
  /** Confidence 0 to 100. */
  confidence: number;
  /** Language name. */
  language?: string;
  /** Characters shown before Show more. */
  previewChars?: number;
  onCopyText?: (text: string) => void;
}

const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A preview of text read from a scan. A confidence line in words (Good, Fair, Check the scan) with the percent, the text in a mono block cut to a length, Show more, and Copy that says Copied for a moment. Low confidence adds a mark and a hint. */
const OcrTextCard = React.forwardRef<HTMLDivElement, OcrTextCardProps>(({ text, confidence, language, previewChars = 160, onCopyText, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false), [copied, setCopied] = React.useState(false), long = text.length > previewChars;
  const word = confidence >= 90 ? "Good" : confidence >= 70 ? "Fair" : "Check the scan", low = confidence < 70;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", low ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Recognised text{language ? `, ${language}` : ""}</p><p className="text-xs font-semibold tabular-nums text-foreground">{low && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{word}, {Math.round(confidence)}%</p></div>
      <pre className="mt-2 whitespace-pre-wrap break-words rounded-md bg-muted p-2 font-mono text-xs leading-relaxed text-foreground">{open || !long ? text : `${text.slice(0, previewChars).trimEnd()}...`}</pre>
      {low && <p className="mt-1 text-xs text-muted-foreground">Some words may be wrong. Rescan in better light for a cleaner result.</p>}
      <div className="mt-2 flex gap-2">
        {long && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", F)}>{open ? "Show less" : "Show more"}</button>}
        <button type="button" onClick={() => { setCopied(true); onCopyText?.(text); setTimeout(() => setCopied(false), 1500); }} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", F)}><span aria-live="polite">{copied ? "Copied" : "Copy text"}</span></button>
      </div>
    </div>
  );
});
OcrTextCard.displayName = "OcrTextCard";

export { OcrTextCard };
