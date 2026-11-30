"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CardCarouselOption {
  value: string;
  title: string;
  description?: string;
}

export interface CardCarouselSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly CardCarouselOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  "aria-label": string;
}

/** Snap-scrolling cards. The selected card is the value; swipe, tap or use arrow keys. */
const CardCarouselSelect = React.forwardRef<HTMLDivElement, CardCarouselSelectProps>(
  ({ options, value, defaultValue, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value);
    const current = value ?? inner;
    const i = Math.max(0, options.findIndex((o) => o.value === current));
    const strip = React.useRef<HTMLDivElement>(null);
    const go = (k: number) => {
      const o = options[k];
      if (!o) return;
      if (value === undefined) setInner(o.value);
      onValueChange?.(o.value);
      (strip.current?.children[k] as HTMLElement | undefined)?.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
    };
    React.useEffect(() => {
      const el = strip.current?.children[i] as HTMLElement | undefined;
      if (el && strip.current) strip.current.scrollLeft = el.offsetLeft - (strip.current.clientWidth - el.clientWidth) / 2;
      // initial position only
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
      <div
        ref={ref}
        role="radiogroup"
        className={cn("w-full max-w-xs", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(Math.min(options.length - 1, i + 1));
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(Math.max(0, i - 1));
          }
        }}
        {...props}
      >
        <div ref={strip} className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-[90px] py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {options.map((o, k) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={k === i}
              tabIndex={k === i ? 0 : -1}
              onClick={() => go(k)}
              className={cn(
                "min-h-24 w-[140px] shrink-0 snap-center rounded-2xl border px-4 py-3 text-left transition-[transform,background-color,opacity] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                k === i ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-foreground opacity-70"
              )}
            >
              <span className="block text-base font-semibold">{o.title}</span>
              {o.description ? <span className={cn("block text-xs", k === i ? "text-primary-foreground/70" : "text-muted-foreground")}>{o.description}</span> : null}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
CardCarouselSelect.displayName = "CardCarouselSelect";

export { CardCarouselSelect };
