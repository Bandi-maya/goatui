import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act, waitFor } from "@testing-library/react";
import { AccordionGallery } from "../src/components/accordion-gallery";
import { CurtainRevealGallery } from "../src/components/curtain-reveal-gallery";
import { TriptychGallery } from "../src/components/triptych-gallery";
import { CursorImageTrail } from "../src/components/cursor-image-trail";
import { InfinitePanZoomGallery } from "../src/components/infinite-pan-zoom-gallery";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "three" },
];

describe("AccordionGallery", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders numbered rows with the first open", () => {
    render(<AccordionGallery slides={slides} />);
    expect(screen.getByRole("button", { name: /01 Alpha/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /02 Beta/ })).toHaveAttribute("aria-expanded", "false");
  });

  it("clicking a row opens it and reports", () => {
    const cb = vi.fn();
    render(<AccordionGallery slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: /03 Gamma/ }));
    expect(cb).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: /03 Gamma/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("auto-opens the next row on the interval, hover holds", () => {
    const cb = vi.fn();
    render(<AccordionGallery slides={slides} interval={1000} onIndexChange={cb} />);
    act(() => { vi.advanceTimersByTime(1100); });
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.mouseEnter(screen.getByRole("region", { name: "Accordion gallery" }));
    act(() => { vi.advanceTimersByTime(3000); });
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("renderNote overrides the open row body", () => {
    render(<AccordionGallery slides={slides} renderNote={(s) => `Note for ${s.title}`} />);
    expect(screen.getByText("Note for Alpha")).toBeInTheDocument();
  });
});

describe("CurtainRevealGallery", () => {
  it("renders figures with captions", () => {
    const { container } = render(<CurtainRevealGallery slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(3);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });
});

describe("TriptychGallery", () => {
  it("renders panels and expands the focused one", () => {
    render(<TriptychGallery slides={slides} />);
    const beta = screen.getByRole("button", { name: "Beta" });
    expect(beta.style.flexGrow).toBe("1");
    fireEvent.focus(beta);
    expect(beta.style.flexGrow).toBe("2.4");
    fireEvent.blur(beta);
    expect(beta.style.flexGrow).toBe("1");
  });
});

describe("CursorImageTrail", () => {
  it("spawns prints when the pointer moves far enough", async () => {
    const { container } = render(<CursorImageTrail slides={slides} distance={10} lifetime={4000} />);
    const region = container.querySelector(".touch-pan-y")!;
    fireEvent.pointerMove(region, { clientX: 100, clientY: 100 });
    fireEvent.pointerMove(region, { clientX: 140, clientY: 140 });
    await waitFor(() => expect(container.querySelectorAll("img").length).toBeGreaterThanOrEqual(1));
  });

  it("shows the calm message under reduced motion", () => {
    render(<CursorImageTrail slides={slides} message="Custom message" />);
    expect(screen.getByText("Custom message")).toBeInTheDocument();
  });
});

describe("InfinitePanZoomGallery", () => {
  it("renders scattered photos and zoom controls", () => {
    const { container } = render(<InfinitePanZoomGallery slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
  });
});
