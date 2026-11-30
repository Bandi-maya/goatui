"use client";

import * as React from "react";

export type AnnouncePoliteness = "polite" | "assertive";
export type AnnounceFn = (message: string, politeness?: AnnouncePoliteness) => void;

const Ctx = React.createContext<AnnounceFn | null>(null);

export interface LiveRegionAnnouncerProps {
  children?: React.ReactNode;
  /** Milliseconds before a message is cleared. Default 4000. */
  clearAfter?: number;
}

/** Provides announce(message, politeness) to the tree and renders two hidden live regions: a polite status and an assertive alert. Repeating the same message still announces it. Messages clear after a while so a screen reader's browse mode does not find stale text. Put one near the root. */
export function LiveRegionAnnouncer({ children, clearAfter = 4000 }: LiveRegionAnnouncerProps) {
  const [msg, setMsg] = React.useState<Record<AnnouncePoliteness, string>>({ polite: "", assertive: "" });
  const timers = React.useRef<Record<AnnouncePoliteness, ReturnType<typeof setTimeout> | undefined>>({ polite: undefined, assertive: undefined });
  const flip = React.useRef<Record<AnnouncePoliteness, boolean>>({ polite: false, assertive: false });
  const announce = React.useCallback<AnnounceFn>((message, politeness = "polite") => {
    if (!message) return;
    flip.current[politeness] = !flip.current[politeness];
    // A trailing non-breaking space on alternate calls makes an identical message count as a change.
    const text = flip.current[politeness] ? message : `${message}\u00A0`;
    setMsg((m) => ({ ...m, [politeness]: text }));
    clearTimeout(timers.current[politeness]);
    timers.current[politeness] = setTimeout(() => setMsg((m) => ({ ...m, [politeness]: "" })), clearAfter);
  }, [clearAfter]);
  React.useEffect(() => () => { clearTimeout(timers.current.polite); clearTimeout(timers.current.assertive); }, []);
  return (
    <Ctx.Provider value={announce}>
      {children}
      <div className="sr-only">
        <div role="status" aria-live="polite" aria-atomic="true">{msg.polite}</div>
        <div role="alert" aria-live="assertive" aria-atomic="true">{msg.assertive}</div>
      </div>
    </Ctx.Provider>
  );
}

/** Returns announce(message, "polite" | "assertive"). Does nothing outside a LiveRegionAnnouncer. */
export function useAnnounce(): AnnounceFn {
  return React.useContext(Ctx) ?? noop;
}
const noop: AnnounceFn = () => {};
