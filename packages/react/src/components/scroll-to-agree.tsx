"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckBox, FOCUS_RING } from "./check-box";

export interface ScrollToAgreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The text to read. */
  children: React.ReactNode;
  agreed?: boolean;
  defaultAgreed?: boolean;
  onAgreedChange?: (agreed: boolean) => void;
  agreeLabel?: string;
  lockedLabel?: string;
  /** Height of the scroll area in px. Default 150. */
  height?: number;
}

/** The agree checkbox unlocks only after the text is scrolled to the end. */
const ScrollToAgree = React.forwardRef<HTMLDivElement, ScrollToAgreeProps>(
  ({ children, agreed, defaultAgreed = false, onAgreedChange, agreeLabel = "I agree to the terms", lockedLabel = "Read to the end first", height = 150, className, ...props }, ref) => {
    const box = React.useRef<HTMLDivElement>(null);
    const [p, setP] = React.useState(0);
    const [inner, setInner] = React.useState(defaultAgreed);
    const ok = agreed ?? inner;
    const read = p >= 0.98;
    const commit = (v: boolean) => {
      if (agreed === undefined) setInner(v);
      onAgreedChange?.(v);
    };
    const check = React.useCallback(() => {
      const el = box.current;
      if (!el) return;
      const max = el.scrollHeight - el.clientHeight;
      setP(max <= 0 ? 1 : Math.min(1, el.scrollTop / max));
    }, []);
    React.useEffect(check, [check, children]);
    React.useEffect(() => {
      if (!read && ok) commit(false);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [read]);

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col gap-2", className)} {...props}>
        <div className="h-1 overflow-hidden rounded bg-border">
          <div className="h-full bg-primary transition-[width] duration-100" style={{ width: `${p * 100}%` }} />
        </div>
        <div
          ref={box}
          onScroll={check}
          tabIndex={0}
          aria-label="Terms"
          style={{ height }}
          className={cn("overflow-y-auto rounded-lg border border-border bg-card p-3 text-xs leading-relaxed text-muted-foreground", FOCUS_RING)}
        >
          {children}
        </div>
        <button
          type="button"
          role="checkbox"
          aria-checked={ok}
          disabled={!read}
          onClick={() => commit(!ok)}
          className={cn("flex min-h-11 items-center gap-3 rounded-lg px-1 text-left text-sm text-foreground disabled:opacity-40", FOCUS_RING)}
        >
          <CheckBox on={ok} />
          <span>{read ? agreeLabel : lockedLabel}</span>
        </button>
      </div>
    );
  }
);
ScrollToAgree.displayName = "ScrollToAgree";

export { ScrollToAgree };
