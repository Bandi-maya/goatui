"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface CoachFeedbackBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  coachName?: string;
  avatarUrl?: string;
  /** The coach's note, e.g. on form or effort. */
  message?: string;
  /** e.g. "2 h ago". */
  when?: string;
}

/** Coach feedback bubble: a coach's note on a workout, chat-style. */
export const CoachFeedbackBubble = React.forwardRef<HTMLDivElement, CoachFeedbackBubbleProps>(function CoachFeedbackBubble(
  { className, coachName, avatarUrl, message, when, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-start gap-2.5", className)} {...props}>
      {avatarUrl ? <img alt="" src={avatarUrl} className="size-8 shrink-0 rounded-full bg-muted object-cover" /> : <InitialsAvatar name={coachName ?? "?"} size={32} />}
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{coachName}</span>
          {when && ` · ${when}`}
        </p>
        <div className="mt-1 rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm leading-relaxed text-foreground">{message}</div>
      </div>
    </div>
  );
});
