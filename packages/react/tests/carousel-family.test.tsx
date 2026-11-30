import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PeekCarousel } from "../src/components/peek-carousel";
import { CoverflowCarousel } from "../src/components/coverflow-carousel";
import { CardStackCarousel } from "../src/components/card-stack-carousel";
import { ParallaxCarousel } from "../src/components/parallax-carousel";
import { FadeCarousel } from "../src/components/fade-carousel";

const slides = [
  { src: "/a.jpg", alt: "First", title: "Alpha", tag: "One" },
  { src: "/b.jpg", alt: "Second", title: "Beta", tag: "Two" },
  { src: "/c.jpg", alt: "Third", title: "Gamma", tag: "Three" },
];

describe("PeekCarousel", () => {
  it("renders every slide image with its alt", () => {
    render(<PeekCarousel slides={slides} />);
    expect(screen.getByAltText("First")).toBeInTheDocument();
    expect(screen.getByAltText("Third")).toBeInTheDocument();
  });

  it("exposes a carousel region and slide dots", () => {
    render(<PeekCarousel slides={slides} aria-label="Photos" />);
    expect(screen.getByRole("region", { name: "Photos" })).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(3);
    expect(screen.getByRole("tab", { name: "Go to slide 1" })).toHaveAttribute("aria-selected", "true");
  });

  it("merges className last and forwards the ref", () => {
    const ref = { current: null as HTMLElement | null };
    render(<PeekCarousel ref={ref} slides={slides} className="mt-6" />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current).toHaveClass("mt-6");
  });
});

describe("CoverflowCarousel", () => {
  it("moves focus with the next button and reports the index", () => {
    const onIndexChange = vi.fn();
    render(<CoverflowCarousel slides={slides} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("wraps past the last slide", () => {
    const onIndexChange = vi.fn();
    render(<CoverflowCarousel slides={slides} defaultIndex={2} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });

  it("supports arrow keys on the region", () => {
    const onIndexChange = vi.fn();
    render(<CoverflowCarousel slides={slides} onIndexChange={onIndexChange} aria-label="Cover" />);
    fireEvent.keyDown(screen.getByRole("region", { name: "Cover" }), { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });
});

describe("CardStackCarousel", () => {
  it("renders the top cards and a live swipe counter", () => {
    render(<CardStackCarousel slides={slides} />);
    expect(screen.getByAltText("First")).toBeInTheDocument();
    expect(screen.getByText("0 swiped")).toBeInTheDocument();
  });

  it("counts a dismiss click", () => {
    render(<CardStackCarousel slides={slides} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss card" }));
    expect(screen.getByText("1 swiped")).toBeInTheDocument();
  });

  it("merges className last", () => {
    const ref = { current: null as HTMLElement | null };
    render(<CardStackCarousel ref={ref} slides={slides} className="mx-auto" />);
    expect(ref.current).toHaveClass("mx-auto");
  });
});

describe("ParallaxCarousel", () => {
  it("renders the slide counter and captions", () => {
    render(<ParallaxCarousel slides={slides} />);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toBeInTheDocument();
  });

  it("advances via the next button", () => {
    const onIndexChange = vi.fn();
    render(<ParallaxCarousel slides={slides} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });
});

describe("FadeCarousel", () => {
  it("renders the active slide and progress buttons", () => {
    render(<FadeCarousel slides={slides} defaultPaused />);
    expect(screen.getByAltText("First")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(3);
  });

  it("toggles the autoplay button label", () => {
    render(<FadeCarousel slides={slides} />);
    const toggle = screen.getByRole("button", { name: "Pause autoplay" });
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Start autoplay" })).toBeInTheDocument();
  });

  it("jumps to a slide from its progress button", () => {
    const onIndexChange = vi.fn();
    render(<FadeCarousel slides={slides} defaultPaused onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Go to slide 3" }));
    expect(onIndexChange).toHaveBeenCalledWith(2);
  });
});
