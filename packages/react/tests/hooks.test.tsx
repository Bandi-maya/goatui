import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { render, screen, fireEvent, act, renderHook } from "@testing-library/react";
import * as React from "react";
import { useDisclosure } from "../src/hooks/use-disclosure";
import { useMediaQuery } from "../src/hooks/use-media-query";
import { useClipboard } from "../src/hooks/use-clipboard";
import { useDebounce } from "../src/hooks/use-debounce";
import { useThrottle } from "../src/hooks/use-throttle";
import { useHotkeys } from "../src/hooks/use-hotkeys";
import { useInView } from "../src/hooks/use-in-view";
import { useLocalStorage } from "../src/hooks/use-local-storage";
import { usePrevious } from "../src/hooks/use-previous";
import { useOnClickOutside } from "../src/hooks/use-on-click-outside";
import { useCountdown } from "../src/hooks/use-countdown";
import { useIdle } from "../src/hooks/use-idle";
import { useScrollLock } from "../src/hooks/use-scroll-lock";
import { useResizeObserver } from "../src/hooks/use-resize-observer";
import { useEventListener } from "../src/hooks/use-event-listener";

beforeEach(() => { window.localStorage.clear(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); document.body.removeAttribute("style"); });

describe("useDisclosure", () => {
  it("opens, closes, toggles, sets and calls callbacks once per change", () => {
    const onOpen = vi.fn(), onClose = vi.fn();
    const { result } = renderHook(() => useDisclosure(false, { onOpen, onClose }));
    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.open());
    expect(onOpen).toHaveBeenCalledTimes(1);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
    act(() => result.current.set(true));
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.close());
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it("handlers are stable and initial can be true", () => {
    const { result, rerender } = renderHook(() => useDisclosure(true));
    const o = result.current.open;
    rerender();
    expect(result.current.open).toBe(o);
    expect(result.current.isOpen).toBe(true);
  });
});

describe("useMediaQuery", () => {
  it("reads and follows changes", () => {
    let matches = false; const cbs = new Set<() => void>();
    vi.stubGlobal("matchMedia", (q: string) => ({ get matches() { return matches; }, media: q, addEventListener: (_: string, f: () => void) => cbs.add(f), removeEventListener: (_: string, f: () => void) => cbs.delete(f) }));
    const { result, unmount } = renderHook(() => useMediaQuery("(min-width: 600px)"));
    expect(result.current).toBe(false);
    matches = true; act(() => cbs.forEach((f) => f()));
    expect(result.current).toBe(true);
    unmount();
    expect(cbs.size).toBe(0);
  });
  it("falls back to defaultValue without matchMedia", () => {
    const orig = window.matchMedia; (window as any).matchMedia = undefined;
    const { result } = renderHook(() => useMediaQuery("(x)", true));
    expect(result.current).toBe(true);
    (window as any).matchMedia = orig;
  });
});

describe("useClipboard", () => {
  it("copies, flags copied, then resets after timeout", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const { result } = renderHook(() => useClipboard(1000));
    let ok = false;
    await act(async () => { ok = await result.current.copy("hi"); });
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith("hi");
    expect(result.current.copied).toBe(true);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.copied).toBe(false);
  });
  it("reports an error when clipboard is missing or rejects", async () => {
    vi.stubGlobal("navigator", {});
    const { result } = renderHook(() => useClipboard());
    let ok = true;
    await act(async () => { ok = await result.current.copy("x"); });
    expect(ok).toBe(false);
    expect(result.current.error?.message).toMatch(/not available/);
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    await act(async () => { await result.current.copy("x"); });
    expect(result.current.error?.message).toBe("denied");
    act(() => result.current.reset());
    expect(result.current.error).toBeNull();
  });
});

