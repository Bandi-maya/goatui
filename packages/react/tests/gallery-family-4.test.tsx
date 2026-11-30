import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { DiamondGallery } from "../src/components/diamond-gallery";
import { MovingBentoGallery } from "../src/components/moving-bento-gallery";
import { DynamicGridGallery } from "../src/components/dynamic-grid-gallery";
import { PolaroidFanGallery } from "../src/components/polaroid-fan-gallery";
import { HedgerowParallaxGallery } from "../src/components/hedgerow-parallax-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha" },
  { src: "b.jpg", alt: "Beta", title: "Beta" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma" },
  { src: "d.jpg", alt: "Delta", title: "Delta" },
  { src: "e.jpg", alt: "Epsilon", title: "Epsilon" },
  { src: "f.jpg", alt: "Zeta", title: "Zeta" },
];

describe("DiamondGallery", () => {
  it("lays out rows 2/3 with diamond clips", () => {
    const { container } = render(<DiamondGallery slides={slides.slice(0, 5)} />);
    expect(container.querySelectorAll("figure")).toHaveLength(5);
    expect(container.querySelectorAll("[class*='clip-path']")).toHaveLength(5);
    expect(screen.getByText(/Diamonds land one by one/)).toBeInTheDocument();
  });
});

describe("MovingBentoGallery", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders tiles with the first spanning 2x2", () => {
    const { container } = render(<MovingBentoGallery slides={slides.slice(0, 5)} />);
    const figs = container.querySelectorAll("figure");
    expect(figs).toHaveLength(5);
    expect(figs[0].className).toContain("col-span-2");
  });

  it("shuffles on the interval", () => {
    const { container } = render(<MovingBentoGallery slides={slides.slice(0, 5)} interval={1000} />);
    act(() => { vi.advanceTimersByTime(1100); });
    const captions = container.querySelectorAll("figcaption");
    expect(captions[0].textContent).toBe("Beta");
  });
});

describe("DynamicGridGallery", () => {
  it("renders rows of buttons", () => {
    render(<DynamicGridGallery slides={slides} />);
    expect(screen.getAllByRole("button")).toHaveLength(6);
    expect(screen.getByRole("button", { name: "Alpha" })).toBeInTheDocument();
  });

  it("hover marks the caption visible", () => {
    render(<DynamicGridGallery slides={slides} />);
    const btn = screen.getByRole("button", { name: "Gamma" });
    fireEvent.mouseEnter(btn);
    const caption = btn.querySelector("span")!;
    expect(caption.className).toContain("opacity-100");
    fireEvent.mouseLeave(btn);
    expect(caption.className).toContain("opacity-0");
  });
});

describe("PolaroidFanGallery", () => {
  it("renders the pile as a focusable group", () => {
    const { container } = render(<PolaroidFanGallery slides={slides.slice(0, 5)} />);
    expect(container.querySelectorAll("figure")).toHaveLength(5);
    expect(screen.getByRole("group", { name: /focus to fan/i })).toBeInTheDocument();
  });
});

describe("HedgerowParallaxGallery", () => {
  it("splits photos across three columns", () => {
    const { container } = render(<HedgerowParallaxGallery slides={slides} />);
    const cols = container.querySelectorAll(".grid > div");
    expect(cols).toHaveLength(3);
    expect(cols[0].querySelectorAll("figure")).toHaveLength(2);
    expect(screen.getByText(/drift at their own pace/)).toBeInTheDocument();
  });
});
