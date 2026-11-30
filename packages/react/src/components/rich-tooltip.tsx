"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RichTooltipProps {
  trigger: React.ReactNode;
  title?: string;
  /** Rich body: any node, not just text. */
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  openDelay?: number;
  className?: string;
}

const POS: Record<string, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
};

const RichTooltip = React.forwardRef<HTMLDivElement, RichTooltipProps>(
  ({ trigger, title, content, side = "top", openDelay = 150, className }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    const open = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setIsOpen(true), openDelay);
    };
    const close = () => {
      if (timer.current) clearTimeout(timer.current);
      setIsOpen(false);
    };

    return (
      <div
        ref={ref}
        className="relative inline-block"
        onMouseEnter={open}
        onMouseLeave={close}
        onFocus={open}
        onBlur={close}
      >
        <span className="cursor-help text-sm text-foreground underline decoration-dotted underline-offset-4">
          {trigger}
        </span>
        {isOpen ? (
          <div
            role="tooltip"
            className={cn(
              "absolute z-50 w-64 rounded-lg border border-border bg-popover p-3 text-sm text-popover-foreground shadow-xl",
              POS[side],
              className,
            )}
          >
            {title ? <p className="mb-1 text-xs font-semibold">{title}</p> : null}
            <div className="text-xs text-muted-foreground">{content}</div>
          </div>
        ) : null}
      </div>
    );
  },
);
RichTooltip.displayName = "RichTooltip";
export { RichTooltip };
