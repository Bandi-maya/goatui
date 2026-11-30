"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface LiveChatLauncherProps extends React.HTMLAttributes<HTMLDivElement> {
  unread?: number;
  agents?: string[];
  replyTime?: string;
  onStart?: () => void;
}

function ChatBubbleIcon(props: React.SVGAttributes<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

const LiveChatLauncher = React.forwardRef<HTMLDivElement, LiveChatLauncherProps>(
  (
    { className, unread = 1, agents = ["Maya", "Tom", "Priya"], replyTime = "~5 min", onStart, ...props },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const [seen, setSeen] = React.useState(false);

    return (
      <div ref={ref} className={cn("relative inline-block", className)} {...props}>
        {open && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="dialog"
            aria-label="Live chat"
            className="absolute bottom-14 right-0 z-10 w-72 rounded-md border border-border bg-card p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]"
          >
            <h3 className="font-serif text-lg text-foreground">Chat with us</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">We typically reply in {replyTime}.</p>
            <div className="mt-3 flex items-center">
              {agents.map((a, i) => (
                <span
                  key={a}
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-full bg-muted text-xs font-medium text-foreground ring-2 ring-card",
                    i > 0 && "-ml-2"
                  )}
                  title={a}
                >
                  {a.slice(0, 1)}
                </span>
              ))}
              <span className="ml-2 text-[11px] text-muted-foreground">{agents.length} agents online</span>
            </div>
            <button
              type="button"
              onClick={() => onStart?.()}
              className="mt-3 min-h-11 w-full rounded-md bg-primary text-sm text-primary-foreground transition-opacity duration-150 hover:opacity-90"
            >
              Start chat
            </button>
          </motion.div>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Open chat"}
          onClick={() => {
            setOpen((v) => !v);
            setSeen(true);
          }}
          className="relative grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_rgba(16,24,40,0.4)] transition-transform duration-150 hover:scale-105"
        >
          {open ? <XIcon className="h-5 w-5" /> : <ChatBubbleIcon className="h-5 w-5" />}
          {!seen && unread > 0 && !open && (
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] tabular-nums text-primary-foreground">
              {unread}
            </span>
          )}
        </button>
      </div>
    );
  }
);
LiveChatLauncher.displayName = "LiveChatLauncher";

export { LiveChatLauncher };
