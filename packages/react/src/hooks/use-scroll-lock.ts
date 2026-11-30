"use client";

import * as React from "react";

let locks = 0;
let saved: { overflow: string; paddingRight: string } | null = null;

/** Stops the page from scrolling while locked, and pads for the missing scrollbar so the layout does not jump. Several locks stack; the page unlocks when the last one releases. */
export function useScrollLock(locked: boolean): void {
  React.useEffect(() => {
    if (!locked || typeof document === "undefined") return;
    const body = document.body;
    if (locks === 0) {
      saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
      const bar = window.innerWidth - document.documentElement.clientWidth;
      if (bar > 0) body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + bar}px`;
      body.style.overflow = "hidden";
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0 && saved) {
        body.style.overflow = saved.overflow;
        body.style.paddingRight = saved.paddingRight;
        saved = null;
      }
    };
  }, [locked]);
}
