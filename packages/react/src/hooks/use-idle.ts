"use client";

import * as React from "react";

const EVENTS = ["mousemove", "mousedown", "keydown", "touchstart", "wheel", "scroll"] as const;

/** True after timeout ms with no user activity. Any mouse, key, touch or scroll resets it. */
export function useIdle(timeout = 60000, initialState = false): boolean {
  const [idle, setIdle] = React.useState(initialState);
  React.useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    const arm = () => { clearTimeout(id); id = setTimeout(() => setIdle(true), timeout); };
    const onActivity = () => { setIdle(false); arm(); };
    arm();
    for (const ev of EVENTS) window.addEventListener(ev, onActivity, { passive: true });
    return () => { clearTimeout(id); for (const ev of EVENTS) window.removeEventListener(ev, onActivity); };
  }, [timeout]);
  return idle;
}
