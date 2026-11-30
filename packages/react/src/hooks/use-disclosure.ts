"use client";

import * as React from "react";

export interface UseDisclosureReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  set: (open: boolean) => void;
}

/** Open and close state with stable handlers. Optional callbacks fire on each change. */
export function useDisclosure(initial = false, callbacks?: { onOpen?: () => void; onClose?: () => void }): UseDisclosureReturn {
  const [isOpen, setOpen] = React.useState(initial);
  const cb = React.useRef(callbacks);
  cb.current = callbacks;
  const set = React.useCallback((next: boolean) => {
    setOpen((cur) => {
      if (cur === next) return cur;
      (next ? cb.current?.onOpen : cb.current?.onClose)?.();
      return next;
    });
  }, []);
  const open = React.useCallback(() => set(true), [set]);
  const close = React.useCallback(() => set(false), [set]);
  const toggle = React.useCallback(() => setOpen((cur) => { (cur ? cb.current?.onClose : cb.current?.onOpen)?.(); return !cur; }), []);
  return { isOpen, open, close, toggle, set };
}