describe("useDebounce and useThrottle", () => {
  it("debounce waits for quiet", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 200), { initialProps: { v: "a" } });
    rerender({ v: "b" }); act(() => { vi.advanceTimersByTime(150); });
    rerender({ v: "c" }); act(() => { vi.advanceTimersByTime(150); });
    expect(result.current).toBe("a");
    act(() => { vi.advanceTimersByTime(60); });
    expect(result.current).toBe("c");
  });
  it("throttle lets spaced changes through and collapses rapid ones to the last", () => {
    vi.useFakeTimers(); vi.setSystemTime(1000);
    const { result, rerender } = renderHook(({ v }) => useThrottle(v, 500), { initialProps: { v: 0 } });
    vi.setSystemTime(1600); rerender({ v: 1 });
    expect(result.current).toBe(1);
    vi.setSystemTime(1700); rerender({ v: 2 });
    vi.setSystemTime(1800); rerender({ v: 3 });
    expect(result.current).toBe(1);
    act(() => { vi.advanceTimersByTime(400); });
    expect(result.current).toBe(3);
  });
});

describe("useEventListener", () => {
  it("listens on window, uses the latest handler, and cleans up", () => {
    const a = vi.fn(), b = vi.fn();
    const { rerender, unmount } = renderHook(({ h }) => useEventListener("custom", h), { initialProps: { h: a } });
    window.dispatchEvent(new Event("custom")); expect(a).toHaveBeenCalledTimes(1);
    rerender({ h: b }); window.dispatchEvent(new Event("custom"));
    expect(b).toHaveBeenCalledTimes(1); expect(a).toHaveBeenCalledTimes(1);
    unmount(); window.dispatchEvent(new Event("custom")); expect(b).toHaveBeenCalledTimes(1);
  });
  it("accepts an element, a ref and a null target", () => {
    const el = document.createElement("div"); const h = vi.fn();
    renderHook(() => useEventListener("ping", h, el));
    el.dispatchEvent(new Event("ping")); expect(h).toHaveBeenCalledTimes(1);
    const ref = { current: el }; const h2 = vi.fn();
    renderHook(() => useEventListener("ping", h2, ref));
    el.dispatchEvent(new Event("ping")); expect(h2).toHaveBeenCalledTimes(1);
    expect(() => renderHook(() => useEventListener("ping", h, null))).not.toThrow();
  });
});

describe("useHotkeys", () => {
  const key = (init: KeyboardEventInit & { target?: Element }) => { (init.target ?? document.body).dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init })); };
  it("matches mod+k with ctrl or meta and prevents default", () => {
    const h = vi.fn();
    renderHook(() => useHotkeys({ "mod+k": h }));
    key({ key: "k", ctrlKey: true }); key({ key: "k", metaKey: true });
    expect(h).toHaveBeenCalledTimes(2);
    key({ key: "k" }); key({ key: "k", ctrlKey: true, shiftKey: true });
    expect(h).toHaveBeenCalledTimes(2);
    expect(h.mock.calls[0][0].defaultPrevented).toBe(true);
  });
  it("aliases esc, handles shift combos and symbols", () => {
    const esc = vi.fn(), q = vi.fn(), sh = vi.fn();
    renderHook(() => useHotkeys({ esc, "?": q, "shift+a": sh }));
    key({ key: "Escape" }); key({ key: "?", shiftKey: true }); key({ key: "A", shiftKey: true });
    expect(esc).toHaveBeenCalledTimes(1); expect(q).toHaveBeenCalledTimes(1); expect(sh).toHaveBeenCalledTimes(1);
  });
  it("ignores form fields unless enabled, and respects enabled and preventDefault", () => {
    const h = vi.fn(); const input = document.createElement("input"); document.body.appendChild(input);
    const { rerender } = renderHook(({ on }) => useHotkeys({ "/": h }, { enabled: on }), { initialProps: { on: true } });
    key({ key: "/", target: input }); expect(h).not.toHaveBeenCalled();
    rerender({ on: false }); key({ key: "/" }); expect(h).not.toHaveBeenCalled();
    renderHook(() => useHotkeys({ "/": h }, { enableOnFormTags: true, preventDefault: false }));
    key({ key: "/", target: input });
    expect(h).toHaveBeenCalledTimes(1);
    expect(h.mock.calls[0][0].defaultPrevented).toBe(false);
    input.remove();
  });
  it("uses the latest handler", () => {
    const a = vi.fn(), b = vi.fn();
    const { rerender } = renderHook(({ h }) => useHotkeys({ x: h }), { initialProps: { h: a } });
    rerender({ h: b }); key({ key: "x" });
    expect(a).not.toHaveBeenCalled(); expect(b).toHaveBeenCalled();
  });
});

