"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type Presence = "online" | "away" | "offline";
export interface ThreadHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  presence?: Presence;
  /** Extra line, such as Last seen 14:20 or a member list. */
  detail?: string;
  initials?: string;
  onBack?: () => void;
  /** Action buttons on the right. */
  actions?: React.ReactNode;
}

const WORD: Record<Presence, string> = { online: "Online", away: "Away", offline: "Offline" };

/** The top of a chat. Back chevron, avatar, name and presence. Presence is a filled dot for online, a half dot for away and a hollow dot for offline, always with the word. */
const ThreadHeader = React.forwardRef<HTMLElement, ThreadHeaderProps>(({ name, presence = "offline", detail, initials, onBack, actions, className, ...props }, ref) => {
  const ini = initials ?? name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <header ref={ref} className={cn("flex items-center gap-2 border-b border-border bg-card px-2 py-2", className)} {...props}>
      {onBack && <button type="button" aria-label="Back to conversations" onClick={onBack} className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12.5 4L6.5 10l6 6" /></svg></button>}
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-sm font-semibold text-foreground">{ini}</span>
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold text-foreground">{name}</h2>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <svg viewBox="0 0 10 10" aria-hidden className="h-2.5 w-2.5 shrink-0 text-foreground"><circle cx="5" cy="5" r="3.6" fill={presence === "online" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" />{presence === "away" && <path d="M5 1.4a3.6 3.6 0 000 7.2z" fill="currentColor" />}</svg>
          <span>{WORD[presence]}{detail ? `, ${detail}` : ""}</span>
        </p>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
    </header>
  );
});
ThreadHeader.displayName = "ThreadHeader";

export { ThreadHeader };
