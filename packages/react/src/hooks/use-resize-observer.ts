"use client";

import * as React from "react";

export interface Size { width: number; height: number }

/** Measures an element with ResizeObserver. Returns [ref, size]. Size is 0 by 0 until measured, and stays that way where ResizeObserver does not exist. */
export function useResizeObserver<T extends Element = HTMLElement>(box: ResizeObserverBoxOptions = "content-box"): [(node: T | null) => void, Size] {
  const [node, setNode] = React.useState<T | null>(null);
  const [size, setSize] = React.useState<Size>({ width: 0, height: 0 });
  React.useEffect(() => {
    if (!node || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const e = entries[entries.length - 1];
      if (!e) return;
      const b = box === "border-box" ? e.borderBoxSize?.[0] : box === "device-pixel-content-box" ? e.devicePixelContentBoxSize?.[0] : e.contentBoxSize?.[0];
      const width = b ? b.inlineSize : e.contentRect.width;
      const height = b ? b.blockSize : e.contentRect.height;
      setSize((s) => (s.width === width && s.height === height ? s : { width, height }));
    });
    ro.observe(node, { box });
    return () => ro.disconnect();
  }, [node, box]);
  return [setNode, size];
}
