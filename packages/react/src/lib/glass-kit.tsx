"use client";

import * as React from "react";
import { RECIPES, sdfRRx, useSpringRect, type SpringRect, type StageCtx } from "../glass/engine";

/* Shared helpers for the glass navigation components. Not exported from the package. */

/** Measures child `index` of the element in `ref`, relative to `ref`'s offset parent box, and re-measures on resize. */
export function useChildRect(ref: React.RefObject<HTMLElement | null>, index: number, rel: React.RefObject<HTMLElement | null>, deps: unknown[] = []): SpringRect {
  const [rect, setRect] = React.useState<SpringRect>({ left: 0, top: 0, width: 0, height: 0 });
  const measure = React.useCallback(() => {
    const el = ref.current?.children[index] as HTMLElement | undefined;
    const box = rel.current;
    if (!el || !box) return;
    const er = el.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    setRect((prev) => {
      const next = { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height };
      return prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height ? prev : next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, ref, rel, ...deps]);
  React.useLayoutEffect(measure, [measure]);
  React.useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  return rect;
}

/** Springs a measured rect so a lens glides between targets. */
export function useLens(rect: SpringRect) {
  return useSpringRect(rect);
}

export { RECIPES, sdfRRx };
export type { StageCtx };
