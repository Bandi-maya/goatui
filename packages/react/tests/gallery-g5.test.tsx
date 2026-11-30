import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { PointSphere } from "../src/components/point-sphere";
import { FieldDots } from "../src/components/field-dots";
import { ParticlesBackground } from "../src/components/particles-background";
import { ParticlesHero } from "../src/components/particles-hero";
import { ScrollVelocitySkew } from "../src/components/scroll-velocity-skew";
import { SwipeActionsRow } from "../src/components/swipe-actions-row";
import { CommandPaletteHero } from "../src/components/command-palette-hero";
import { ChipMarqueeHero } from "../src/components/chip-marquee-hero";
import { prefersReducedMotion, readToken } from "../src/lib/use-canvas-loop";

function mockCtx() {
  const calls: Record<string, number> = {};
  const ctx = new Proxy({} as Record<string, unknown>, {
    get: (t, k: string) => {
      if (k in t) return t[k];
      return (...a: unknown[]) => { calls[k] = (calls[k] ?? 0) + 1; void a; };
    },
    set: (t, k: string, v) => { t[k] = v; return true; },
  });
  return { ctx, calls };
}

describe("canvas components", () => {
  let calls: Record<string, number>;
  let raf: ((t: number) => void)[];
  beforeEach(() => {
    const m = mockCtx();
    calls = m.calls;
    raf = [];
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(m.ctx as unknown as CanvasRenderingContext2D);
    vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => { raf.push(cb); return raf.length; });
    vi.stubGlobal("cancelAnimationFrame", () => {});
  });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it("PointSphere draws one dot per point and keeps looping when animated", () => {
    render(<PointSphere count={30} />);
    act(() => { raf.shift()?.(0); });
    expect(calls.arc).toBe(30);
    expect(raf.length).toBe(1);
  });
  it("PointSphere draws a single still frame when animated is false and exposes its label", () => {
    render(<PointSphere count={10} animated={false} label="Rotating globe" />);
    act(() => { raf.shift()?.(0); });
    expect(calls.arc).toBe(10);
    expect(raf.length).toBe(0);
    expect(screen.getByRole("img", { name: "Rotating globe" })).toBeInTheDocument();
  });
  it("PointSphere canvas is aria-hidden without a label", () => {
    const { container } = render(<PointSphere count={5} />);
    expect(container.querySelector("canvas")).toHaveAttribute("aria-hidden", "true");
  });
  it("reduced motion draws one still frame", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    expect(prefersReducedMotion()).toBe(true);
    render(<PointSphere count={8} />);
    act(() => { raf.shift()?.(0); });
    expect(calls.arc).toBe(8);
    expect(raf.length).toBe(0);
  });
  it("FieldDots draws a grid of dots and renders children above the canvas", () => {
    const { container } = render(<FieldDots spacing={100} className="h-[200px] w-[300px]">content</FieldDots>);
    act(() => { raf.shift()?.(0); });
    expect(calls.arc).toBeGreaterThan(0);
    expect(screen.getByText("content")).toBeInTheDocument();
    expect(container.querySelector("canvas")).toHaveAttribute("aria-hidden", "true");
    fireEvent.pointerLeave(container.firstElementChild as Element);
  });
  it("ParticlesBackground draws particles, and links only when linkDistance is set", () => {
    render(<ParticlesBackground count={12} linkDistance={0} />);
    act(() => { raf.shift()?.(0); });
    expect(calls.arc).toBe(12);
    expect(calls.lineTo ?? 0).toBe(0);
  });
  it("readToken falls back to grey when the token is missing", () => {
    const el = document.createElement("div");
    expect(readToken(el, "primary", 0.5)).toBe("rgba(128,128,128,0.5)");
    document.documentElement.style.setProperty("--goat-primary", "217 91% 60%");
    expect(readToken(document.documentElement, "primary", 0.5)).toBe("hsl(217 91% 60% / 0.5)");
    document.documentElement.style.removeProperty("--goat-primary");
  });
});

describe("ScrollVelocitySkew", () => {
  it("renders children and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<ScrollVelocitySkew ref={ref} className="p-2">skew</ScrollVelocitySkew>);
    expect(screen.getByText("skew")).toBe(ref.current);
    expect(ref.current).toHaveClass("p-2");
  });
});

describe("SwipeActionsRow", () => {
  const mk = (extra: Partial<React.ComponentProps<typeof SwipeActionsRow>> = {}) => {
    const onDelete = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <SwipeActionsRow actions={[{ id: "arch", label: "Archive", onSelect: vi.fn() }, { id: "del", label: "Delete", tone: "destructive", onSelect: onDelete }]} onOpenChange={onOpenChange} {...extra}>
        Message
      </SwipeActionsRow>
    );
    return { onDelete, onOpenChange };
  };
  it("keeps actions out of the tab order until opened with the keyboard toggle", () => {
    const { onOpenChange } = mk();
    expect(screen.getByRole("button", { name: "Delete", hidden: true })).toHaveAttribute("tabindex", "-1");
    const toggle = screen.getByRole("button", { name: "More actions" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Delete" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("button", { name: "Hide actions" })).toHaveAttribute("aria-expanded", "true");
  });
  it("runs the action and closes", () => {
    const { onDelete, onOpenChange } = mk({ defaultOpen: true });
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "More actions" })).toHaveAttribute("aria-expanded", "false");
  });
  it("is controlled when open is passed and destructive action is coloured", () => {
    mk({ open: false });
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    expect(screen.getByRole("button", { name: "More actions" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete", hidden: true })).toHaveClass("bg-destructive");
  });
});


