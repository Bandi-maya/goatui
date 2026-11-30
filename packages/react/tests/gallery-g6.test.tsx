import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MagneticHero } from "../src/components/magnetic-hero";
import { OrbitHero } from "../src/components/orbit-hero";
import { SwapHero } from "../src/components/swap-hero";
import { TiltHero } from "../src/components/tilt-hero";
import { StickerHero } from "../src/components/sticker-hero";
import { CurtainHero } from "../src/components/curtain-hero";
import { Odometer } from "../src/components/odometer";
import { OdometerHero } from "../src/components/odometer-hero";
import { RippleHero } from "../src/components/ripple-hero";

function pointer(el: Element, type: string, x: number, y: number) {
  const ev = new Event(type, { bubbles: true });
  Object.assign(ev, { clientX: x, clientY: y });
  fireEvent(el, ev);
}

describe("MagneticHero", () => {
  it("keeps one accessible heading and moves words near the pointer, then resets", () => {
    const { container } = render(<MagneticHero words={["Lean", "toward", "you"]} radius={500} pull={10} />);
    expect(screen.getByRole("heading", { name: "Lean toward you" })).toBeInTheDocument();
    const words = container.querySelectorAll("[data-magnetic-word]") as NodeListOf<HTMLElement>;
    expect(words).toHaveLength(3);
    pointer(container.firstElementChild as Element, "pointermove", 40, 40);
    expect(words[0].style.transform).not.toBe("translate(0px, 0px)");
    fireEvent.pointerLeave(container.firstElementChild as Element);
    expect(words[0].style.transform).toBe("translate(0px, 0px)");
  });
});

describe("OrbitHero", () => {
  it("places each item on the ring and counter-rotates it", () => {
    const { container } = render(<OrbitHero title="O" items={[{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C", icon: <i data-testid="ic" /> }]} period={20} />);
    expect(container.querySelectorAll("[data-orbit-item]")).toHaveLength(3);
    expect((container.querySelector("[data-orbit-ring]") as HTMLElement).style.animation).toContain("20s");
    expect(screen.getByTestId("ic")).toBeInTheDocument();
    expect(screen.getByText("B").style.animation).toContain("reverse");
  });
});

describe("SwapHero", () => {
  it("shows the lead, lists every phrase for screen readers, advances and pauses on hover", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", undefined);
    const { container } = render(<SwapHero lead="Design faster" phrases={["with tokens", "with themes"]} interval={1000} />);
    const reel = () => container.querySelector("[data-swap-reel]") as HTMLElement;
    expect(screen.getByText("Design faster")).toBeInTheDocument();
    expect(container.querySelector(".sr-only")).toHaveTextContent("with tokens, with themes");
    act(() => { vi.advanceTimersByTime(1100); });
    expect(reel().style.transform).toBe("translateY(-100%)");
    fireEvent.pointerEnter(container.firstElementChild as Element);
    act(() => { vi.advanceTimersByTime(5000); });
    expect(reel().style.transform).toBe("translateY(-100%)");
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });
});

describe("TiltHero, StickerHero", () => {
  it("TiltHero renders media inside a tilt card", () => {
    render(<TiltHero title="T" media={<img alt="shot" />} />);
    expect(screen.getByAltText("shot")).toBeInTheDocument();
  });
  it("StickerHero renders stickers and remounts them on reset", () => {
    const { container } = render(<StickerHero title="S" stickers={[{ id: "a", label: "One", x: 10, y: 10, rotate: -5 }, { id: "b", label: "Two", x: 60, y: 30 }]} />);
    const before = container.querySelectorAll("[data-sticker]");
    expect(before).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Reset stickers" }));
    const after = container.querySelectorAll("[data-sticker]");
    expect(after).toHaveLength(2);
    expect(after[0]).not.toBe(before[0]);
  });
});

describe("CurtainHero", () => {
  it("clips the before layer by the slider and reports changes", () => {
    const onPositionChange = vi.fn();
    const { container } = render(<CurtainHero title="C" before={<span>B</span>} after={<span>A</span>} defaultPosition={30} onPositionChange={onPositionChange} />);
    const slider = screen.getByRole("slider", { name: "Reveal position" });
    expect(slider).toHaveValue("30");
    expect((container.querySelector("[data-curtain-before]") as HTMLElement).style.clipPath).toBe("inset(0 70% 0 0)");
    fireEvent.change(slider, { target: { value: "80" } });
    expect(onPositionChange).toHaveBeenCalledWith(80);
    expect((container.querySelector("[data-curtain-before]") as HTMLElement).style.clipPath).toBe("inset(0 20% 0 0)");
  });
  it("is controlled when position is passed", () => {
    render(<CurtainHero title="C" before="B" after="A" position={10} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "90" } });
    expect(screen.getByRole("slider")).toHaveValue("10");
  });
});

describe("Odometer", () => {
  it("exposes the real number and builds one column per digit with grouping", () => {
    const { container } = render(<Odometer value={12840} />);
    expect(screen.getByRole("img", { name: "12,840" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-odometer-digit]")).toHaveLength(5);
    const cols = container.querySelectorAll("[data-odometer-digit] > span") as NodeListOf<HTMLElement>;
    expect(cols[0].style.transform).toBe("translateY(-10%)");
    expect(cols[1].style.transform).toBe("translateY(-20%)");
  });
  it("pads, floors and ignores negatives", () => {
    const { container } = render(<Odometer value={-4.7} minDigits={3} grouped={false} />);
    expect(screen.getByRole("img", { name: "0" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-odometer-digit]")).toHaveLength(3);
  });
  it("OdometerHero starts at zero and rolls to the value when visible", () => {
    let cb: IntersectionObserverCallback = () => {};
    class IO {
      constructor(c: IntersectionObserverCallback) { cb = c; }
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", IO);
    render(<OdometerHero title="O" value={500} valueLabel="builds" />);
    expect(screen.getByRole("img", { name: "0" })).toBeInTheDocument();
    act(() => cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    expect(screen.getByRole("img", { name: "500" })).toBeInTheDocument();
    expect(screen.getByText("builds")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });
  it("OdometerHero shows the value at once without IntersectionObserver or with rollOnView off", () => {
    render(<OdometerHero title="O" value={7} valueLabel="x" rollOnView={false} />);
    expect(screen.getByRole("img", { name: "7" })).toBeInTheDocument();
  });
});

describe("RippleHero", () => {
  it("renders the grid and starts a ripple on press", () => {
    const { container } = render(<RippleHero title="R" cols={4} rows={2} />);
    expect(container.querySelectorAll("[data-ripple-dot]")).toHaveLength(8);
    expect((container.querySelector("[data-ripple-dot]") as HTMLElement).style.animation).toBe("");
    pointer(container.firstElementChild as Element, "pointerdown", 10, 10);
    expect((container.querySelector("[data-ripple-dot]") as HTMLElement).style.animation).toContain("goat-ripple-dot");
  });
});
