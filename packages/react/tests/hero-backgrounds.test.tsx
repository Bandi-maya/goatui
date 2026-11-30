import React from "react";
import { describe, expect, it, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CommandPaletteHero } from "../src/components/command-palette-hero";
import { SunburstRaysBackground } from "../src/components/sunburst-rays-background";
import { PixelDissolveBackground } from "../src/components/pixel-dissolve-background";
import { AnimatedMeshBackground } from "../src/components/animated-mesh-background";
import { SwirlBackground } from "../src/components/swirl-background";
import { DitheredGradientBackground } from "../src/components/dithered-gradient-background";

beforeAll(() => {
  if (typeof window !== "undefined" && !window.matchMedia) {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      onchange: null,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
  }
  if (typeof window !== "undefined" && !(window as unknown as { IntersectionObserver?: unknown }).IntersectionObserver) {
    const stub = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = stub;
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = stub;
  }
});

describe("CommandPaletteHero", () => {
  it("renders the headline and all six commands", () => {
    render(<CommandPaletteHero />);
    expect(screen.getByText("Every component, one shortcut away")).toBeTruthy();
    expect(screen.getAllByRole("option")).toHaveLength(6);
  });
  it("filters and runs with the keyboard", () => {
    const ran: string[] = [];
    render(<CommandPaletteHero onRun={(l) => ran.push(l)} />);
    const input = screen.getByLabelText("Command palette search");
    fireEvent.change(input, { target: { value: "dark" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(ran).toEqual(["Toggle dark mode"]);
    expect(screen.getByText("Ran: Toggle dark mode")).toBeTruthy();
  });
  it("shows the empty state", () => {
    render(<CommandPaletteHero />);
    fireEvent.change(screen.getByLabelText("Command palette search"), { target: { value: "zzz" } });
    expect(screen.getByText(/No commands match/)).toBeTruthy();
  });
  it("honours custom copy and commands", () => {
    render(<CommandPaletteHero headline="Hi" commands={[{ group: "G", label: "Only one" }]} />);
    expect(screen.getByText("Hi")).toBeTruthy();
    expect(screen.getAllByRole("option")).toHaveLength(1);
  });
});

describe("Backgrounds B/C", () => {
  it("SunburstRaysBackground renders title and label", () => {
    render(<SunburstRaysBackground />);
    expect(screen.getByText("Sunburst rays")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Sunburst rays background" })).toBeTruthy();
  });
  it("PixelDissolveBackground renders", () => {
    render(<PixelDissolveBackground sub="custom sub" />);
    expect(screen.getByText("custom sub")).toBeTruthy();
  });
  it("AnimatedMeshBackground renders (canvas context absent in jsdom)", () => {
    render(<AnimatedMeshBackground />);
    expect(screen.getByRole("img", { name: "Animated mesh gradient background" })).toBeTruthy();
  });
  it("SwirlBackground renders", () => {
    render(<SwirlBackground />);
    expect(screen.getByText("Swirl")).toBeTruthy();
  });
  it("DitheredGradientBackground renders", () => {
    render(<DitheredGradientBackground />);
    expect(screen.getByRole("img", { name: "Dithered gradient background" })).toBeTruthy();
  });
  it("accepts children instead of the sample copy", () => {
    render(
      <SunburstRaysBackground>
        <p>overlay</p>
      </SunburstRaysBackground>
    );
    expect(screen.getByText("overlay")).toBeTruthy();
    expect(screen.queryByText("Sunburst rays")).toBeNull();
  });
});
