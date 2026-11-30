"use client";

import * as React from "react";

/** Warns before the tab closes or reloads while dirty is true. Returns guard(action), which asks window.confirm before running an in-app action (such as closing a dialog or navigating) when dirty. */
export function useLeaveGuard(dirty: boolean, message = "You have unsaved changes. Leave anyway?"): { guard: (action: () => void) => void } {
  React.useEffect(() => {
    if (!dirty) return;
    const fn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", fn);
    return () => window.removeEventListener("beforeunload", fn);
  }, [dirty]);
  const dirtyRef = React.useRef(dirty);
  dirtyRef.current = dirty;
  const msg = React.useRef(message);
  msg.current = message;
  const guard = React.useCallback((action: () => void) => {
    if (!dirtyRef.current || window.confirm(msg.current)) action();
  }, []);
  return { guard };
}
