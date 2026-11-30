"use client";

import * as React from "react";

type Target = EventTarget | null | undefined | React.RefObject<EventTarget | null>;

const resolve = (t: Target): EventTarget | null | undefined => (t && "current" in (t as object) ? (t as React.RefObject<EventTarget | null>).current : (t as EventTarget | null | undefined));

/** Adds an event listener and removes it on cleanup. The latest handler is always called, so it never re-subscribes. Target defaults to window. */
export function useEventListener<E extends Event = Event>(type: string, handler: (event: E) => void, target?: Target, options?: boolean | AddEventListenerOptions): void {
  const saved = React.useRef(handler);
  saved.current = handler;
  const capture = typeof options === "boolean" ? options : options?.capture;
  const passive = typeof options === "object" ? options.passive : undefined;
  const once = typeof options === "object" ? options.once : undefined;
  React.useEffect(() => {
    const el = target === undefined ? (typeof window !== "undefined" ? window : null) : resolve(target);
    if (!el) return;
    const fn = (e: Event) => saved.current(e as E);
    el.addEventListener(type, fn, { capture, passive, once });
    return () => el.removeEventListener(type, fn, { capture });
  }, [type, target, capture, passive, once]);
}
