import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WheelCarousel } from "../src/components/wheel-carousel";
import { CurveCarousel } from "../src/components/curve-carousel";
import { MemoryDeckCarousel } from "../src/components/memory-deck-carousel";
import { DragStripCarousel } from "../src/components/drag-strip-carousel";
import { CompareSlider } from "../src/components/compare-slider";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha" },
  { src: "b.jpg", alt: "Beta", title: "Beta" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma" },
  { src: "d.jpg", alt: "Delta", title: "Delta" },
];

const wheelItems = [
  { title: "One", description: "first" },
  { title: "Two", description: "second" },
  { title: "Three", description: "third" },
];

describe("WheelCarousel", () => {
  it("renders items and counter", () => {
    render(<WheelCarousel items={wheelItems} />);
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
  });

  it("spins via chevrons and reports index", () => {
    const cb = vi.fn();
    render(<WheelCarousel items={wheelItems} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next item" }));
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous item" }));
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
  });
});

describe("CurveCarousel", () => {
  it("renders centred card and navigates", () => {
    const cb = vi.fn();
    render(<CurveCarousel slides={slides} defaultIndex={1} onIndexChange={cb} />);
    expect(screen.getByRole("region", { name: "Curved carousel" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(cb).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(cb).toHaveBeenCalledWith(1);
  });

  it("dot pick jumps to a card", () => {
    const cb = vi.fn();
    render(<CurveCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("tab", { name: "Go to slide 3" }));
    expect(cb).toHaveBeenCalledWith(2);
  });
});

describe("MemoryDeckCarousel", () => {
  it("renders the deck with the top card labelled", () => {
    render(<MemoryDeckCarousel slides={slides} />);
    expect(screen.getByText("top of deck")).toBeInTheDocument();
    expect(screen.getAllByText(/card \d/)).toHaveLength(3);
  });

  it("cycles the deck and reports the new top", () => {
    const cb = vi.fn();
    render(<MemoryDeckCarousel slides={slides} onTopChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(cb).toHaveBeenCalledWith(0);
  });
});

describe("DragStripCarousel", () => {
  it("renders numbered cards and counter", () => {
    const { container } = render(<DragStripCarousel slides={slides} />);
    expect(container.querySelectorAll("figure")).toHaveLength(4);
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
  });

  it("steps with chevrons and reports index", () => {
    const cb = vi.fn();
    render(<DragStripCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByText("02 / 04")).toBeInTheDocument();
  });
});

describe("CompareSlider", () => {
  it("renders both images, labels and the slider handle", () => {
    render(<CompareSlider before={{ src: "b.jpg", alt: "before" }} after={{ src: "a.jpg", alt: "after" }} />);
    expect(screen.getByText("Before")).toBeInTheDocument();
    expect(screen.getByText("After")).toBeInTheDocument();
    const slider = screen.getByRole("slider", { name: "Comparison position" });
    expect(slider).toHaveAttribute("aria-valuenow", "55");
  });

  it("arrow keys nudge the divider and report the value", () => {
    const cb = vi.fn();
    render(<CompareSlider before={{ src: "b.jpg", alt: "before" }} after={{ src: "a.jpg", alt: "after" }} onValueChange={cb} />);
    const slider = screen.getByRole("slider", { name: "Comparison position" });
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(cb).toHaveBeenCalledWith(59);
    expect(slider).toHaveAttribute("aria-valuenow", "59");
    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "96");
  });

  it("controlled value drives the divider", () => {
    render(<CompareSlider before={{ src: "b.jpg", alt: "b" }} after={{ src: "a.jpg", alt: "a" }} value={30} />);
    expect(screen.getByRole("slider", { name: "Comparison position" })).toHaveAttribute("aria-valuenow", "30");
  });
});
