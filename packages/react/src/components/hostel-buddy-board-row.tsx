"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BuddyPost {
  id: string;
  /** First name of the traveller. */
  name: string;
  /** Plan text, for example Walking tour of the old town. */
  plan: string;
  /** When text, for example Tomorrow 10:00. */
  when: string;
  /** Whether you have joined at the start. */
  joined?: boolean;
}

export interface HostelBuddyBoardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Posts on the board. */
  posts: BuddyPost[];
  /** Called with the post id and whether it is now joined. */
  onJoinedChange?: (id: string, joined: boolean) => void;
}

/** A travel buddy board row. Posts with a name, a plan and a time, each with a Join button (aria-pressed) that becomes Leave, and a Joined line in words with a mark. Posts are props, nothing is sent. */
const HostelBuddyBoardRow = React.forwardRef<HTMLDivElement, HostelBuddyBoardRowProps>(({ posts, onJoinedChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(posts.map((p) => [p.id, !!p.joined])));
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
    <ul className="flex flex-col gap-2">
      {posts.map((p) => {
        const j = !!on[p.id];
        return (
          <li key={p.id} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3", j ? "border-primary" : "border-border")}>
            <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{p.name}: {p.plan}</p><p className="text-xs text-muted-foreground">{p.when}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{j && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{j ? "Joined" : "Not joined"}</p></div>
            <button type="button" aria-pressed={j} onClick={() => { setOn((o) => ({ ...o, [p.id]: !j })); onJoinedChange?.(p.id, !j); }} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{j ? "Leave" : "Join"}</button>
          </li>
        );
      })}
    </ul>
    </div>
  );
});
HostelBuddyBoardRow.displayName = "HostelBuddyBoardRow";

export { HostelBuddyBoardRow };
