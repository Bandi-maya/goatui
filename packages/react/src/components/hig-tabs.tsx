"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FluidCapsuleTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface FluidCapsuleTabsProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onChange"> {
  tabs?: FluidCapsuleTab[];
  defaultValue?: string;
  onChange?: (id: string) => void;
}

const DEMO_TABS: FluidCapsuleTab[] = [
  {
    id: "preview",
    label: "Preview",
    content: (
      <p className="m-0 text-[13px] leading-relaxed text-muted-foreground">
        The capsule springs between tabs and stretches with velocity, like a physical lens sliding on a rail.
      </p>
    ),
  },
  {
    id: "code",
    label: "Code",
    content: (
      <p className="m-0 text-[13px] leading-relaxed text-muted-foreground">
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">transform: translateX(...) scaleX(...)</code> - GPU-only,
        never animating width or left.
      </p>
    ),
  },
  {
    id: "props",
    label: "Props",
    content: (
      <p className="m-0 text-[13px] leading-relaxed text-muted-foreground">
        Arrow keys move between tabs. Home and End jump to the edges, matching platform conventions.
      </p>
    ),
  },
];

/** Tabs whose capsule springs between buttons and stretches with velocity. */
const FluidCapsuleTabs = React.forwardRef<HTMLDivElement, FluidCapsuleTabsProps>(
  ({ tabs = DEMO_TABS, defaultValue, onChange, className, ...props }, ref) => {
    const [active, setActive] = React.useState(defaultValue ?? tabs[0]?.id);
    const [bar, setBar] = React.useState({ x: 0, w: 0, stretch: 0 });
    const list = React.useRef<HTMLDivElement | null>(null);
    const btnRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const idx = Math.max(0, tabs.findIndex((t) => t.id === active));
    const measure = () => {
      const el = btnRefs.current[idx];
      const wrap = list.current;
      if (!el || !wrap) return;
      const r = el.getBoundingClientRect();
      const wr = wrap.getBoundingClientRect();
      setBar((prev) => {
        const x = r.left - wr.left + wrap.scrollLeft;
        const stretch = Math.min(0.35, (Math.abs(x - prev.x) / Math.max(1, wr.width)) * 0.9);
        return { x, w: r.width, stretch };
      });
    };
    React.useLayoutEffect(measure, [idx, tabs.length]);
    React.useEffect(() => {
      const wrap = list.current;
      if (!wrap) return;
      const ro = new ResizeObserver(measure);
      ro.observe(wrap);
      return () => ro.disconnect();
    });
    const pick = (id: string, i: number) => {
      setActive(id);
      onChange?.(id);
      btnRefs.current[i]?.focus();
    };
    const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
      let next = -1;
      if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      if (next >= 0) {
        pick(tabs[next].id, next);
        e.preventDefault();
      }
    };
    return (
      <div ref={ref} className={cn("mx-auto w-full max-w-[380px] min-w-0", className)} {...props}>
        <div
          ref={list}
          role="tablist"
          aria-label="Views"
          onKeyDown={key}
          className="relative flex gap-0.5 overflow-x-auto rounded-[10px] border border-border bg-secondary p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <span
            className="pointer-events-none absolute bottom-1 left-0 top-1 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.28,0.64,1)]"
            style={{ transform: `translateX(${bar.x}px)`, width: bar.w }}
            aria-hidden="true"
          >
            <span
              className="block h-full w-full rounded-md bg-card shadow-[0_2px_8px_rgba(23,35,53,0.12),0_0_0_1px_hsl(var(--border))] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.28,0.64,1)]"
              style={{ transform: `scaleX(${1 + bar.stretch})` }}
            />
          </span>
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              role="tab"
              aria-selected={t.id === active}
              tabIndex={t.id === active ? 0 : -1}
              className={cn(
                "relative z-[1] min-h-9 min-w-0 flex-1 whitespace-nowrap rounded-md bg-transparent px-3.5 py-2 text-[13px] font-medium transition-[color,transform] duration-200 hover:text-foreground active:scale-[0.96] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                t.id === active ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
              onClick={() => pick(t.id, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tabs.map((t) => (
          <div key={t.id} role="tabpanel" hidden={t.id !== active} className="animate-[goat-hta-in_0.35s_cubic-bezier(0.23,1,0.32,1)_both] px-1.5 pb-0.5 pt-3.5 motion-reduce:animate-none">
            {t.content}
          </div>
        ))}
      </div>
    );
  }
);
FluidCapsuleTabs.displayName = "FluidCapsuleTabs";

export { FluidCapsuleTabs };
