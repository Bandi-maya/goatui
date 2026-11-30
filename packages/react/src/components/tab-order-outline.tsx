"use client";

import * as React from "react";
import { getTabbable } from "../lib/focus";
import { Portal } from "./portal";

export interface TabOrderOutlineProps {
  /** Draw the overlay. Default true. */
  active?: boolean;
  /** Element to scan. Default document.body. */
  root?: HTMLElement | null;
  /** Draw in production too. Default false: it renders nothing when NODE_ENV is production. */
  force?: boolean;
  /** Called with the tab order each time it is measured. */
  onMeasure?: (items: { index: number; element: HTMLElement; positiveTabindex: boolean }[]) => void;
}

interface Box { index: number; top: number; left: number; w: number; h: number; positive: boolean }

/** Developer aid: numbers every element Tab can reach, in the browser's order, and outlines it. Items with a positive tabindex are marked in red with a "!" because they usually break the natural order. It ignores the pointer, is hidden from assistive tech, and renders nothing in production unless forced. Redraws on scroll, resize and DOM changes. */
export function TabOrderOutline({ active = true, root, force = false, onMeasure }: TabOrderOutlineProps) {
  const [boxes, setBoxes] = React.useState<Box[]>([]);
  const cb = React.useRef(onMeasure); cb.current = onMeasure;
  const enabled = active && (force || process.env.NODE_ENV !== "production");
  React.useEffect(() => {
    if (!enabled) { setBoxes([]); return; }
    const scope = root ?? document.body;
    let raf = 0;
    const measure = () => {
      const items = getTabbable(scope);
      cb.current?.(items.map((element, i) => ({ index: i + 1, element, positiveTabindex: Number(element.getAttribute("tabindex")) > 0 })));
      setBoxes(items.map((el, i) => { const r = el.getBoundingClientRect(); return { index: i + 1, top: r.top, left: r.left, w: r.width, h: r.height, positive: Number(el.getAttribute("tabindex")) > 0 }; }));
    };
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(schedule) : null;
    mo?.observe(scope, { subtree: true, childList: true, attributes: true, attributeFilter: ["tabindex", "disabled", "hidden"] });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", schedule, true); window.removeEventListener("resize", schedule); mo?.disconnect(); };
  }, [enabled, root]);
  if (!enabled) return null;
  return (
    <Portal>
      <div aria-hidden data-tab-order-overlay className="pointer-events-none fixed inset-0 z-[9999]">
        {boxes.filter((b) => b.w > 0 && b.h > 0).map((b) => (
          <span key={b.index} data-tab-index={b.index} className={`absolute rounded-sm border-2 ${b.positive ? "border-destructive" : "border-primary"}`} style={{ top: b.top, left: b.left, width: b.w, height: b.h }}>
            <span className={`absolute -left-0.5 -top-4 rounded px-1 text-[10px] font-semibold leading-4 tabular-nums ${b.positive ? "bg-destructive text-white" : "bg-primary text-primary-foreground"}`}>{b.index}{b.positive ? "!" : ""}</span>
          </span>
        ))}
      </div>
    </Portal>
  );
}
