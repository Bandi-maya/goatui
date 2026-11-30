"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnswerDraftFooterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Characters typed so far. */
  length: number;
  /** Least characters needed to post. */
  minLength?: number;
  maxLength?: number;
  preview?: boolean;
  defaultPreview?: boolean;
  /** Draft save text, for example Draft saved 2 min ago. */
  savedText?: string;
  posting?: boolean;
  onPreviewChange?: (preview: boolean) => void;
  onPost?: () => void;
  onDiscard?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** The footer under an answer editor: save status, a character count that says how many are left or missing, a Preview toggle, Discard and Post answer. Post stays off until the minimum is met and says why. */
const AnswerDraftFooter = React.forwardRef<HTMLDivElement, AnswerDraftFooterProps>(({ length, minLength = 30, maxLength = 3000, preview, defaultPreview = false, savedText, posting = false, onPreviewChange, onPost, onDiscard, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPreview), on = preview ?? inner, hint = React.useId();
  const short = length < minLength, over = length > maxLength, blocked = short || over || posting;
  const note = short ? `${minLength - length} more characters needed` : over ? `${length - maxLength} characters over the limit` : `${maxLength - length} characters left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-xl flex-wrap items-center gap-2 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <div className="min-w-0 flex-1 basis-40">
        <p id={hint} className={cn("text-xs tabular-nums", short || over ? "font-semibold text-foreground" : "text-muted-foreground")}>{(short || over) && <span aria-hidden>! </span>}{note}</p>
        {savedText && <p className="text-xs text-muted-foreground">{savedText}</p>}
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setInner(!on); onPreviewChange?.(!on); }} className={cn("min-h-10 rounded-md border-2 px-3 text-sm font-semibold", on ? "border-foreground bg-foreground text-background" : "border-border text-foreground", focus)}>Preview</button>
      {onDiscard && <button type="button" onClick={onDiscard} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Discard</button>}
      <button type="button" disabled={blocked} aria-describedby={hint} onClick={onPost} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-4 text-sm font-semibold text-background disabled:border-border disabled:bg-muted disabled:text-muted-foreground", focus)}>{posting ? "Posting..." : "Post answer"}</button>
    </div>
  );
});
AnswerDraftFooter.displayName = "AnswerDraftFooter";

export { AnswerDraftFooter };
