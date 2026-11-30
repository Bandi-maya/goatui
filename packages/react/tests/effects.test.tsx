import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { CursorSpotlight } from "../src/components/cursor-spotlight";
import { MagneticWrap } from "../src/components/magnetic-wrap";
import { TiltWrap } from "../src/components/tilt-wrap";
import { RevealOnScroll } from "../src/components/reveal-on-scroll";
import { CountUp } from "../src/components/count-up";
import { RipplePress } from "../src/components/ripple-press";
import { ScrollProgress } from "../src/components/scroll-progress";
import { ParallaxFloat } from "../src/components/parallax-float";
import { RipplePressWorker } from "../src/components/ripple-press-worker";

function pointer(el: Element, type: string, x: number, y: number) {
  const ev = new Event(type, { bubbles: true });
  Object.assign(ev, { clientX: x, clientY: y });
  fireEvent(el, ev);
}

describe("effects", () => {
  it("MagneticWrap renders children, forwards ref and calls pointer handlers", () => {
    const ref = React.createRef<HTMLDivElement>();
    const onPointerMove = vi.fn();
    render(<MagneticWrap ref={ref} onPointerMove={onPointerMove}><button>Go</button></MagneticWrap>);
    fireEvent.pointerMove(screen.getByText("Go").parentElement as Element, { clientX: 5, clientY: 5 });
    expect(onPointerMove).toHaveBeenCalled();
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("TiltWrap tilts on move, resets on leave, and glare is optional", () => {
    const { container } = render(<TiltWrap glare>x</TiltWrap>);
    const el = container.firstElementChild as HTMLElement;
    el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100, x: 0, y: 0, toJSON() {} });
    pointer(el, "pointermove", 100, 50);
    expect(el.style.transform).toContain("rotateY(10deg)");
    expect(container.querySelector("[data-tilt-glare]")).toBeTruthy();
    fireEvent.pointerLeave(el);
    expect(el.style.transform).toBe("perspective(800px)");
    const plain = render(<TiltWrap>y</TiltWrap>);
    expect(plain.container.querySelector("[data-tilt-glare]")).toBeNull();
  });

  it("TiltWrap does nothing when disabled", () => {
    const { container } = render(<TiltWrap disabled>x</TiltWrap>);
    const el = container.firstElementChild as HTMLElement;
    pointer(el, "pointermove", 50, 50);
    expect(el.style.transform).toBe("perspective(800px)");
  });

  it("RevealOnScroll is visible without IntersectionObserver and reveals on intersect", () => {
    const first = render(<RevealOnScroll>a</RevealOnScroll>);
    expect(first.container.firstElementChild).toHaveAttribute("data-revealed", "true");
    first.unmount();
    let cb: IntersectionObserverCallback = () => {};
    class IO {
      constructor(c: IntersectionObserverCallback) { cb = c; }
      observe() {}
      disconnect() {}
      unobserve() {}
    }
    vi.stubGlobal("IntersectionObserver", IO);
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(<RevealOnScroll ref={ref} direction="left" distance={30}>b</RevealOnScroll>);
    const el = container.firstElementChild as HTMLElement;
    expect(el).toHaveAttribute("data-revealed", "false");
    expect(el.style.opacity).toBe("0");
    expect(el.style.transform).toContain("30px");
    act(() => cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(el).toHaveAttribute("data-revealed", "true");
    expect(ref.current).toBe(el);
    vi.unstubAllGlobals();
  });


  it("ScrollProgress is a progressbar with position and thickness", () => {
    render(<ScrollProgress position="bottom" thickness={5} fixed={false} />);
    const bar = screen.getByRole("progressbar", { name: "Scroll progress" });
    expect(bar).toHaveClass("bottom-0", "absolute");
    expect(bar.style.height).toBe("5px");
  });

  it("ParallaxFloat renders children and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ParallaxFloat ref={ref}>float</ParallaxFloat>);
    expect(screen.getByText("float")).toBe(ref.current);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const RipplePress = RipplePressWorker;
  it("RipplePress spawns a ripple on press and skips it when disabled", () => {
    vi.useFakeTimers();
    const { container, rerender } = render(<RipplePress duration={100}><button>Press</button></RipplePress>);
    pointer(container.firstElementChild as Element, "pointerdown", 4, 4);
    expect(container.querySelectorAll("[data-ripple]")).toHaveLength(1);
    act(() => { vi.advanceTimersByTime(150); });
    expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0);
    rerender(<RipplePress disabled><button>Press</button></RipplePress>);
    fireEvent.pointerDown(container.firstElementChild as Element);
    expect(container.querySelectorAll("[data-ripple]")).toHaveLength(0);
    vi.useRealTimers();
  });
});
