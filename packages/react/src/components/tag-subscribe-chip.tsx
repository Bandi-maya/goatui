"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TagSubscribeChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue"> {
  tag: string;
  /** People following the tag. */
  followers?: number;
  subscribed?: boolean;
  defaultSubscribed?: boolean;
  onSubscribedChange?: (subscribed: boolean) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A tag chip that is also a toggle. Subscribed shows a tick and the word Following, otherwise a plus and Follow. */
const TagSubscribeChip = React.forwardRef<HTMLButtonElement, TagSubscribeChipProps>(({ tag, followers, subscribed, defaultSubscribed = false, onSubscribedChange, className, type = "button", ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSubscribed), on = subscribed ?? inner;
  return (
    <button ref={ref} type={type} aria-pressed={on} aria-label={`${on ? "Following" : "Follow"} tag ${tag}`} onClick={() => { setInner(!on); onSubscribedChange?.(!on); }} className={cn("inline-flex min-h-9 items-center gap-2 rounded-md border-2 px-2.5 py-1 text-sm active:scale-[0.97]", on ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground hover:border-foreground", focus, className)} {...props}>
      <span className="font-semibold">{tag}</span>
      {followers !== undefined && <span className={cn("text-xs tabular-nums", on ? "text-background" : "text-muted-foreground")}>{followers}</span>}
      <span aria-hidden className="flex items-center gap-1 text-xs"><svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{on ? <path d="M4 10.5l4 4 8-9" /> : <path d="M10 4v12M4 10h12" />}</svg>{on ? "Following" : "Follow"}</span>
    </button>
  );
});
TagSubscribeChip.displayName = "TagSubscribeChip";

export { TagSubscribeChip };
