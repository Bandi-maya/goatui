"use client";

import * as React from "react";
import { cn, motion, SPRING_SOFT, SPRING_LOOSE, focusRing, useT, KitIcon } from "../lib/accordion-kit";

export interface ChecklistItem {
  id: string;
  title: string;
  done?: boolean;
}

export interface ChecklistAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly ChecklistItem[];
  /** Called with the new item order and done flags after each toggle. */
  onItemsChange?: (items: ChecklistItem[]) => void;
}

/** A strike-through draws across the title and finished items sink to the bottom. */
const ChecklistAccordion = React.forwardRef<HTMLDivElement, ChecklistAccordionProps>(({ items, onItemsChange, className, ...props }, ref) => {
  const [list, setList] = React.useState<ChecklistItem[]>([...items]);
  const t = useT();
  const toggle = (id: string) => {
    const next = list.map((it) => (it.id === id ? { ...it, done: !it.done } : it));
    const sorted = [...next.filter((x) => !x.done), ...next.filter((x) => x.done)];
    setList(sorted);
    onItemsChange?.(sorted);
  };
  const done = list.filter((x) => x.done).length;
  return (
    <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      <p className="px-4 pt-3 text-xs text-muted-foreground" aria-live="polite">
        <span className="tabular-nums text-foreground">{done}</span> of <span className="tabular-nums text-foreground">{list.length}</span> done
      </p>
      <ul className="p-1">
        {list.map((it) => (
          <motion.li layout key={it.id} transition={t(SPRING_SOFT)} className="list-none">
            <button type="button" aria-pressed={!!it.done} onClick={() => toggle(it.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-muted", focusRing)}>
              <motion.span animate={{ scale: it.done ? [1, 1.25, 1] : 1 }} transition={t({ duration: 0.3 })} className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-md border", it.done ? "border-primary bg-primary text-primary-foreground" : "border-input")}>
                {it.done && <KitIcon name="check" size={12} />}
              </motion.span>
              <span className={cn("relative", it.done && "text-muted-foreground")}>
                {it.title}
                <motion.span aria-hidden="true" animate={{ scaleX: it.done ? 1 : 0 }} transition={t(SPRING_LOOSE)} style={{ originX: 0 }} className="absolute left-0 right-0 top-1/2 h-px bg-muted-foreground" />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
});
ChecklistAccordion.displayName = "ChecklistAccordion";

export { ChecklistAccordion };
