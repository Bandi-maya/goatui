"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface TruncateTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Lines to show while collapsed. Default 3. */
  lines?: number;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  moreLabel?: string;
  lessLabel?: string;
}

/** Text clamped to a number of lines with a Show more button. The button shows only when text is cut off. */
export const TruncateText = React.forwardRef<HTMLDivElement, TruncateTextProps>(
  ({ lines = 3, expanded: expandedProp, defaultExpanded = false, onExpandedChange, moreLabel = "Show more", lessLabel = "Show less", className, children, id, ...props }, ref) => {
    const [expanded, setExpanded] = useControllable(expandedProp, defaultExpanded, onExpandedChange);
    const [overflowing, setOverflowing] = React.useState(false);
    const bodyRef = React.useRef<HTMLDivElement>(null);
    const autoId = React.useId();
    const bodyId = id ?? autoId;

    React.useLayoutEffect(() => {
      const el = bodyRef.current;
      if (!el || expanded) return;
      const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
      check();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(check);
      ro.observe(el);
      return () => ro.disconnect();
    }, [expanded, lines, children]);

    const setRefs = (node: HTMLDivElement | null) => {
      (bodyRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    return (
      <div className={cn("text-foreground", className)} {...props}>
        <div
          ref={setRefs}
          id={bodyId}
          data-expanded={expanded}
          className={cn(!expanded && "overflow-hidden")}
          style={expanded ? undefined : { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines }}
        >
          {children}
        </div>
        {(overflowing || expanded) && (
          <button type="button" aria-expanded={expanded} aria-controls={bodyId} onClick={() => setExpanded(!expanded)} className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline-offset-4 hover:underline">
            {expanded ? lessLabel : moreLabel}
          </button>
        )}
      </div>
    );
  }
);
TruncateText.displayName = "TruncateText";
