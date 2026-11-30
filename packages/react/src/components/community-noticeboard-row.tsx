"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Notice {
  title: string;
  detail: string;
}

/** What is pinned on the branch noticeboard this week. */
export interface CommunityNoticeboardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  notices?: Notice[];
  pinNote?: string;
}

const DEFAULT_NOTICES: Notice[] = [
  { title: "Chess club", detail: "Tuesdays 5 PM, all boards provided" },
  { title: "Knit and natter", detail: "Fridays 2 PM, bring your own needles" },
  { title: "French conversation", detail: "First Saturday of the month, 11 AM" },
];

export const CommunityNoticeboardRow = React.forwardRef<HTMLDivElement, CommunityNoticeboardRowProps>(
  function CommunityNoticeboardRow(
    {
      className,
      notices = DEFAULT_NOTICES,
      pinNote = "Pin your own notice free for two weeks; ask at the desk for pins.",
      ...props
    },
    ref
  ) {
    const [opened, setOpened] = React.useState<string | null>(null);
    const current = notices.find((notice) => notice.title === opened) ?? null;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">The noticeboard</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {notices.map((notice) => (
            <button
              key={notice.title}
              type="button"
              aria-pressed={opened === notice.title}
              onClick={() => setOpened(notice.title)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                opened === notice.title ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {notice.title}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? `${current.title}: ${current.detail}. ${pinNote}` : `Pinned this week. ${pinNote}`}
        </p>
      </div>
    );
  }
);

export default CommunityNoticeboardRow;
