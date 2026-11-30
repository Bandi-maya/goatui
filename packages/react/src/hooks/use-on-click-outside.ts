"use client";

import * as React from "react";

type El = React.RefObject<Element | null>;

/** Calls handler when a pointer press lands outside every given element. Default event is pointerdown, so it works for mouse, touch and pen. */
export function useOnClickOutside(refs: El | El[], handler: (event: Event) => void, options: { enabled?: boolean; event?: "pointerdown" | "mousedown" | "click" } = {}): void {
  const { enabled = true, event = "pointerdown" } = options;
  const saved = React.useRef(handler);
  saved.current = handler;
  const list = React.useRef(refs);
  list.current = refs;
  React.useEffect(() => {
    if (!enabled) return;
    const fn = (e: Event) => {
      const items = Array.isArray(list.current) ? list.current : [list.current];
      const t = e.target as Node | null;
      if (!t) return;
      const els = items.map((r) => r.current).filter(Boolean) as Element[];
      if (els.length === 0) return;
      if (els.some((el) => el.contains(t))) return;
      saved.current(e);
    };
    document.addEventListener(event, fn);
    return () => document.removeEventListener(event, fn);
  }, [enabled, event]);
}
