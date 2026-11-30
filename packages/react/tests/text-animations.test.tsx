import { describe, expect, it, vi, afterEach } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { LetterRise } from "../src/components/letter-rise";
import { ShimmerText } from "../src/components/shimmer-text";
import { ScrambleText } from "../src/components/scramble-text";
import { WaveLetters } from "../src/components/wave-letters";
import { HighlightSweep } from "../src/components/highlight-sweep";
import { GlitchText } from "../src/components/glitch-text";
import { FlipWords } from "../src/components/flip-words";
import { CodeTyper } from "../src/components/code-typer";
import { MaskRevealText } from "../src/components/mask-reveal-text";
import { KaraokeWords } from "../src/components/karaoke-words";
import { StretchText } from "../src/components/stretch-text";
import { OutlineFillText } from "../src/components/outline-fill-text";
import { UnderlineDrawText } from "../src/components/underline-draw-text";
import { ScrollFillText } from "../src/components/scroll-fill-text";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("LetterRise", () => {
  it("renders letters with staggered delays and becomes visible in view", () => {
    render(<LetterRise text="Hey" data-testid="rise" />);
    const root = screen.getByTestId("rise");
    expect(root).toHaveAttribute("aria-label", "Hey");
    const letters = root.querySelectorAll("span[aria-hidden]");
    expect(letters).toHaveLength(3);
    // jsdom has no IntersectionObserver: the hook falls back to seen.
    expect(letters[0]).toHaveClass("opacity-100", "ease-out-strong");
    expect(letters[1]).toHaveStyle({ transitionDelay: "34ms" });
    expect(letters[2]).toHaveStyle({ transitionDelay: "68ms" });
  });

  it("honours a custom stagger and merges className last", () => {
    render(<LetterRise text="Hi" stagger={100} className="text-2xl" data-testid="r2" />);
    const root = screen.getByTestId("r2");
    expect(root).toHaveClass("text-2xl");
    expect(root.querySelectorAll("span[aria-hidden]")[1]).toHaveStyle({ transitionDelay: "100ms" });
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<LetterRise ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("ShimmerText", () => {
  it("renders letters with the letterwave animation and per-letter delays", () => {
    render(<ShimmerText text="Glow" data-testid="shim" />);
    const root = screen.getByTestId("shim");
    expect(root).toHaveAttribute("aria-label", "Glow");
    const letters = root.querySelectorAll("span[aria-hidden]");
    expect(letters).toHaveLength(4);
    expect(letters[0]).toHaveClass("animate-tx-letterwave", "motion-reduce:animate-none");
    expect(letters[3]).toHaveStyle({ animationDelay: "210ms" });
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<ShimmerText ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("ScrambleText", () => {
  it("settles on the final text after the decode frames", () => {
    vi.useFakeTimers();
    render(<ScrambleText text="HELLO" data-testid="scr" />);
    const root = screen.getByTestId("scr");
    expect(root).toHaveAttribute("aria-label", "HELLO");
    act(() => vi.advanceTimersByTime(26 * 40 + 100));
    expect(root.querySelector("span[aria-hidden]")).toHaveTextContent("HELLO");
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<ScrambleText ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("WaveLetters", () => {
  it("renders bobbing letters with delays", () => {
    render(<WaveLetters text="Wave" data-testid="wv" />);
    const letters = screen.getByTestId("wv").querySelectorAll("span[aria-hidden]");
    expect(letters).toHaveLength(4);
    expect(letters[0]).toHaveClass("animate-tx-wave", "motion-reduce:animate-none");
    expect(letters[2]).toHaveStyle({ animationDelay: "180ms" });
  });
});

describe("HighlightSweep", () => {
  it("draws the marker background when in view", () => {
    render(<HighlightSweep text="mark me" data-testid="hl" />);
    const root = screen.getByTestId("hl");
    expect(root).toHaveTextContent("mark me");
    expect(root).toHaveClass("bg-[length:100%_46%]");
    expect(root.className).toContain("bg-[linear-gradient(");
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<HighlightSweep ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("GlitchText", () => {
  it("carries data-text and glitch layers", () => {
    render(<GlitchText text="LOST" data-testid="gl" />);
    const root = screen.getByTestId("gl");
    expect(root).toHaveAttribute("data-text", "LOST");
    expect(root.className).toContain("before:animate-tx-glitch-a");
    expect(root.className).toContain("after:animate-tx-glitch-b");
    expect(root.className).toContain("motion-reduce:before:hidden");
  });
});

describe("FlipWords", () => {
  it("cycles words on the interval", () => {
    vi.useFakeTimers();
    render(<FlipWords words={["One", "Two"]} interval={1000} data-testid="fw" />);
    expect(screen.getByTestId("fw")).toHaveTextContent("One");
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("fw")).toHaveTextContent("Two");
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("fw")).toHaveTextContent("One");
  });

  it("uses the flip-in animation with reduced-motion fallback", () => {
    render(<FlipWords words={["A"]} data-testid="fw2" />);
    expect(screen.getByTestId("fw2")).toHaveClass("animate-tx-flip-in", "motion-reduce:animate-none", "text-primary");
  });
});

describe("CodeTyper", () => {
  it("types the line over time", () => {
    vi.useFakeTimers();
    render(<CodeTyper code="go build" speed={10} data-testid="ct" />);
    const root = screen.getByTestId("ct");
    expect(root.textContent).not.toContain("go build");
    act(() => vi.advanceTimersByTime(500 + 3 * 10));
    expect(root.textContent).toContain("go ");
    act(() => vi.advanceTimersByTime(10 * 10));
    expect(root.textContent).toContain("go build");
  });

  it("renders the prompt and caret", () => {
    render(<CodeTyper code="x" data-testid="ct2" />);
    const root = screen.getByTestId("ct2");
    expect(root.querySelector("span.text-primary")).toHaveTextContent("$");
    expect(root.querySelector("span[aria-hidden]")).toHaveClass("animate-tx-caret", "motion-reduce:animate-none");
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLElement | null };
    render(<CodeTyper ref={ref} code="x" />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
  });
});

describe("MaskRevealText", () => {
  it("opens the clip-path in view", () => {
    render(<MaskRevealText text="wipe" data-testid="mr" />);
    expect(screen.getByTestId("mr")).toHaveClass("[clip-path:inset(0_0_0_0)]");
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<MaskRevealText ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("KaraokeWords", () => {
  it("lights words one by one", () => {
    vi.useFakeTimers();
    render(<KaraokeWords text="one two three" stepMs={100} data-testid="kw" />);
    const words = screen.getByTestId("kw").querySelectorAll("span[aria-hidden]");
    expect(words).toHaveLength(3);
    expect(words[0]).toHaveClass("text-muted-foreground/55");
    act(() => vi.advanceTimersByTime(250));
    expect(words[0]).toHaveClass("text-foreground");
    expect(words[1]).toHaveClass("text-foreground");
    expect(words[2]).toHaveClass("text-muted-foreground/55");
  });
});

describe("StretchText", () => {
  it("grows letters near the pointer and resets on leave", () => {
    render(<StretchText text="HOVER" data-testid="st" />);
    const root = screen.getByTestId("st");
    const letters = root.querySelectorAll("span[aria-hidden]");
    expect(letters[2]).toHaveStyle({ fontWeight: 500 });
    fireEvent.pointerEnter(letters[2]);
    expect(letters[2]).toHaveStyle({ fontWeight: 800 });
    expect(letters[0]).toHaveStyle({ fontWeight: 500 + Math.round((1 - 2 / 2.4) * 300) });
    fireEvent.pointerLeave(root);
    expect(letters[2]).toHaveStyle({ fontWeight: 500 });
  });
});

describe("OutlineFillText", () => {
  it("renders stroke and fill layers with the sweep", () => {
    render(<OutlineFillText text="Enter" duration={3} data-testid="of" />);
    const root = screen.getByTestId("of");
    expect(root).toHaveAttribute("aria-label", "Enter");
    const layers = root.querySelectorAll("span[aria-hidden]");
    expect(layers).toHaveLength(2);
    expect(layers[0].className).toContain("-webkit-text-stroke");
    expect(layers[1]).toHaveClass("animate-tx-outline-fill", "text-foreground");
    expect(layers[1]).toHaveStyle({ animationDuration: "3s", animationIterationCount: 1 });
  });

  it("loops when once is false", () => {
    render(<OutlineFillText text="Loop" once={false} data-testid="of2" />);
    const layers = screen.getByTestId("of2").querySelectorAll("span[aria-hidden]");
    expect(layers[1]).not.toHaveStyle({ animationIterationCount: 1 });
  });
});

describe("UnderlineDrawText", () => {
  it("draws the marker path in view", () => {
    render(<UnderlineDrawText text="Ship" suffix="today." data-testid="ud" />);
    const root = screen.getByTestId("ud");
    expect(root).toHaveTextContent("Ship");
    expect(root).toHaveTextContent("today.");
    const path = root.querySelector("path");
    expect(path).toHaveClass("stroke-primary", "animate-tx-udraw");
    expect(path).toHaveAttribute("stroke-dashoffset", "140");
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<UnderlineDrawText ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("ScrollFillText", () => {
  it("fills words from the scroll position", () => {
    render(<ScrollFillText text="a b c d" data-testid="sf" />);
    const root = screen.getByTestId("sf");
    const words = root.querySelectorAll("span");
    expect(words).toHaveLength(4);
    // jsdom rects are 0, so the progress calc tops out and every word fills.
    words.forEach((w) => expect(w).toHaveClass("text-foreground"));
  });

  it("starts muted below the fold", () => {
    const original = window.innerHeight;
    Object.defineProperty(window, "innerHeight", { value: 100, configurable: true });
    render(<ScrollFillText text="a b" data-testid="sf2" />);
    const el = screen.getByTestId("sf2");
    el.getBoundingClientRect = () => ({ top: 400, bottom: 440, left: 0, right: 100, width: 100, height: 40, x: 0, y: 400, toJSON: () => ({}) });
    fireEvent.scroll(window);
    const words = el.querySelectorAll("span");
    expect(words[0]).toHaveClass("text-muted-foreground/35");
    Object.defineProperty(window, "innerHeight", { value: original, configurable: true });
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLParagraphElement | null };
    render(<ScrollFillText ref={ref} text="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLParagraphElement);
  });
});
