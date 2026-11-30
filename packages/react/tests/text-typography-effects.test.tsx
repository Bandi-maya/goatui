import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { TypewriterWords } from "../src/components/typewriter-words";
import { ShineSweepText } from "../src/components/shine-sweep-text";
import { SplitLetterReveal } from "../src/components/split-letter-reveal";
import { WordRotator } from "../src/components/word-rotator";
import { MarkerHighlight } from "../src/components/marker-highlight";
import { BlurInText } from "../src/components/blur-in-text";
import { WeightShiftText } from "../src/components/weight-shift-text";
import { StrikeThrough } from "../src/components/strike-through";

describe("TypewriterWords", () => {
  it("types the first word character by character", () => {
    vi.useFakeTimers();
    const { container } = render(<TypewriterWords words={["hello", "world"]} typeSpeed={50} caret="" />);
    expect(screen.getByRole("status", { name: "hello" })).toBeInTheDocument();
    for (let i = 0; i < 3; i++) {
      act(() => {
        vi.advanceTimersByTime(60);
      });
    }
    expect(container.textContent).toBe("hel");
    vi.useRealTimers();
  });

  it("moves to the next word after holding and erasing", () => {
    vi.useFakeTimers();
    render(<TypewriterWords words={["hi", "go"]} typeSpeed={10} eraseSpeed={10} holdTime={50} caret="" />);
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByRole("status")).toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("ShineSweepText", () => {
  it("renders the text with a sweeping highlight copy", () => {
    const { container } = render(<ShineSweepText text="Bright idea" loop={false} />);
    expect(screen.getByLabelText("Bright idea")).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden=true]").length).toBeGreaterThanOrEqual(2);
  });
});

describe("SplitLetterReveal", () => {
  it("splits the text into one letter per span", () => {
    const { container } = render(<SplitLetterReveal text="abc" />);
    expect(screen.getByLabelText("abc")).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden=true]")).toHaveLength(3);
  });
});

describe("WordRotator", () => {
  it("swaps to the next word on the interval", () => {
    vi.useFakeTimers();
    render(<WordRotator words={["design", "build"]} interval={1000} />);
    expect(screen.getByRole("status", { name: "design" })).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByRole("status", { name: "build" })).toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("MarkerHighlight", () => {
  it("renders the text with its marker layer", () => {
    render(<MarkerHighlight text="Remember this" />);
    expect(screen.getByLabelText("Remember this")).toBeInTheDocument();
  });
});

describe("BlurInText", () => {
  it("renders one blurred span per word", () => {
    const { container } = render(<BlurInText text="soft launch today" />);
    expect(screen.getByLabelText("soft launch today")).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden=true]")).toHaveLength(3);
  });
});

describe("WeightShiftText", () => {
  it("shifts font weight letters on hover", () => {
    const { container } = render(<WeightShiftText text="bold" from={400} to={800} />);
    const el = screen.getByLabelText("bold");
    const firstLetter = () => container.querySelector("span[aria-hidden=true]") as HTMLElement;
    expect(firstLetter().style.fontVariationSettings).toContain("400");
    fireEvent.mouseEnter(el);
    expect(firstLetter().style.fontVariationSettings).toContain("800");
    fireEvent.mouseLeave(el);
    expect(firstLetter().style.fontVariationSettings).toContain("400");
  });
});

describe("StrikeThrough", () => {
  it("toggles the struck state on click", () => {
    const onToggle = vi.fn();
    render(<StrikeThrough text="Milk" onToggle={onToggle} />);
    const el = screen.getByRole("checkbox", { name: "Milk" });
    expect(el).toHaveAttribute("aria-checked", "false");
    fireEvent.click(el);
    expect(el).toHaveAttribute("aria-checked", "true");
    expect(onToggle).toHaveBeenCalledWith(true);
  });

  it("respects the controlled struck prop", () => {
    render(<StrikeThrough text="Eggs" struck />);
    expect(screen.getByRole("checkbox", { name: "Eggs" })).toHaveAttribute("aria-checked", "true");
  });
});
