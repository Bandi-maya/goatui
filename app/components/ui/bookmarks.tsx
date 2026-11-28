"use client";

import * as React from "react";
import { clsx } from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

export interface Bookmark {
  id: string;
  title: string;
  site: string;
  tag: string;
}

export interface BookmarksProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: Bookmark[];
  title?: string;
  subtitle?: string;
  onChange?: (items: Bookmark[]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: Bookmark[] = [
  { id: "b1", title: "Slow cooker ragu", site: "kitchen.example", tag: "Food" },
  { id: "b2", title: "Tide tables", site: "coast.example", tag: "Trip" },
  { id: "b3", title: "Packing notes", site: "gear.example", tag: "Trip" },
  { id: "b4", title: "Night train maps", site: "rail.example", tag: "Trip" },
  { id: "b5", title: "Sourdough basics", site: "bake.example", tag: "Food" },
];

const Bookmarks = React.forwardRef<HTMLDivElement, BookmarksProps>(
  ({ className, items = DEFAULT_ITEMS, title = "Saved", subtitle = "Links", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [list, setList] = React.useState(items);
    const [tag, setTag] = React.useState("All");
    const tags = React.useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.tag)))], [items]);
    const rows = tag === "All" ? list : list.filter((i) => i.tag === tag);

    const remove = (id: string) => {
      const next = list.filter((i) => i.id !== id);
      setList(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">{list.length} items</span>
        </div>

        <div role="tablist" className="mt-2 flex gap-4 border-b border-border">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tag === t}
              onClick={() => setTag(t)}
              className={clsx(
                "relative -mb-px pb-2 text-[10px] uppercase tracking-[0.14em] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                tag === t ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {t}
              {tag === t && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" />}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-dashed divide-border">
          <AnimatePresence initial={false}>
            {rows.map((b) => (
              <motion.li
                key={b.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="flex items-center gap-2 overflow-hidden py-2.5"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-base text-foreground">{b.title}</span>
                  <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{b.site}</span>
                </span>
                <motion.button
                  type="button"
                  aria-label={`Remove ${b.title}`}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  onClick={() => remove(b.id)}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={14} />
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
Bookmarks.displayName = "Bookmarks";

export { Bookmarks };
export default Bookmarks;
