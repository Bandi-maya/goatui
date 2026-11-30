import * as React from "react";

/** True once the window (or `scrollRef`) is scrolled past `threshold` px. */
export function useScrolled(threshold = 16, scrollRef?: React.RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const target: HTMLElement | Window = scrollRef?.current ?? window;
    const pos = () => ("scrollY" in target ? target.scrollY : target.scrollTop);
    const on = () => setScrolled(pos() > threshold);
    on();
    target.addEventListener("scroll", on, { passive: true });
    return () => target.removeEventListener("scroll", on);
  }, [threshold, scrollRef]);
  return scrolled;
}
