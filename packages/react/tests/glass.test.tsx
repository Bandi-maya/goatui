import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { GlassPanel, GlassButton, LiquidGlassProvider, sdfRRx, sdfCirc, GLASS_RECIPES } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  // jsdom has no canvas; a null context makes the stage skip painting.
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

describe("sdf", () => {
  it("is negative inside and positive outside", () => {
    const rr = sdfRRx(50, 50, 40, 20, 10);
    expect(rr(50, 50)).toBeLessThan(0);
    expect(rr(120, 50)).toBeGreaterThan(0);
    expect(sdfCirc(0, 0, 10)(3, 4)).toBeLessThan(0);
    expect(sdfCirc(0, 0, 10)(30, 40)).toBeGreaterThan(0);
  });
  it("exposes the four recipes", () => {
    expect(Object.keys(GLASS_RECIPES).sort()).toEqual(["cap", "capPair", "capSel", "strip"]);
  });
});

describe("glass components", () => {
  it("GlassPanel renders children over a stage", () => {
    render(<GlassPanel>Hello</GlassPanel>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(document.querySelector("[data-glass-stage]")).not.toBeNull();
  });
  it("GlassButton is a real button", () => {
    const fn = vi.fn();
    render(<GlassButton onClick={fn}>Go</GlassButton>);
    screen.getByRole("button", { name: "Go" }).click();
    expect(fn).toHaveBeenCalled();
  });
  it("Provider injects the four filters", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      createImageData: () => ({ data: new Uint8ClampedArray(256 * 256 * 4) }),
      putImageData: () => {},
    } as never);
    const { container } = render(<LiquidGlassProvider><span>x</span></LiquidGlassProvider>);
    await vi.waitFor(() => expect(container.querySelectorAll("filter")).toHaveLength(4));
  });
});

describe("Provider without canvas", () => {
  it("renders children and no filters instead of throwing", () => {
    const { container } = render(<LiquidGlassProvider><span>kid</span></LiquidGlassProvider>);
    expect(screen.getByText("kid")).toBeInTheDocument();
    expect(container.querySelectorAll("filter")).toHaveLength(0);
  });
});
