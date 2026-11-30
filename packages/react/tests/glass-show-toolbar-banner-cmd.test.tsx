import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassCarousel, GlassMeterSet, GlassContextToolbar, GlassVideoCard, GlassPricingToggle, GlassBanner, GlassFaq, GlassCommandPalette } from "../src";
import { GlassCarouselWorker } from "../src/components/glass-carousel-worker";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});


describe("GlassMeterSet", () => {
  it("exposes each meter value", () => {
    render(<GlassMeterSet meters={[{ label: "Design", value: 92 }]} />);
    expect(screen.getByRole("meter", { name: "Design" })).toHaveAttribute("aria-valuenow", "92");
  });
});

describe("GlassContextToolbar", () => {
  it("toggles tools and moves focus with arrows", async () => {
    const onPressedChange = vi.fn();
    render(<GlassContextToolbar label="Format" onPressedChange={onPressedChange} tools={[{ id: "b", label: "Bold", path: "M1 1" }, { id: "i", label: "Italic", path: "M2 2" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(onPressedChange).toHaveBeenCalledWith(["b"]);
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Italic" })).toHaveFocus();
  });
});

describe("GlassVideoCard", () => {
  it("toggles play and pause", async () => {
    const onPlayingChange = vi.fn();
    render(<GlassVideoCard title="Demo" onPlayingChange={onPlayingChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });
});

describe("GlassPricingToggle", () => {
  it("switches price and reports the chosen cycle", async () => {
    const onChoose = vi.fn();
    render(<GlassPricingToggle plan="Pro" onChoose={onChoose} cycles={[{ id: "m", label: "Monthly", price: "$12", note: "mo" }, { id: "y", label: "Yearly", price: "$96", note: "yr" }]} />);
    expect(screen.getByText("$12")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Yearly" }));
    expect(screen.getByText("$96")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Choose plan" }));
    expect(onChoose).toHaveBeenCalledWith("y");
  });
});

describe("GlassBanner", () => {
  it("dismisses", async () => {
    const onDismiss = vi.fn();
    render(<GlassBanner title="New" message="Shipped" onDismiss={onDismiss} />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss banner" }));
    expect(onDismiss).toHaveBeenCalled();
    expect(screen.queryByText("Shipped")).toBeNull();
  });
});

describe("GlassFaq", () => {
  it("opens one answer at a time", async () => {
    render(<GlassFaq items={[{ id: "a", question: "Q1", answer: "A1" }, { id: "b", question: "Q2", answer: "A2" }]} />);
    expect(screen.getByRole("button", { name: "Q1" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: "Q2" }));
    expect(screen.getByRole("button", { name: "Q1" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "Q2" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("GlassCommandPalette", () => {
  it("filters, moves and runs a command with the keyboard", async () => {
    const run = vi.fn();
    render(<GlassCommandPalette defaultOpen commands={[{ id: "a", label: "Open file" }, { id: "b", label: "Toggle theme", onRun: run }]} />);
    await userEvent.type(screen.getByRole("combobox"), "the");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await userEvent.keyboard("{Enter}");
    expect(run).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("opens with Ctrl+K", async () => {
    render(<GlassCommandPalette commands={[{ id: "a", label: "Open file" }]} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const GlassCarousel = GlassCarouselWorker;
  it("wraps with Next and Previous and jumps with dots", async () => {
    const onIndexChange = vi.fn();
    render(<GlassCarousel label="Feat" onIndexChange={onIndexChange} slides={[{ id: "a", title: "A" }, { id: "b", title: "B" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(screen.getByText("B")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText("A")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Go to slide 2/ }));
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
  });
});
