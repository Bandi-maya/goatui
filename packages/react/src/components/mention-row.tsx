"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { AtSignIcon } from "../lib/icons";
import { Button } from "./button";

export interface MentionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  actor?: string;
  actorInitials?: string;
  actorTint?: string;
  handle?: string;
  context?: string;
  quote?: string;
  timeLabel?: string;
  unread?: boolean;
  replyLabel?: string;
  onReply?: () => void;
  onMarkRead?: () => void;
  onOpen?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const MentionRow = React.forwardRef<HTMLDivElement, MentionRowProps>(
  ({
    actor = "Meera Shah",
    actorInitials = "MS",
    actorTint = "hsl(221 83% 53%)",
    handle = "@you",
    context = "in Onboarding copy",
    quote = "Can you review this section before Friday? The tone still feels off.",
    timeLabel = "2h ago",
    unread = true,
    replyLabel = "Reply",
    onReply,
    onMarkRead,
    onOpen,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const [isRead, setIsRead] = React.useState(!unread);

    return (
      <motion.div
        ref={ref}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0 } : SPRING}
        className={cn("w-full max-w-md rounded-2xl border bg-card p-4 shadow-sm", isRead ? "border-border" : "border-primary/40", className)}
        {...props}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-card" style={{ backgroundColor: actorTint }}>
            {actorInitials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm">
              <span className="font-medium">{actor}</span>{" "}
              <span className="text-muted-foreground">mentioned</span>{" "}
              <span className="inline-flex items-center gap-0.5 rounded-md bg-primary/10 px-1 py-0.5 text-[12px] font-semibold text-primary">
                <AtSignIcon className="h-3 w-3" />{handle.replace(/^@/, "")}
              </span>{" "}
              <span className="text-muted-foreground">{context}</span>
            </p>
            <blockquote className="mt-2 rounded-lg border-l-2 border-primary/40 bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              {quote}
            </blockquote>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground">{timeLabel}</span>
              {!isRead ? <span aria-label="Unread" className="h-1.5 w-1.5 rounded-full bg-primary" /> : null}
              <div className="ml-auto flex gap-2">
                {!isRead ? (
                  <button
                    type="button"
                    onClick={() => { setIsRead(true); onMarkRead?.(); }}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    Mark read
                  </button>
                ) : null}
                <Button size="sm" variant="outline" onClick={onReply}>{replyLabel}</Button>
                <Button size="sm" onClick={onOpen}>Open</Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
MentionRow.displayName = "MentionRow";

export { MentionRow };
