"use client";

import * as React from "react";

export interface UseInViewOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  /** Stop observing after the first time it is seen. Default false. */
  once?: boolean;
}

/** Tells you when an element is on screen. Returns [ref, inView, entry]. Without IntersectionObserver it reports true so content stays visible. */
export function useInView<T extends Element = HTMLElement>({ root = null, rootMargin, threshold, once = false }: UseInViewOptions = {}): [(node: T | null) => void, boolean, IntersectionObserverEntry | null] {
  const [node, setNode] = React.useState<T | null>(null);
  const [inView, setInView] = React.useState(false);
  const [entry, setEntry] = React.useState<IntersectionObserverEntry | null>(null);
  const th = Array.isArray(threshold) ? threshold.join(",") : threshold;
  React.useEffect(() => {
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        if (!e) return;
        setEntry(e);
        setInView(e.isIntersecting);
        if (e.isIntersecting && once) io.disconnect();
      },
      { root, rootMargin, threshold: Array.isArray(threshold) ? threshold : threshold }
    );
    io.observe(node);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node, root, rootMargin, th, once]);
  return [setNode, inView, entry];
}