describe("useInView", () => {
  it("follows the observer and stops with once", () => {
    const instances: any[] = [];
    vi.stubGlobal("IntersectionObserver", class { cb: any; disconnect = vi.fn(); observe = vi.fn(); constructor(cb: any) { this.cb = cb; instances.push(this); } });
    function C({ once }: { once?: boolean }) { const [ref, inView] = useInView<HTMLDivElement>({ once }); return <div ref={ref} data-testid="x">{String(inView)}</div>; }
    render(<C once />);
    expect(screen.getByTestId("x")).toHaveTextContent("false");
    act(() => instances[0].cb([{ isIntersecting: true }]));
    expect(screen.getByTestId("x")).toHaveTextContent("true");
    expect(instances[0].disconnect).toHaveBeenCalled();
  });
  it("reports true without IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    function C() { const [ref, inView] = useInView<HTMLDivElement>(); return <div ref={ref} data-testid="x">{String(inView)}</div>; }
    render(<C />);
    expect(screen.getByTestId("x")).toHaveTextContent("true");
  });
});

describe("useLocalStorage", () => {
  it("loads saved value, saves, updates functionally and removes", () => {
    window.localStorage.setItem("k", JSON.stringify(5));
    const { result } = renderHook(() => useLocalStorage("k", 0));
    expect(result.current[0]).toBe(5);
    act(() => result.current[1]((n) => n + 1));
    expect(result.current[0]).toBe(6);
    expect(window.localStorage.getItem("k")).toBe("6");
    act(() => result.current[2]());
    expect(result.current[0]).toBe(0);
    expect(window.localStorage.getItem("k")).toBeNull();
  });
  it("syncs two hooks with the same key and handles bad JSON", () => {
    const a = renderHook(() => useLocalStorage("s", "x")); const b = renderHook(() => useLocalStorage("s", "x"));
    act(() => a.result.current[1]("y"));
    expect(b.result.current[0]).toBe("y");
    window.localStorage.setItem("bad", "{oops");
    const c = renderHook(() => useLocalStorage("bad", "fallback"));
    expect(c.result.current[0]).toBe("fallback");
  });
  it("follows a storage event from another tab", () => {
    const { result } = renderHook(() => useLocalStorage("t", 1));
    act(() => { window.localStorage.setItem("t", "9"); window.dispatchEvent(new StorageEvent("storage", { key: "t" })); });
    expect(result.current[0]).toBe(9);
  });
  it("survives a throwing setItem", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("quota"); });
    const { result } = renderHook(() => useLocalStorage("q", 1));
    act(() => result.current[1](2));
    expect(result.current[0]).toBe(2);
    spy.mockRestore();
  });
});

describe("usePrevious", () => {
  it("returns the last render's value", () => {
    const { result, rerender } = renderHook(({ v }) => usePrevious(v), { initialProps: { v: 1 } });
    expect(result.current).toBeUndefined();
    rerender({ v: 2 }); expect(result.current).toBe(1);
    rerender({ v: 3 }); expect(result.current).toBe(2);
  });
});

describe("useOnClickOutside", () => {
  function C({ h, enabled = true }: { h: () => void; enabled?: boolean }) {
    const a = React.useRef<HTMLDivElement>(null); const b = React.useRef<HTMLDivElement>(null);
    useOnClickOutside([a, b], h, { enabled });
    return <div><div ref={a} data-testid="a">a</div><div ref={b} data-testid="b">b</div><p data-testid="out">out</p></div>;
  }
  it("fires only for presses outside all refs", () => {
    const h = vi.fn(); render(<C h={h} />);
    fireEvent.pointerDown(screen.getByTestId("a")); fireEvent.pointerDown(screen.getByTestId("b"));
    expect(h).not.toHaveBeenCalled();
    fireEvent.pointerDown(screen.getByTestId("out"));
    expect(h).toHaveBeenCalledTimes(1);
  });
  it("does nothing when disabled", () => {
    const h = vi.fn(); render(<C h={h} enabled={false} />);
    fireEvent.pointerDown(screen.getByTestId("out")); expect(h).not.toHaveBeenCalled();
  });
});

