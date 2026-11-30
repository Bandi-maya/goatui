import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { PagedGridCarousel } from "../src/components/paged-grid-carousel";
import { StoriesProgressCarousel } from "../src/components/stories-progress-carousel";
import { TimelineSlider } from "../src/components/timeline-slider";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "x" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "x" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "x" },
  { src: "d.jpg", alt: "Delta", title: "Delta", tag: "x" },
  { src: "e.jpg", alt: "Epsilon", title: "Epsilon", tag: "x" },
];

describe("PagedGridCarousel", () => {
  it("renders the first page of four cards", () => {
    render(<PagedGridCarousel slides={slides} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Delta")).toBeInTheDocument();
  });

  it("pages forward and reports the page", () => {
    const cb = vi.fn();
    render(<PagedGridCarousel slides={slides} onPageChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(cb).toHaveBeenCalledWith(0);
  });

  it("wraps pages around", () => {
    const cb = vi.fn();
    render(<PagedGridCarousel slides={slides} onPageChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(cb).toHaveBeenCalledWith(1);
  });
});

describe("StoriesProgressCarousel", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders story content and segments", () => {
    const { container } = render(<StoriesProgressCarousel slides={slides} brand={{ initials: "G", name: "goat.ui", meta: "2h" }} />);
    expect(screen.getByText("goat.ui")).toBeInTheDocument();
    expect(container.querySelectorAll(".bg-white\\/30")).toHaveLength(5);
  });

  it("chevrons navigate", () => {
    const cb = vi.fn();
    render(<StoriesProgressCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(cb).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Previous story" }));
    expect(cb).toHaveBeenCalledWith(0);
  });
});

describe("TimelineSlider", () => {
  const items = [
    { label: "2019", note: "First ship." },
    { label: "2020", note: "Tokens." },
    { label: "2021", note: "Springs." },
  ];

  it("renders the active entry and rail", () => {
    render(<TimelineSlider items={items} slides={slides} />);
    expect(screen.getAllByText("2019").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole("tab", { name: "2020" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "2019" })).toHaveAttribute("aria-selected", "true");
  });

  it("picking a rail pill switches the entry", () => {
    const cb = vi.fn();
    render(<TimelineSlider items={items} slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("tab", { name: "2021" }));
    expect(cb).toHaveBeenCalledWith(2);
    expect(screen.getByText("Springs.")).toBeInTheDocument();
  });

  it("chevrons move along the rail and wrap", () => {
    const cb = vi.fn();
    render(<TimelineSlider items={items} slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous entry" }));
    expect(cb).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Next entry" }));
    expect(cb).toHaveBeenCalledWith(0);
  });
});
