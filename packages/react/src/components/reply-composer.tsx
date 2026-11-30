"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReplyComposerProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with trimmed text when the user sends. Return a promise to keep the box locked while sending. */
  onSend?: (text: string) => void | Promise<unknown>;
  placeholder?: string;
  /** Quick replies shown as chips. Pressing one fills the box. */
  suggestions?: readonly string[];
  sendLabel?: string;
  disabled?: boolean;
}

/** A message box with a send button and optional quick replies. Enter sends, Shift+Enter adds a line, an empty box cannot send. */
const ReplyComposer = React.forwardRef<HTMLFormElement, ReplyComposerProps>(({ onSend, placeholder = "Write a reply", suggestions = [], sendLabel = "Send", disabled, className, ...props }, ref) => {
  const [text, setText] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const can = text.trim().length > 0 && !sending && !disabled;
  const send = async () => {
    if (!can) return;
    setSending(true);
    try {
      await onSend?.(text.trim());
      setText("");
    } finally {
      setSending(false);
    }
  };
  return (
    <form
      ref={ref}
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
      className={cn("w-full max-w-md rounded-2xl border border-input bg-background p-2 focus-within:ring-2 focus-within:ring-ring", className)}
      {...props}
    >
      {suggestions.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setText(s);
                area.current?.focus();
              }}
              className="min-h-9 rounded-full border border-border bg-card px-3 text-xs text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <textarea
        ref={area}
        rows={2}
        aria-label={placeholder}
        placeholder={placeholder}
        disabled={disabled || sending}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            void send();
          }
        }}
        className="w-full resize-none bg-transparent px-2 py-1 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
      />
      <div className="flex justify-end">
        <button type="submit" disabled={!can} aria-busy={sending || undefined} className="min-h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-40">
          {sendLabel}
        </button>
      </div>
    </form>
  );
});
ReplyComposer.displayName = "ReplyComposer";
export { ReplyComposer };
