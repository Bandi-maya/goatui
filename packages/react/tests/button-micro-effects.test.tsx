import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { DepthPressButton } from "../src/components/depth-press-button";
import { ArrowSlideButton } from "../src/components/arrow-slide-button";
import { HoverIconButton } from "../src/components/hover-icon-button";
import { SplitLabelButton } from "../src/components/split-label-button";
import { TickBurstButton } from "../src/components/tick-burst-button";
import { HeartPopButton } from "../src/components/heart-pop-button";
import { NudgeLabelButton } from "../src/components/nudge-label-button";
import { ClickRingButton } from "../src/components/click-ring-button";
import { FlashConfirmButton } from "../src/components/flash-confirm-button";
import { ArmConfirmButton } from "../src/components/arm-confirm-button";
import { LabelSlideSwitch } from "../src/components/label-slide-switch";
import { CopySwipeButton } from "../src/components/copy-swipe-button";

describe("DepthPressButton", () => {
  it("sinks while pressed", () => {
    render(<DepthPressButton>Push</DepthPressButton>);
    const btn = screen.getByRole("button", { name: "Push" });
    expect(btn).toHaveAttribute("data-pressed", "false");
    fireEvent.pointerDown(btn);
    expect(btn).toHaveAttribute("data-pressed", "true");
    fireEvent.pointerUp(btn);
    expect(btn).toHaveAttribute("data-pressed", "false");
  });
});

describe("ArrowSlideButton", () => {
  it("renders its label with an arrow", () => {
    const { container } = render(<ArrowSlideButton>Continue</ArrowSlideButton>);
    expect(screen.getByRole("button", { name: /Continue/ })).toBeInTheDocument();
    expect(container.textContent).toContain("→");
  });
});

describe("HoverIconButton", () => {
  it("marks the icon swap on hover", () => {
    const { container } = render(<HoverIconButton icon={<i>A</i>} hoverIcon={<i>B</i>}>Send</HoverIconButton>);
    const btn = screen.getByRole("button", { name: /Send/ });
    fireEvent.mouseEnter(btn);
    expect(container.querySelector("[data-active]")).toHaveAttribute("data-active", "true");
  });
});

describe("SplitLabelButton", () => {
  it("swaps its accessible label on hover", () => {
    render(<SplitLabelButton label="Buy now" hoverLabel="$49" />);
    const btn = screen.getByRole("button", { name: "Buy now" });
    fireEvent.mouseEnter(btn);
    expect(screen.getByRole("button", { name: "$49" })).toBeInTheDocument();
  });
});

describe("TickBurstButton", () => {
  it("fires a tick burst on click", () => {
    const onClick = vi.fn();
    const { container } = render(<TickBurstButton onClick={onClick}>Done</TickBurstButton>);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(onClick).toHaveBeenCalled();
    expect(container.querySelector("[data-burst]")).toBeInTheDocument();
  });
});

describe("HeartPopButton", () => {
  it("toggles the liked state and fires a ring", () => {
    const onToggle = vi.fn();
    const { container } = render(<HeartPopButton onToggle={onToggle} />);
    const btn = screen.getByRole("button", { name: "Like" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(container.querySelectorAll("span[aria-hidden=true]").length).toBeGreaterThan(0);
  });
});

describe("NudgeLabelButton", () => {
  it("renders its label and responds to the pointer", () => {
    render(<NudgeLabelButton>Hover me</NudgeLabelButton>);
    const btn = screen.getByRole("button", { name: "Hover me" });
    fireEvent(btn, new MouseEvent("pointermove", { bubbles: true, clientX: 5, clientY: 5 }));
    expect(btn).toBeInTheDocument();
  });
});

describe("ClickRingButton", () => {
  it("expands a ring from its outline on click", () => {
    const { container } = render(<ClickRingButton>Save</ClickRingButton>);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(container.querySelector("span[aria-hidden=true]")).toBeInTheDocument();
  });
});

describe("FlashConfirmButton", () => {
  it("flashes success then settles", () => {
    vi.useFakeTimers();
    render(<FlashConfirmButton flashMs={800}>Book</FlashConfirmButton>);
    const btn = screen.getByRole("button", { name: "Book" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("data-flashed", "true");
    act(() => {
      vi.advanceTimersByTime(900);
    });
    expect(btn).toHaveAttribute("data-flashed", "false");
    vi.useRealTimers();
  });
});

describe("ArmConfirmButton", () => {
  it("confirms only on the second press", () => {
    const onConfirm = vi.fn();
    render(<ArmConfirmButton label="Delete" armedLabel="Sure?" onConfirm={onConfirm} />);
    const btn = screen.getByRole("button", { name: "Delete" });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Sure?" })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Sure?" }));
    expect(onConfirm).toHaveBeenCalled();
  });

  it("resets after the arm window", () => {
    vi.useFakeTimers();
    render(<ArmConfirmButton label="Delete" armMs={1000} />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("LabelSlideSwitch", () => {
  it("slides labels with the thumb", () => {
    const onToggle = vi.fn();
    render(<LabelSlideSwitch onToggle={onToggle} ariaLabel="Notifications" />);
    const sw = screen.getByRole("switch", { name: "Notifications" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("CopySwipeButton", () => {
  it("copies and answers with a swipe", () => {
    const { container } = render(<CopySwipeButton text="hello">Copy</CopySwipeButton>);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(screen.getByRole("button", { name: "Copy" })).toHaveAttribute("data-copied", "true");
    expect(container.querySelector("span[aria-hidden=true]")).toBeInTheDocument();
  });
});
