"use client";

import * as React from "react";
import { cn, motion, AnimatePresence, SPRING_SNAP, SPRING_SOFT, focusRing, useT, KitIcon } from "../lib/accordion-kit";

export interface SwipeActionRow {
  id: string;
  title: string;
  meta?: string;
}

export interface SwipeActionsAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rows: readonly SwipeActionRow[];
  onArchive?: (row: SwipeActionRow) => void;
  onDelete?: (row: SwipeActionRow) => void;
}

const REVEAL = 104;

function Row({ row, onArchive, onDelete }: { row: SwipeActionRow; onArchive?: (r: SwipeActionRow) => void; onDelete?: (r: SwipeActionRow) => void }) {
  const [open, setOpen] = React.useState(false);
  const [gone, setGone] = React.useState(false);
  const t = useT();
  return (
    <AnimatePresence initial={false}>
      {!gone && (
        <motion.li exit={{ height: 0, opacity: 0 }} transition={t(SPRING_SOFT)} className="relative list-none overflow-hidden rounded-xl">
          <span className="absolute inset-y-0 right-0 flex w-[104px]" aria-hidden={!open}>
            <button type="button" tabIndex={open ? 0 : -1} aria-label={`Archive ${row.title}`} onClick={() => { onArchive?.(row); setOpen(false); }} className={cn("grid flex-1 place-items-center bg-muted text-foreground", focusRing)}>
              <KitIcon name="archive" size={15} />
            </button>
            <button type="button" tabIndex={open ? 0 : -1} aria-label={`Delete ${row.title}`} onClick={() => { onDelete?.(row); setGone(true); }} className={cn("grid flex-1 place-items-center bg-destructive text-destructive-foreground", focusRing)}>
              <KitIcon name="trash" size={15} />
            </button>
          </span>
          <motion.div drag="x" dragConstraints={{ left: -REVEAL, right: 0 }} dragElastic={{ left: 0.4, right: 0 }} animate={{ x: open ? -REVEAL : 0 }} transition={t(SPRING_SNAP)} onDragEnd={(_, info) => setOpen(info.offset.x < -40 || info.velocity.x < -300)} className="relative flex min-h-11 items-center gap-3 rounded-xl border border-border bg-card px-3 text-sm text-card-foreground">
            <span className="flex-1 font-medium">{row.title}</span>
            {row.meta && <span className="text-xs tabular-nums text-muted-foreground">{row.meta}</span>}
            <button type="button" aria-expanded={open} aria-label={`Actions for ${row.title}`} onClick={() => setOpen(!open)} className={cn("grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted", focusRing)}>
              <KitIcon name="chevron" size={13} />
            </button>
          </motion.div>
        </motion.li>
      )}
    </AnimatePresence>
  );
}

/** Drag a row left to spring open archive and delete. A button on each row does the same for keyboards. */
const SwipeActionsAccordion = React.forwardRef<HTMLDivElement, SwipeActionsAccordionProps>(({ rows, onArchive, onDelete, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full", className)} {...props}>
    <ul className="space-y-2">
      {rows.map((r) => (
        <Row key={r.id} row={r} onArchive={onArchive} onDelete={onDelete} />
      ))}
    </ul>
    <p className="mt-2 text-center text-xs text-muted-foreground">Drag a row left, or use its action button</p>
  </div>
));
SwipeActionsAccordion.displayName = "SwipeActionsAccordion";

export { SwipeActionsAccordion };
