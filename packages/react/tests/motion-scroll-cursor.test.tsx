import "./pointer-polyfill";
import * as React from "react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  CountUp, CurtainTransition, CursorFollower, CursorSpotlight, CursorTrail, DotField, PageTransition, Parallax, Reveal, RevealGroup, RouteProgressBar,
  ScrollProgressBar, ScrollSkew, ScrollSpyNav, StickyStack, TiltCard, useViewTransition,
} from "../src";
import { PageTransitionWorker } from "../src/components/page-transition-worker";
import { ScrollProgressBarWorker } from "../src/components/scroll-progress-bar-worker";

type IOCb = (entries: Partial<IntersectionObserverEntry>[]) => void;
const observers: { cb: IOCb; els: Element[] }[] = [];
class MockIO {
  els: Element[] = [];
  constructor(public cb: IOCb) {
    observers.push(this as unknown as { cb: IOCb; els: Element[] });
  }
  observe(el: Element) {
    this.els.push(el);
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
const intersect = (el: Element, ratio = 1) => observers.forEach((o) => o.els.includes(el) && act(() => o.cb([{ target: el, isIntersecting: true, intersectionRatio: ratio }])));

beforeEach(() => {
  observers.length = 0;
  vi.stubGlobal("IntersectionObserver", MockIO);
});
afterEach(() => vi.unstubAllGlobals());

const rect = (el: Element, w = 200, h = 100) => ((el as HTMLElement).getBoundingClientRect = () => ({ left: 0, top: 0, width: w, height: h, right: w, bottom: h, x: 0, y: 0, toJSON() {} }));

describe("cursor effects", () => {
  it("CursorSpotlight tracks the pointer with CSS variables and toggles active", () => {
    render(<CursorSpotlight data-testid="s">Hi</CursorSpotlight>);
    const s = screen.getByTestId("s");
    rect(s);
    fireEvent.pointerEnter(s, { pointerType: "mouse" });
    expect(s).toHaveAttribute("data-active", "true");
    fireEvent.pointerMove(s, { clientX: 40, clientY: 20 });
    expect(s.style.getPropertyValue("--gx")).toBe("40px");
    expect(s.style.getPropertyValue("--gy")).toBe("20px");
    fireEvent.pointerLeave(s);
    expect(s).not.toHaveAttribute("data-active");
  });
  it("CursorTrail keeps at most `length` dots, ignores touch and clears on leave", () => {
    const { container } = render(<CursorTrail data-testid="t" length={3} />);
    const t = screen.getByTestId("t");
    rect(t);
    for (let i = 0; i < 6; i++) fireEvent.pointerMove(t, { clientX: i * 5, clientY: 5, pointerType: "mouse" });
    expect(container.querySelectorAll("[data-trail-dot]")).toHaveLength(3);
    fireEvent.pointerLeave(t);
    expect(container.querySelectorAll("[data-trail-dot]")).toHaveLength(0);
    fireEvent.pointerMove(t, { clientX: 1, clientY: 1, pointerType: "touch" });
    expect(container.querySelectorAll("[data-trail-dot]")).toHaveLength(0);
  });
  it("DotField renders columns x rows dots, hidden from assistive tech, and scales near the pointer", () => {
    const { container } = render(<DotField data-testid="d" columns={4} rows={2} radius={500} />);
    expect(container.querySelectorAll("[data-dot]")).toHaveLength(8);
    const d = screen.getByTestId("d");
    rect(d, 400, 200);
    fireEvent.pointerMove(d, { clientX: 50, clientY: 50, pointerType: "mouse" });
    const first = container.querySelector("[data-dot]") as HTMLElement;
    expect(parseFloat(first.style.transform.replace("scale(", ""))).toBeGreaterThan(1);
  });
  it("TiltCard leans toward the pointer and resets", () => {
    render(<TiltCard data-testid="c" maxTilt={10}>x</TiltCard>);
    const c = screen.getByTestId("c");
    rect(c);
    fireEvent.pointerMove(c, { clientX: 200, clientY: 0, pointerType: "mouse" });
    expect(c).toHaveAttribute("data-ry", "10.0");
    expect(c).toHaveAttribute("data-rx", "10.0");
    fireEvent.pointerLeave(c.parentElement!);
    expect(c).toHaveAttribute("data-ry", "0.0");
  });
  it("CursorFollower shows a labelled ring over data-cursor elements and only for mouse", () => {
    const { container } = render(
      <CursorFollower data-testid="f">
        <a href="#x" data-cursor="View">
          Work
        </a>
      </CursorFollower>
    );
    const f = screen.getByTestId("f");
    rect(f);
    expect(container.querySelector("[data-follower]")).toBeNull();
    fireEvent.pointerMove(screen.getByText("Work"), { clientX: 10, clientY: 10, pointerType: "touch" });
    expect(container.querySelector("[data-follower]")).toBeNull();
    fireEvent.pointerMove(f, { clientX: 10, clientY: 10, pointerType: "mouse" });
    expect(container.querySelector("[data-follower]")).not.toHaveAttribute("data-label");
    fireEvent.pointerMove(screen.getByText("Work"), { clientX: 12, clientY: 12, pointerType: "mouse" });
    expect(container.querySelector("[data-follower]")).toHaveAttribute("data-label", "View");
    fireEvent.pointerLeave(f);
    expect(container.querySelector("[data-follower]")).toBeNull();
  });
});

describe("scroll animations", () => {
  it("Reveal marks itself revealed when it enters the viewport", async () => {
    render(<Reveal data-testid="r">Hello</Reveal>);
    const r = screen.getByTestId("r");
    expect(r).toHaveAttribute("data-revealed", "false");
    intersect(r);
    await waitFor(() => expect(r).toHaveAttribute("data-revealed", "true"));
  });
  it("RevealGroup wraps each child", () => {
    render(
      <RevealGroup>
        <p>a</p>
        <p>b</p>
      </RevealGroup>
    );
    expect(screen.getByText("a").parentElement).toHaveAttribute("data-revealed");
    expect(screen.getByText("b").parentElement).toHaveAttribute("data-revealed");
  });
  it("CountUp keeps the final value as its accessible name and counts up when seen", async () => {
    render(<CountUp to={1200} duration={0.05} data-testid="n" />);
    const n = screen.getByTestId("n");
    expect(n).toHaveAttribute("aria-label", "1,200");
    expect(n).toHaveTextContent("0");
    intersect(n);
    await waitFor(() => expect(n).toHaveTextContent("1,200"));
  });
  it("CountUp accepts a custom formatter", async () => {
    render(<CountUp to={4.5} duration={0.05} format={(v) => `${v.toFixed(1)}k`} data-testid="n" />);
    expect(screen.getByTestId("n")).toHaveAttribute("aria-label", "4.5k");
  });
  it("ScrollSkew renders a scroll container and cleans up its loop", () => {
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    const { unmount } = render(<ScrollSkew data-testid="k">content</ScrollSkew>);
    expect(screen.getByTestId("k")).toHaveTextContent("content");
    unmount();
    expect(cancel).toHaveBeenCalled();
  });
  it("ScrollSpyNav follows the section in view and scrolls on click", () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const onActiveChange = vi.fn();
    render(
      <>
        <ScrollSpyNav items={[{ id: "one", label: "One" }, { id: "two", label: "Two" }]} onActiveChange={onActiveChange} />
        <section id="one" />
        <section id="two" />
      </>
    );
    expect(screen.getByRole("button", { name: "One" })).toHaveAttribute("aria-current", "true");
    intersect(document.getElementById("two")!);
    expect(onActiveChange).toHaveBeenLastCalledWith("two");
    expect(screen.getByRole("button", { name: "Two" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "One" })).not.toHaveAttribute("aria-current");
    fireEvent.click(screen.getByRole("button", { name: "One" }));
    expect(scroll).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "One" })).toHaveAttribute("aria-current", "true");
  });
  it("StickyStack offsets each card", () => {
    const { container } = render(
      <StickyStack top={10} offset={20}>
        <div>a</div>
        <div>b</div>
        <div>c</div>
      </StickyStack>
    );
    const items = Array.from(container.querySelectorAll<HTMLElement>("[data-stack-item]"));
    expect(items.map((i) => i.style.top)).toEqual(["10px", "30px", "50px"]);
    expect(items[2].style.zIndex).toBe("3");
  });
});

