"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable } from "../lib/bff-shared";

export interface ReactionButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Reaction choices, usually emoji. */
  reactions?: readonly string[];
  /** Selected reaction, or null for none. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Label of the unselected trigger. */
  label?: string;
}

/** Press to react with the last choice, or open the tray to pick one. */
const ReactionButton = React.forwardRef<HTMLDivElement, ReactionButtonProps>(
  ({ reactions = ["👍", "❤️", "😂", "🎉"], value, defaultValue = null, onValueChange, label = "React", className, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [v, setV] = useControllable<string | null>(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    return (
      <div ref={root} className={cn("relative inline-block", className)} onKeyDown={(e) => e.key === "Escape" && close()} {...props}>
        {open && (
          <div role="menu" aria-label="Choose a reaction" className="absolute bottom-full left-0 z-20 mb-2 flex gap-1 rounded-full border border-border bg-popover p-1 shadow-lg">
            {reactions.map((r) => (
              <button
                key={r}
                type="button"
                role="menuitem"
                aria-label={`React ${r}`}
                onClick={() => {
                  setV(r);
                  setOpen(false);
                }}
                className="grid h-11 w-11 place-items-center rounded-full text-xl transition-transform hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
              >
                {r}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            v ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-muted"
          )}
        >
          {v ?? label}
        </button>
      </div>
    );
  }
);
ReactionButton.displayName = "ReactionButton";
export { ReactionButton };
