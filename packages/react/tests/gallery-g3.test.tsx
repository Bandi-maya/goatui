import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { StripesBackground } from "../src/components/stripes-background";
import { SunburstBackground } from "../src/components/sunburst-background";
import { BokehBackground } from "../src/components/bokeh-background";
import { NoiseBackground } from "../src/components/noise-background";
import { CornerBracketsBackground } from "../src/components/corner-brackets-background";
import { FlipRevealCard } from "../src/components/flip-reveal-card";
import { LongPressConfirm } from "../src/components/long-press-confirm";
import { CopyChip } from "../src/components/copy-chip";
import { DismissChip } from "../src/components/dismiss-chip";
import { ScrollSpyDots } from "../src/components/scroll-spy-dots";
import { HoverPreviewList } from "../src/components/hover-preview-list";
import { ReorderList } from "../src/components/reorder-list";
import { StickyStackCards } from "../src/components/sticky-stack-cards";
import { RetroGridHero } from "../src/components/retro-grid-hero";
import { DualToneHero } from "../src/components/dual-tone-hero";
import { PanelHero } from "../src/components/panel-hero";
import { GridOrbHero } from "../src/components/grid-orb-hero";
import { LongPressConfirmWorker } from "../src/components/long-press-confirm-worker";
import { ReorderListWorker } from "../src/components/reorder-list-worker";

describe("G3 backgrounds", () => {
  it("stripes use the angle and width props", () => {
    const { container } = render(<StripesBackground angle={30} width={3} gap={9} className="h-8" />);
    const s = (container.querySelector("[data-stripes]") as HTMLElement).style.backgroundImage;
    expect(s).toContain("30deg");
    expect(s).toContain("3px");
    expect(s).toContain("12px");
    expect(container.firstElementChild).toHaveClass("h-8");
  });
  it("bokeh is deterministic and honors count", () => {
    const a = render(<BokehBackground count={5} seed={1} />);
    const b = render(<BokehBackground count={5} seed={1} />);
    expect(a.container.querySelectorAll("[data-bokeh]")).toHaveLength(5);
    expect(a.container.innerHTML).toBe(b.container.innerHTML);
  });
  it("noise and corner brackets render decorative aria-hidden layers", () => {
    const n = render(<NoiseBackground opacity={0.3}>x</NoiseBackground>);
    expect(n.container.querySelector("[data-noise]")).toHaveAttribute("aria-hidden", "true");
    expect((n.container.querySelector("[data-noise]") as HTMLElement).style.opacity).toBe("0.3");
    const c = render(<CornerBracketsBackground length={30} thickness={2} />);
    const brackets = c.container.querySelectorAll("[data-bracket]");
    expect(brackets).toHaveLength(4);
    expect((brackets[0] as HTMLElement).style.borderTopWidth).toBe("2px");
    expect((brackets[0] as HTMLElement).style.width).toBe("30px");
  });
});

describe("FlipRevealCard", () => {
  it("toggles uncontrolled, reports changes and marks hidden face", () => {
    const onFlippedChange = vi.fn();
    render(<FlipRevealCard front="F" back="B" onFlippedChange={onFlippedChange} />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(onFlippedChange).toHaveBeenCalledWith(true);
    expect(btn.style.transform).toContain("180deg");
  });
  it("is controlled when flipped is given, and flips on hover when asked", () => {
    const onFlippedChange = vi.fn();
    const { container } = render(<FlipRevealCard front="F" back="B" flipped={false} onFlippedChange={onFlippedChange} flipOnHover />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    fireEvent.pointerEnter(container.firstElementChild as Element);
    expect(onFlippedChange).toHaveBeenLastCalledWith(true);
  });
});


describe("CopyChip", () => {
  it("writes to the clipboard, announces copied and resets", async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    const onCopied = vi.fn();
    render(<CopyChip value="npm i goat" onCopied={onCopied} resetAfter={100} />);
    await act(async () => { fireEvent.click(screen.getByRole("button")); });
    expect(writeText).toHaveBeenCalledWith("npm i goat");
    expect(onCopied).toHaveBeenCalledWith("npm i goat");
    expect(screen.getByText("Copied")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(150); });
    expect(screen.queryByText("Copied")).toBeNull();
    vi.useRealTimers();
  });
  it("shows no copied state when the clipboard fails", async () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: vi.fn().mockRejectedValue(new Error("no")) }, configurable: true });
    render(<CopyChip value="x">label</CopyChip>);
    await act(async () => { fireEvent.click(screen.getByRole("button")); });
    expect(screen.queryByText("Copied")).toBeNull();
    expect(screen.getByText("label")).toBeInTheDocument();
  });
});

