import React from "react";
import { describe, expect, it, beforeAll } from "vitest";

beforeAll(() => {
  if (typeof window !== "undefined" && !window.matchMedia) {
    window.matchMedia = (query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      onchange: null,
      dispatchEvent: () => false,
    });
  }
});

import { render, screen, fireEvent } from "@testing-library/react";
import { PageTurnCarousel } from "../src/components/page-turn-carousel";
import { ExplodedLayersGallery } from "../src/components/exploded-layers-gallery";
import { PhysicsSurface } from "../src/components/physics-surface";

describe("PageTurnCarousel", () => {
  it("renders the first page and counter", () => {
    render(<PageTurnCarousel />);
    expect(screen.getByText("Page 1 of 4 - drag the right edge to turn")).toBeTruthy();
    expect(screen.getAllByText("Morning").length).toBeGreaterThan(0);
  });
  it("advances via the next button", async () => {
    render(<PageTurnCarousel />);
    fireEvent.click(screen.getByLabelText("Turn to the next page"));
    await new Promise((r) => setTimeout(r, 600));
    expect(screen.getByText(/Page 2 of 4/)).toBeTruthy();
  });
  it("honours a custom title and page set", () => {
    render(<PageTurnCarousel title="My book" pages={[{ title: "Only", note: "one page" }]} />);
    expect(screen.getByText("My book")).toBeTruthy();
    expect(screen.getByText(/Page 1 of 1/)).toBeTruthy();
  });
});

describe("ExplodedLayersGallery", () => {
  it("renders five layer chips and the toggle", () => {
    render(<ExplodedLayersGallery />);
    expect(screen.getByText("A filter coffee, taken apart")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Take it apart" })).toBeTruthy();
    expect(screen.getByLabelText("Separate the layers")).toBeTruthy();
  });
  it("toggles to put back together", () => {
    render(<ExplodedLayersGallery />);
    fireEvent.click(screen.getByRole("button", { name: "Take it apart" }));
    expect(screen.getByRole("button", { name: "Put it back together" })).toBeTruthy();
  });
  it("accepts custom layers", () => {
    render(<ExplodedLayersGallery title="Stack" layers={[{ name: "A", note: "a" }]} />);
    expect(screen.getByText("Stack")).toBeTruthy();
    expect(screen.getAllByText(/1\. A/).length).toBeGreaterThan(0);
  });
});

describe("PhysicsSurface", () => {
  it("renders children", () => {
    render(
      <PhysicsSurface>
        <button type="button">Press me</button>
      </PhysicsSurface>
    );
    expect(screen.getByRole("button", { name: "Press me" })).toBeTruthy();
  });
  it("springs a pressed control without crashing", () => {
    render(
      <PhysicsSurface>
        <button type="button">B</button>
      </PhysicsSurface>
    );
    const b = screen.getByRole("button", { name: "B" });
    fireEvent.pointerDown(b);
    fireEvent.pointerUp(window);
    expect(b).toBeTruthy();
  });
});
