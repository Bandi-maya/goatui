"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface LargeTitleHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Collapsed state. When omitted it follows the scroll position of `scrollRef`. */
  collapsed?: boolean;
  /** Scroll container whose scrollTop drives the collapse. */
  scrollRef?: React.RefObject<HTMLElement | null>;
  /** Scroll distance in px at which the title collapses. */
  collapseAt?: number;
  onBack?: () => void;
  backLabel?: string;
  trailing?: React.ReactNode;
}

/** Navigation header with a large title that shrinks into the bar once the page scrolls. */
const LargeTitleHeader = React.forwardRef<HTMLElement, LargeTitleHeaderProps>(
  ({ title, collapsed, scrollRef, collapseAt = 32, onBack, backLabel = "Back", trailing, className, ...props }, ref) => {
    const [auto, setAuto] = React.useState(false);
    React.useEffect(() => {
      const el = scrollRef?.current;
      if (!el || collapsed !== undefined) return;
      const on = () => setAuto(el.scrollTop >= collapseAt);
      on();
      el.addEventListener("scroll", on, { passive: true });
      return () => el.removeEventListener("scroll", on);
    }, [scrollRef, collapsed, collapseAt]);
    const c = collapsed ?? auto;
    return (
      <header ref={ref} data-collapsed={c} className={cn("border-b bg-background px-4 pt-2 transition-colors motion-reduce:transition-none", c ? "border-border" : "border-transparent", className)} {...props}>
        <div className="flex h-10 items-center gap-2">
          {onBack ? <button type="button" onClick={onBack} aria-label={backLabel} className="grid size-9 place-items-center rounded-full text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden>‹</span></button> : null}
          <p aria-hidden className={cn("flex-1 truncate text-center text-sm font-semibold transition-opacity motion-reduce:transition-none", c ? "opacity-100" : "opacity-0")}>{title}</p>
          <div className="flex min-w-9 justify-end">{trailing}</div>
        </div>
        <h1 className={cn("overflow-hidden text-3xl font-extrabold tracking-tight transition-all duration-200 motion-reduce:transition-none", c ? "max-h-0 opacity-0" : "max-h-16 pb-3 opacity-100")}>{title}</h1>
      </header>
    );
  }
);
LargeTitleHeader.displayName = "LargeTitleHeader";
export { LargeTitleHeader };
