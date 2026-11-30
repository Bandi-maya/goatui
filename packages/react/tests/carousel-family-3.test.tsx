import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { RingCarousel } from "../src/components/ring-carousel";
import { CubeCarousel } from "../src/components/cube-carousel";
import { AutoplayCarousel } from "../src/components/autoplay-carousel";
import { FlipCarousel } from "../src/components/flip-carousel";
import { DepthCarousel } from "../src/components/depth-carousel";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "one" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "two" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "three" },
  { src: "d.jpg", alt: "Delta", title: "Delta", tag: "four" },
];

describe("RingCarousel", () => {
  it("renders panels and counter", () => {
    render(<RingCarousel slides={slides} />);
    expect(screen.getByRole("region", { name: "Ring carousel" })).toBeInTheDocument();
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(4);
  });

  it("advances and wraps on chevrons", () => {
    const cb = vi.fn();
    render(<RingCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous panel" }));
    expect(screen.getByText("4 / 4")).toBeInTheDocument();
    expect(cb).toHaveBeenCalledWith(3);
    fireEvent.click(screen.getByRole("button", { name: "Next panel" }));
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
  });
});

describe("CubeCarousel", () => {
  it("renders all faces with captions", () => {
    render(<CubeCarousel slides={slides} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(4);
  });

  it("tumbles via up/down buttons and dot pick", () => {
    const cb = vi.fn();
    render(<CubeCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next side" }));
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous side" }));
    expect(cb).toHaveBeenCalledWith(0);
  });
});

describe("AutoplayCarousel", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders counter and controls", () => {
    render(<AutoplayCarousel slides={slides} />);
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause autoplay" })).toBeInTheDocument();
  });

  it("advances on the interval and pauses on hover", () => {
    const cb = vi.fn();
    render(<AutoplayCarousel slides={slides} interval={1000} onIndexChange={cb} />);
    act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.getByText("02 / 04")).toBeInTheDocument();
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.pointerEnter(screen.getByRole("region", { name: "Autoplay carousel" }));
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByText("02 / 04")).toBeInTheDocument();
  });

  it("toggles play/pause and manual nav works while paused", () => {
    render(<AutoplayCarousel slides={slides} interval={1000} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause autoplay" }));
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("02 / 04")).toBeInTheDocument();
  });
});

describe("FlipCarousel", () => {
  it("renders counter and both faces", () => {
    render(<FlipCarousel slides={slides} />);
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    expect(screen.getAllByRole("img").length).toBeGreaterThanOrEqual(2);
  });

  it("flips forward and reports index", () => {
    const cb = vi.fn();
    render(<FlipCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next card" }));
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
  });
});

describe("DepthCarousel", () => {
  it("renders slides and dots", () => {
    const { container } = render(<DepthCarousel slides={slides} />);
    expect(screen.getByRole("region", { name: "Depth of field carousel" })).toBeInTheDocument();
    expect(container.querySelectorAll("img")).toHaveLength(4);
  });

  it("navigates via buttons and dots", () => {
    const cb = vi.fn();
    render(<DepthCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(cb).toHaveBeenCalledWith(0);
    const dots = screen.getAllByRole("tab", { name: /Go to slide/ });
    expect(dots).toHaveLength(4);
    fireEvent.click(dots[2]);
    expect(cb).toHaveBeenCalledWith(2);
  });
});
