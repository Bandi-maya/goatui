"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronUpIcon } from "../lib/nav-icons";

export interface BackToTopProgressProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Scroll container. Defaults to the window. */
  scrollRef?: React.RefObject<HTMLElement | null>;
  /** Scroll distance in px before the button appears. */
  showAfter?: number;
  /** Ring diameter in px. */
  size?: number;
  /** Controlled progress 0-1, mostly for tests and demos. */
  progress?: number;
}

const isWin = (t: HTMLElement | Window): t is Window => "scrollY" in t;

/** Floating button with a ring that fills as you scroll. Appears after a threshold and scrolls to the top. */
const BackToTopProgress = React.forwardRef<HTMLButtonElement, BackToTopProgressProps>(
  ({ scrollRef, showAfter = 240, size = 44, progress, className, onClick, ...props }, ref) => {
    const [state, setState] = React.useState({ y: 0, p: 0 });

    React.useEffect(() => {
      const target: HTMLElement | Window = scrollRef?.current ?? window;
      const read = () => {
        const el = isWin(target) ? document.documentElement : target;
        const y = isWin(target) ? target.scrollY : target.scrollTop;
        const max = Math.max(el.scrollHeight - el.clientHeight, 1);
        setState({ y, p: Math.min(Math.max(y / max, 0), 1) });
      };
      read();
      target.addEventListener("scroll", read, { passive: true });
      return () => target.removeEventListener("scroll", read);
    }, [scrollRef]);

    const p = progress ?? state.p;
    const visible = progress !== undefined ? true : state.y > showAfter;
    const r = (size - 4) / 2;
    const c = 2 * Math.PI * r;

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Back to top"
        aria-hidden={!visible || undefined}
        tabIndex={visible ? 0 : -1}
        data-visible={visible}
        onClick={(e) => {
          onClick?.(e);
          const target: HTMLElement | Window = scrollRef?.current ?? window;
          target.scrollTo?.({ top: 0, behavior: "smooth" });
        }}
        style={{ width: size, height: size }}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full bg-card text-foreground shadow-md transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
          className
        )}
        {...props}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={2} className="stroke-border" />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={2} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} className="stroke-primary transition-[stroke-dashoffset] duration-150" />
        </svg>
        <ChevronUpIcon className="relative h-4 w-4" />
      </button>
    );
  }
);
BackToTopProgress.displayName = "BackToTopProgress";

export { BackToTopProgress };
