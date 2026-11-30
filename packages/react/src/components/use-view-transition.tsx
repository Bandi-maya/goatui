"use client";

import * as React from "react";

type StartViewTransition = (update: () => void | Promise<void>) => { finished: Promise<void> };

/**
 * Runs a state update inside the browser View Transitions API when it exists, so the browser cross-fades between the old
 * and new DOM. Falls back to running the update directly, and skips the animation for reduced motion.
 */
export function useViewTransition() {
  const run = React.useCallback(async (update: () => void | Promise<void>) => {
    const doc = typeof document === "undefined" ? undefined : (document as Document & { startViewTransition?: StartViewTransition });
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!doc?.startViewTransition || reduce) {
      await update();
      return;
    }
    await doc.startViewTransition(update).finished.catch(() => undefined);
  }, []);
  const supported = typeof document !== "undefined" && "startViewTransition" in document;
  return { run, supported };
}
