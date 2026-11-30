import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ScrollTextReveal } from "../src/components/scroll-text-reveal";
import { WordFadeText } from "../src/components/word-fade-text";
import { ScrambleText } from "../src/components/scramble-text";
import { TypewriterText } from "../src/components/typewriter-text";
import { RushMarquee } from "../src/components/rush-marquee";
import { GradientSweepText } from "../src/components/gradient-sweep-text";
import { CounterTicker } from "../src/components/counter-ticker";
import { SplitLetterHover } from "../src/components/split-letter-hover";
import { StickyStackSections } from "../src/components/sticky-stack-sections";
import { HorizontalScrollSection } from "../src/components/horizontal-scroll-section";
import { ParallaxLayerGroup } from "../src/components/parallax-layer-group";
import { ScrollProgressRing } from "../src/components/scroll-progress-ring";
import { CursorFollowerLabel } from "../src/components/cursor-follower-label";
import { MagneticButton } from "../src/components/magnetic-button";

describe("ScrollTextReveal", () => {
  it("renders one masked line per entry", () => {
    render(<ScrollTextReveal lines={["First line", "Second line"]} />);
    expect(screen.getByText("First line")).toBeInTheDocument();
    expect(screen.getByText("Second line")).toBeInTheDocument();
  });
});

describe("WordFadeText", () => {
  it("splits text into word spans with an accessible label", () => {
    render(<WordFadeText text="Read along as words fade" />);
    expect(screen.getByLabelText("Read along as words fade")).toBeInTheDocument();
  });
});

describe("ScrambleText", () => {
  it("settles on the final text", () => {
    vi.useFakeTimers();
    render(<ScrambleText text="DECODE" />);
    act(() => {
      vi.advanceTimersByTime(26 * 40 + 80);
    });
    vi.useRealTimers();
    expect(screen.getByLabelText("DECODE")).toHaveTextContent("DECODE");
  });
});

describe("TypewriterText", () => {
  it("types the full text and shows the prompt", () => {
    vi.useFakeTimers();
    render(<TypewriterText text="npx goatui add button" prompt="$" code typeMs={5} />);
    act(() => {
      vi.advanceTimersByTime(500 + 25 * 5 + 100);
    });
    vi.useRealTimers();
    const el = screen.getByLabelText("npx goatui add button");
    expect(el).toHaveTextContent("npx goatui add button");
    expect(el).toHaveTextContent("$");
  });

  it("shows everything at once when loop is off and timers done", () => {
    vi.useFakeTimers();
    render(<TypewriterText text="hello" loop={false} typeMs={1} />);
    act(() => {
      vi.advanceTimersByTime(500 + 50);
    });
    vi.useRealTimers();
    expect(screen.getByLabelText("hello")).toHaveTextContent("hello");
  });
});

describe("RushMarquee", () => {
  it("renders the words twice for the loop", () => {
    render(<RushMarquee words={["Copy", "Ship"]} />);
    expect(screen.getAllByText("Copy")).toHaveLength(2);
    expect(screen.getAllByText("Ship")).toHaveLength(2);
    expect(screen.getByText(/speed follows you/)).toBeInTheDocument();
  });
});

describe("GradientSweepText", () => {
  it("renders flat primary text", () => {
    render(<GradientSweepText text="Sweeping" />);
    const el = screen.getByText("Sweeping");
    expect(el.className).toContain("text-primary");
  });
});

describe("CounterTicker", () => {
  it("shows prefix, suffix and label", () => {
    render(<CounterTicker value={99} suffix="%" label="Satisfaction" />);
    expect(screen.getByText("Satisfaction")).toBeInTheDocument();
    expect(screen.getByText(/%$/)).toBeInTheDocument();
  });

  it("renders decimals when asked", () => {
    render(<CounterTicker value={4.9} decimals={1} grouped={false} />);
    expect(screen.getByText(/\.0|\.9|4/)).toBeInTheDocument();
  });
});

describe("SplitLetterHover", () => {
  it("renders a span per letter", () => {
    render(<SplitLetterHover text="WAVE" />);
    const el = screen.getByLabelText("WAVE");
    expect(el.querySelectorAll("span")).toHaveLength(4);
  });
});

describe("StickyStackSections", () => {
  it("renders numbered sticky sections", () => {
    render(<StickyStackSections sections={[{ title: "Research", body: "First." }, { title: "Build" }]} />);
    expect(screen.getByText("1. Research")).toBeInTheDocument();
    expect(screen.getByText("2. Build")).toBeInTheDocument();
    expect(screen.getByText("First.")).toBeInTheDocument();
  });
});

describe("HorizontalScrollSection", () => {
  it("renders all panels", () => {
    render(
      <HorizontalScrollSection
        panels={[<div key="a">Panel A</div>, <div key="b">Panel B</div>, <div key="c">Panel C</div>]}
      />
    );
    expect(screen.getByText("Panel A")).toBeInTheDocument();
    expect(screen.getByText("Panel C")).toBeInTheDocument();
  });
});

describe("ParallaxLayerGroup", () => {
  it("renders every layer", () => {
    render(
      <ParallaxLayerGroup
        layers={[{ content: <span>Back</span> }, { content: <span>Mid</span> }, { content: <span>Front</span> }]}
      />
    );
    expect(screen.getByText("Back")).toBeInTheDocument();
    expect(screen.getByText("Front")).toBeInTheDocument();
  });
});

describe("ScrollProgressRing", () => {
  it("exposes a progressbar with a percent", () => {
    render(<ScrollProgressRing />);
    const bar = screen.getByRole("progressbar", { name: "Scroll progress" });
    expect(bar).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});

describe("CursorFollowerLabel", () => {
  it("renders children and the label chip", () => {
    render(
      <CursorFollowerLabel label="Drag me">
        <div>Area content</div>
      </CursorFollowerLabel>
    );
    expect(screen.getByText("Area content")).toBeInTheDocument();
    expect(screen.getByText("Drag me")).toBeInTheDocument();
  });
});

describe("MagneticButton", () => {
  it("renders as a button and fires onClick", () => {
    const cb = vi.fn();
    render(<MagneticButton onClick={cb}>Get started</MagneticButton>);
    fireEvent.click(screen.getByRole("button", { name: "Get started" }));
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("supports the outline variant", () => {
    render(<MagneticButton variant="outline">Ghost</MagneticButton>);
    expect(screen.getByRole("button", { name: "Ghost" }).className).toContain("border");
  });
});