describe("useCountdown", () => {
  it("counts down, pauses, resumes, completes and resets", () => {
    vi.useFakeTimers(); vi.setSystemTime(0);
    const done = vi.fn();
    const { result } = renderHook(() => useCountdown(3, { onComplete: done }));
    expect(result.current.remaining).toBe(3); expect(result.current.isRunning).toBe(false);
    act(() => result.current.start());
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.remaining).toBe(2);
    act(() => result.current.pause());
    act(() => { vi.advanceTimersByTime(5000); });
    expect(result.current.remaining).toBe(2);
    act(() => result.current.start());
    act(() => { vi.advanceTimersByTime(2000); });
    expect(result.current.remaining).toBe(0); expect(result.current.isRunning).toBe(false);
    expect(done).toHaveBeenCalledTimes(1);
    act(() => result.current.start()); expect(result.current.isRunning).toBe(false);
    act(() => result.current.reset()); expect(result.current.remaining).toBe(3);
    act(() => result.current.reset(10)); expect(result.current.remaining).toBe(10);
  });
  it("autoStart runs and zero seconds never runs", () => {
    vi.useFakeTimers();
    const a = renderHook(() => useCountdown(2, { autoStart: true }));
    expect(a.result.current.isRunning).toBe(true);
    const z = renderHook(() => useCountdown(0, { autoStart: true }));
    expect(z.result.current.isRunning).toBe(false);
  });
});

describe("useIdle", () => {
  it("goes idle after the timeout and wakes on activity", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useIdle(1000));
    expect(result.current).toBe(false);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current).toBe(true);
    act(() => { window.dispatchEvent(new Event("keydown")); });
    expect(result.current).toBe(false);
    act(() => { vi.advanceTimersByTime(900); window.dispatchEvent(new Event("mousemove")); vi.advanceTimersByTime(900); });
    expect(result.current).toBe(false);
  });
});

describe("useScrollLock", () => {
  it("locks body scroll, stacks, and restores the original style", () => {
    document.body.style.overflow = "auto";
    const a = renderHook(() => useScrollLock(true)); const b = renderHook(() => useScrollLock(true));
    expect(document.body.style.overflow).toBe("hidden");
    a.unmount(); expect(document.body.style.overflow).toBe("hidden");
    b.unmount(); expect(document.body.style.overflow).toBe("auto");
  });
  it("does nothing when unlocked and toggles", () => {
    const { rerender } = renderHook(({ l }) => useScrollLock(l), { initialProps: { l: false } });
    expect(document.body.style.overflow).toBe("");
    rerender({ l: true }); expect(document.body.style.overflow).toBe("hidden");
    rerender({ l: false }); expect(document.body.style.overflow).toBe("");
  });
});

describe("useResizeObserver", () => {
  it("reports size from the observer entry and avoids duplicate updates", () => {
    let cb: any; const disconnect = vi.fn();
    vi.stubGlobal("ResizeObserver", class { constructor(f: any) { cb = f; } observe() {} disconnect = disconnect; });
    function C() { const [ref, s] = useResizeObserver<HTMLDivElement>(); return <div ref={ref} data-testid="x">{s.width}x{s.height}</div>; }
    const { unmount } = render(<C />);
    expect(screen.getByTestId("x")).toHaveTextContent("0x0");
    act(() => cb([{ contentBoxSize: [{ inlineSize: 120, blockSize: 40 }], contentRect: { width: 0, height: 0 } }]));
    expect(screen.getByTestId("x")).toHaveTextContent("120x40");
    act(() => cb([{ contentRect: { width: 50, height: 20 } }]));
    expect(screen.getByTestId("x")).toHaveTextContent("50x20");
    unmount(); expect(disconnect).toHaveBeenCalled();
  });
  it("stays 0 by 0 without ResizeObserver", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    function C() { const [ref, s] = useResizeObserver<HTMLDivElement>(); return <div ref={ref} data-testid="x">{s.width}x{s.height}</div>; }
    render(<C />);
    expect(screen.getByTestId("x")).toHaveTextContent("0x0");
  });
});
