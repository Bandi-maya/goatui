import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act, waitFor } from "@testing-library/react";
import { ExpandCardsCarousel } from "../src/components/expand-cards-carousel";
import { FreeScrollMediaStrip } from "../src/components/free-scroll-media-strip";
import { FilterPillStrip } from "../src/components/filter-pill-strip";
import { KenBurnsCarousel } from "../src/components/ken-burns-carousel";

const slides = [
  { src: "a.jpg", alt: "Alpha", title: "Alpha", tag: "city" },
  { src: "b.jpg", alt: "Beta", title: "Beta", tag: "nature" },
  { src: "c.jpg", alt: "Gamma", title: "Gamma", tag: "city" },
];

describe("ExpandCardsCarousel", () => {
  it("renders the strip cards", () => {
    render(<ExpandCardsCarousel slides={slides} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /tap to expand/i }).length).toBeGreaterThanOrEqual(1);
  });

  it("opens a dialog on tap and closes with Escape", async () => {
    render(<ExpandCardsCarousel slides={slides} />);
    fireEvent.click(screen.getByText("Alpha"));
    expect(screen.getByRole("dialog", { name: "Alpha" })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("navigates inside the dialog", async () => {
    render(<ExpandCardsCarousel slides={slides} />);
    fireEvent.click(screen.getByText("Alpha"));
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByRole("dialog", { name: "Beta" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("FreeScrollMediaStrip", () => {
  it("renders all cards with varied widths", () => {
    const { container } = render(<FreeScrollMediaStrip slides={slides} />);
    const figs = container.querySelectorAll("figure");
    expect(figs).toHaveLength(3);
    expect((figs[0] as HTMLElement).style.width).toBe("210px");
    expect((figs[1] as HTMLElement).style.width).toBe("150px");
  });
});

describe("FilterPillStrip", () => {
  it("renders pills from tags plus All", () => {
    render(<FilterPillStrip slides={slides} />);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "city" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "nature" })).toBeInTheDocument();
  });

  it("filters the grid when a pill is picked", async () => {
    const cb = vi.fn();
    render(<FilterPillStrip slides={slides} onTagChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "nature" }));
    expect(cb).toHaveBeenCalledWith("nature");
    await waitFor(() => expect(screen.queryByText("Alpha")).not.toBeInTheDocument());
    expect(screen.getAllByText("Beta").length).toBeGreaterThanOrEqual(1);
  });
});

describe("KenBurnsCarousel", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders the first slide and counter", () => {
    render(<KenBurnsCarousel slides={slides} />);
    expect(screen.getByText("01 / 03")).toBeInTheDocument();
  });

  it("autoplays on the interval and pauses on hover", () => {
    const cb = vi.fn();
    render(<KenBurnsCarousel slides={slides} interval={1000} onIndexChange={cb} />);
    act(() => { vi.advanceTimersByTime(1100); });
    expect(cb).toHaveBeenCalledWith(1);
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
    fireEvent.mouseEnter(screen.getByRole("region", { name: "Ken Burns carousel" }));
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByText("02 / 03")).toBeInTheDocument();
  });

  it("chevrons navigate and wrap", () => {
    const cb = vi.fn();
    render(<KenBurnsCarousel slides={slides} onIndexChange={cb} />);
    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(cb).toHaveBeenCalledWith(2);
    expect(screen.getByText("03 / 03")).toBeInTheDocument();
  });
});