describe("DismissChip", () => {
  it("dismisses from the close button", () => {
    const onDismiss = vi.fn();
    render(<DismissChip onDismiss={onDismiss} dismissLabel="Remove tag">tag</DismissChip>);
    fireEvent.click(screen.getByRole("button", { name: "Remove tag" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.getByText("tag")).toBeInTheDocument();
  });
});

describe("ScrollSpyDots", () => {
  it("is controlled by active", () => {
    render(<ScrollSpyDots items={[{ id: "a", label: "A" }, { id: "b", label: "B" }]} active="b" />);
    expect(screen.getByRole("button", { name: "B" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "A" })).not.toHaveAttribute("aria-current");
  });
});

describe("HoverPreviewList", () => {
  it("shows the first preview, switches on hover and focus, and selects on click", () => {
    const onSelect = vi.fn();
    const { container } = render(<HoverPreviewList onSelect={onSelect} items={[{ id: "1", title: "One", preview: "P1" }, { id: "2", title: "Two", preview: "P2" }]} />);
    const preview = () => container.querySelector("[data-preview]") as HTMLElement;
    expect(preview()).toHaveTextContent("P1");
    fireEvent.pointerEnter(screen.getByText("Two"));
    expect(preview()).toHaveTextContent("P2");
    fireEvent.focus(screen.getByText("One"));
    expect(preview()).toHaveTextContent("P1");
    fireEvent.click(screen.getByText("Two"));
    expect(onSelect).toHaveBeenCalledWith("2");
  });
});


describe("StickyStackCards", () => {
  it("offsets each card by step", () => {
    const { container } = render(<StickyStackCards top={10} step={5} cards={["a", "b", "c"]} />);
    const cards = container.querySelectorAll("[data-stack-card]");
    expect(cards).toHaveLength(3);
    expect((cards[2] as HTMLElement).style.top).toBe("20px");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ReorderList = ReorderListWorker;
  const items = [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }];
  const LongPressConfirm = LongPressConfirmWorker;
  it("confirms only after the hold, not on release or click", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<LongPressConfirm duration={500} onConfirm={onConfirm}>Delete</LongPressConfirm>);
    const b = screen.getByRole("button", { name: "Delete" });
    fireEvent.click(b);
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.pointerDown(b);
    expect(b).toHaveAttribute("data-holding", "true");
    act(() => { vi.advanceTimersByTime(200); });
    fireEvent.pointerUp(b);
    act(() => { vi.advanceTimersByTime(600); });
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.pointerDown(b);
    act(() => { vi.advanceTimersByTime(550); });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("supports keyboard hold and ignores disabled", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    const { rerender } = render(<LongPressConfirm duration={300} onConfirm={onConfirm}>Go</LongPressConfirm>);
    const b = screen.getByRole("button");
    fireEvent.keyDown(b, { key: "Enter" });
    act(() => { vi.advanceTimersByTime(350); });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    rerender(<LongPressConfirm duration={300} disabled onConfirm={onConfirm}>Go</LongPressConfirm>);
    fireEvent.pointerDown(screen.getByRole("button"));
    act(() => { vi.advanceTimersByTime(350); });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("moves rows with the buttons and disables the ends", () => {
    const onItemsChange = vi.fn();
    render(<ReorderList items={items} onItemsChange={onItemsChange} />);
    const ups = screen.getAllByRole("button", { name: "Move up" });
    const downs = screen.getAllByRole("button", { name: "Move down" });
    expect(ups[0]).toBeDisabled();
    expect(downs[2]).toBeDisabled();
    fireEvent.click(downs[0]);
    expect(onItemsChange.mock.calls[0][0].map((i: { id: string }) => i.id)).toEqual(["b", "a", "c"]);
    fireEvent.click(ups[2]);
    expect(onItemsChange.mock.calls[1][0].map((i: { id: string }) => i.id)).toEqual(["a", "c", "b"]);
  });
});
