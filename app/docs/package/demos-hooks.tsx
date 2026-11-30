"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { useClipboard, useCountdown, useDebounce, useDisclosure, useEventListener, useHotkeys, useIdle, useInView, useLocalStorage, useMediaQuery, useOnClickOutside, usePrevious, useResizeObserver, useScrollLock, useThrottle } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium";
const input = "min-h-11 w-full rounded-lg border border-border bg-background px-3";

function Disclosure() {
  const { isOpen, toggle } = useDisclosure(false);
  return <Frame><button type="button" className={btn} aria-expanded={isOpen} onClick={toggle}>{isOpen ? "Hide" : "Show"} details</button>{isOpen && <p>Open state lives in the hook.</p>}</Frame>;
}
function Media() {
  const wide = useMediaQuery("(min-width: 768px)");
  return <Frame><p>Viewport is {wide ? "768px or wider" : "narrower than 768px"}.</p></Frame>;
}
function Clip() {
  const { copy, copied, error } = useClipboard(1500);
  return <Frame><button type="button" className={btn} onClick={() => copy("npx goatui add use-clipboard")}>{copied ? "Copied" : "Copy command"}</button>{error && <p role="alert">{error.message}</p>}</Frame>;
}
function Debounce() {
  const [v, setV] = React.useState("");
  const d = useDebounce(v, 400);
  return <Frame><label className="block">Type fast<input className={input} value={v} onChange={(e) => setV(e.target.value)} /></label><p>Settled: {d || "-"}</p></Frame>;
}
function Throttle() {
  const [x, setX] = React.useState(0);
  const t = useThrottle(x, 500);
  return <Frame><label className="block">Drag<input type="range" className="min-h-11 w-full" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} /></label><p>Live {x}, throttled {t}</p></Frame>;
}
function Hotkeys() {
  const [n, setN] = React.useState(0);
  useHotkeys({ "mod+k": () => setN((v) => v + 1), "?": () => setN(0) });
  return <Frame><p>Press Ctrl or Cmd + K. Count: {n}. Press ? to reset.</p></Frame>;
}
function InView() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.6 });
  return <Frame><div className="h-24 overflow-auto rounded border border-border p-2"><p className="mb-24">Scroll down</p><div ref={ref} className={`rounded p-3 ${inView ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{inView ? "In view" : "Out of view"}</div><div className="h-16" /></div></Frame>;
}
function Local() {
  const [n, setN, reset] = useLocalStorage("goatui-demo-count", 0);
  return <Frame><p>Saved count: {n}. Reload to see it stay.</p><div className="flex gap-2"><button type="button" className={btn} onClick={() => setN((v) => v + 1)}>Add</button><button type="button" className={btn} onClick={reset}>Reset</button></div></Frame>;
}
function Prev() {
  const [n, setN] = React.useState(0);
  const p = usePrevious(n);
  return <Frame><p>Now {n}, before {p ?? "none"}</p><button type="button" className={btn} onClick={() => setN((v) => v + 1)}>Add</button></Frame>;
}
function Outside() {
  const [open, setOpen] = React.useState(true);
  const ref = React.useRef<HTMLDivElement>(null);
  useOnClickOutside(ref, () => setOpen(false), { enabled: open });
  return <Frame><div ref={ref} className="rounded-lg border border-border p-3">{open ? "Click outside to close" : "Closed"}</div>{!open && <button type="button" className={btn} onClick={() => setOpen(true)}>Open</button>}</Frame>;
}
function Countdown() {
  const { remaining, isRunning, start, pause, reset } = useCountdown(10);
  return <Frame><p className="text-2xl font-semibold tabular-nums" aria-live="off">{remaining}s</p><div className="flex gap-2"><button type="button" className={btn} onClick={isRunning ? pause : start}>{isRunning ? "Pause" : "Start"}</button><button type="button" className={btn} onClick={() => reset()}>Reset</button></div></Frame>;
}
function Idle() {
  const idle = useIdle(5000);
  return <Frame><p>{idle ? "Idle. Move the mouse." : "Active. Stop moving for 5 seconds."}</p></Frame>;
}
function Lock() {
  const { isOpen, toggle } = useDisclosure(false);
  useScrollLock(isOpen);
  return <Frame><button type="button" className={btn} onClick={toggle}>{isOpen ? "Unlock" : "Lock"} page scroll</button></Frame>;
}
function Resize() {
  const [ref, { width, height }] = useResizeObserver<HTMLDivElement>();
  return <Frame><div ref={ref} className="resize-x overflow-auto rounded-lg border border-border p-3">Drag the corner. {Math.round(width)} x {Math.round(height)}</div></Frame>;
}
function Listener() {
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  useEventListener<MouseEvent>("mousemove", (e) => setPos({ x: e.clientX, y: e.clientY }));
  return <Frame><p>Pointer at {pos.x}, {pos.y}</p></Frame>;
}

export const HOOKS_DEMOS: Record<string, () => ReactElement> = {
  "use-disclosure": () => <Disclosure />,
  "use-media-query": () => <Media />,
  "use-clipboard": () => <Clip />,
  "use-debounce": () => <Debounce />,
  "use-throttle": () => <Throttle />,
  "use-hotkeys": () => <Hotkeys />,
  "use-in-view": () => <InView />,
  "use-local-storage": () => <Local />,
  "use-previous": () => <Prev />,
  "use-on-click-outside": () => <Outside />,
  "use-countdown": () => <Countdown />,
  "use-idle": () => <Idle />,
  "use-scroll-lock": () => <Lock />,
  "use-resize-observer": () => <Resize />,
  "use-event-listener": () => <Listener />,
};