describe("page transitions", () => {
  it("useViewTransition runs the update through startViewTransition when supported, else directly", async () => {
    const update = vi.fn();
    function Probe() {
      const { run, supported } = useViewTransition();
      return (
        <button onClick={() => run(update)}>
          {String(supported)}
        </button>
      );
    }
    const { unmount } = render(<Probe />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(update).toHaveBeenCalledTimes(1));
    unmount();
    const start = vi.fn((fn: () => void) => {
      fn();
      return { finished: Promise.resolve() };
    });
    (document as unknown as { startViewTransition: unknown }).startViewTransition = start;
    render(<Probe />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(start).toHaveBeenCalledTimes(1));
    expect(update).toHaveBeenCalledTimes(2);
    delete (document as unknown as { startViewTransition?: unknown }).startViewTransition;
  });
});

describe("timed transitions", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval"] }));
  afterEach(() => vi.useRealTimers());
  it("RouteProgressBar trickles, never hits 100 while loading, completes and hides", () => {
    const { rerender } = render(<RouteProgressBar loading={false} />);
    expect(screen.getByRole("progressbar", { hidden: true })).toHaveAttribute("hidden");
    rerender(<RouteProgressBar loading />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-busy", "true");
    const start = Number(bar.getAttribute("aria-valuenow"));
    act(() => void vi.advanceTimersByTime(5000));
    const mid = Number(bar.getAttribute("aria-valuenow"));
    expect(mid).toBeGreaterThan(start);
    expect(mid).toBeLessThanOrEqual(90);
    rerender(<RouteProgressBar loading={false} />);
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    act(() => void vi.advanceTimersByTime(400));
    expect(bar).toHaveAttribute("hidden");
  });
  it("CurtainTransition covers, calls onCovered mid-way, lifts and calls onDone", () => {
    const order: string[] = [];
    render(<CurtainTransition active duration={100} onCovered={() => order.push("covered")} onDone={() => order.push("done")} data-testid="c" />);
    const c = screen.getByTestId("c");
    expect(c).toHaveAttribute("data-phase", "cover");
    act(() => void vi.advanceTimersByTime(100));
    expect(order).toEqual(["covered"]);
    expect(c).toHaveAttribute("data-phase", "lift");
    act(() => void vi.advanceTimersByTime(100));
    expect(order).toEqual(["covered", "done"]);
    expect(c).toHaveAttribute("data-phase", "idle");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PageTransition = PageTransitionWorker;
  const ScrollProgressBar = ScrollProgressBarWorker;
  it("Parallax and ScrollProgressBar render and forward props", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <>
        <Parallax ref={ref} distance={60}>
          layer
        </Parallax>
        <ScrollProgressBar data-testid="bar" position="bottom" thickness={5} />
      </>
    );
    expect(ref.current).toHaveAttribute("data-parallax", "60");
    const bar = screen.getByTestId("bar");
    expect(bar).toHaveAttribute("aria-hidden", "true");
    expect(bar).toHaveAttribute("data-position", "bottom");
    expect(bar.style.height).toBe("5px");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PageTransition = PageTransitionWorker;
  const ScrollProgressBar = ScrollProgressBarWorker;
  it("PageTransition swaps content when the key changes and reports its variant", async () => {
    const { rerender } = render(
      <PageTransition transitionKey="a" variant="slide-up" duration={0.01}>
        Page A
      </PageTransition>
    );
    expect(screen.getByText("Page A")).toHaveAttribute("data-variant", "slide-up");
    rerender(
      <PageTransition transitionKey="b" variant="slide-up" duration={0.01}>
        Page B
      </PageTransition>
    );
    await waitFor(() => expect(screen.getByText("Page B")).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByText("Page A")).toBeNull());
  });
});
