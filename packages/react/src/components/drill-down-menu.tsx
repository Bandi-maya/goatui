"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface DrillItem {
  id: string;
  label: string;
  children?: readonly DrillItem[];
}

export interface DrillDownMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: readonly DrillItem[];
  /** Called with the chosen leaf and the labels leading to it. */
  onSelect?: (item: DrillItem, path: readonly string[]) => void;
  rootLabel?: string;
}

/** Push-stack menu. Choosing a parent slides in its children; the back chevron slides out. */
const DrillDownMenu = React.forwardRef<HTMLElement, DrillDownMenuProps>(
  ({ items, onSelect, rootLabel = "Menu", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [stack, setStack] = React.useState<readonly DrillItem[]>([]);
    const [dir, setDir] = React.useState(1);
    const level = stack.length ? (stack[stack.length - 1].children ?? []) : items;
    const title = stack.length ? stack[stack.length - 1].label : rootLabel;
    const key = stack.map((s) => s.id).join("/") || "root";

    const push = (it: DrillItem) => {
      if (it.children?.length) {
        setDir(1);
        setStack((s) => [...s, it]);
      } else onSelect?.(it, [...stack.map((s) => s.label), it.label]);
    };
    const pop = () => {
      setDir(-1);
      setStack((s) => s.slice(0, -1));
    };

    return (
      <nav ref={ref} aria-label={title} className={cn("w-64 max-w-full overflow-hidden rounded-md border border-border bg-card", className)} {...props}>
        <div className="flex h-11 items-center gap-1 border-b border-border px-1.5">
          {stack.length > 0 && (
            <button type="button" aria-label="Back" onClick={pop} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
          )}
          <h2 className={cn("truncate text-sm font-semibold text-foreground", !stack.length && "px-2")}>{title}</h2>
        </div>
        <div className="relative">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.ul
              key={key}
              custom={dir}
              initial={reduce ? false : { x: dir * 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: dir * -40, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col p-1"
            >
              {level.map((it) => (
                <li key={it.id}>
                  <button type="button" onClick={() => push(it)} className="flex h-10 w-full items-center justify-between gap-2 rounded-md px-2.5 text-left text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="min-w-0 truncate">{it.label}</span>
                    {it.children?.length ? <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted-foreground" /> : null}
                  </button>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </nav>
    );
  }
);
DrillDownMenu.displayName = "DrillDownMenu";

export { DrillDownMenu };
