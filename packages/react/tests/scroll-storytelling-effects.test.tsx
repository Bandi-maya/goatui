import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScrollProgressRail } from "../src/components/scroll-progress-rail";
import { SnapSections } from "../src/components/snap-sections";
import { ScrollImageSequence } from "../src/components/scroll-image-sequence";
import { RevealMaskDivider } from "../src/components/reveal-mask-divider";
import { ScrollHintMouse } from "../src/components/scroll-hint-mouse";
import { PinnedCrossfade } from "../src/components/pinned-crossfade";
import { ChapterProgressBar } from "../src/components/chapter-progress-bar";
import { VelocitySkewSection } from "../src/components/velocity-skew-section";
import { ScrollDrawPath } from "../src/components/scroll-draw-path";
import { SectionBackdropWord } from "../src/components/section-backdrop-word";
import { ScrollFocusLines } from "../src/components/scroll-focus-lines";
import { ScrollDirectionReveal } from "../src/components/scroll-direction-reveal";

describe("ScrollProgressRail", () => {
  it("renders one dot per section with labels", () => {
    render(<ScrollProgressRail sections={[{ id: "a", label: "Intro" }, { id: "b", label: "Work" }]} />);
    expect(screen.getByRole("navigation", { name: "Section progress" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Intro" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Work" })).toBeInTheDocument();
  });
});

describe("SnapSections", () => {
  it("renders labelled sections and steering dots", () => {
    render(
      <SnapSections labels={["One", "Two"]}>
        <p>First</p>
        <p>Second</p>
      </SnapSections>
    );
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "One" })).toBeInTheDocument();
  });
});

describe("ScrollImageSequence", () => {
  it("shows the first frame with a frame status", () => {
    render(<ScrollImageSequence frames={[{ src: "/1.jpg", alt: "Seed" }, { src: "/2.jpg", alt: "Sprout" }]} />);
    expect(screen.getByAltText("Seed")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Frame 1 of 2");
  });
});

describe("RevealMaskDivider", () => {
  it("renders its label inside the band", () => {
    render(<RevealMaskDivider label="Chapter two" />);
    expect(screen.getByText("Chapter two")).toBeInTheDocument();
  });
});

describe("ScrollHintMouse", () => {
  it("renders a mouse button that invites a scroll", () => {
    render(<ScrollHintMouse label="Scroll" />);
    expect(screen.getByRole("button", { name: "Scroll to next section" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Scroll to next section" }));
  });
});

describe("PinnedCrossfade", () => {
  it("shows the first slide with its caption", () => {
    render(<PinnedCrossfade slides={[{ src: "/a.jpg", alt: "Dawn", caption: "Day one" }, { src: "/b.jpg", alt: "Dusk" }]} />);
    expect(screen.getByAltText("Dawn")).toBeInTheDocument();
    expect(screen.getByText("Day one")).toBeInTheDocument();
  });
});

describe("ChapterProgressBar", () => {
  it("lists chapters and marks the first active", () => {
    render(<ChapterProgressBar chapters={[{ id: "c1", label: "Start" }, { id: "c2", label: "End" }]} />);
    expect(screen.getByRole("navigation", { name: "Chapters" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toHaveAttribute("aria-current", "true");
  });
});

describe("VelocitySkewSection", () => {
  it("renders its children", () => {
    render(<VelocitySkewSection><p>Leaning content</p></VelocitySkewSection>);
    expect(screen.getByText("Leaning content")).toBeInTheDocument();
  });
});

describe("ScrollDrawPath", () => {
  it("draws its path inside an accessible figure", () => {
    const { container } = render(<ScrollDrawPath d="M50 0 L50 400" ariaLabel="Timeline line" />);
    expect(screen.getByRole("img", { name: "Timeline line" })).toBeInTheDocument();
    expect(container.querySelector("path")).toBeInTheDocument();
  });
});

describe("SectionBackdropWord", () => {
  it("shows the first backdrop word", () => {
    render(<SectionBackdropWord words={["Ideas", "Craft"]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Ideas");
  });
});

describe("ScrollFocusLines", () => {
  it("renders every line", () => {
    render(<ScrollFocusLines lines={["Line one", "Line two", "Line three"]} />);
    expect(screen.getByText("Line one")).toBeInTheDocument();
    expect(screen.getByText("Line three")).toBeInTheDocument();
  });
});

describe("ScrollDirectionReveal", () => {
  it("reveals its children with the tracked scroll direction", () => {
    const { container } = render(<ScrollDirectionReveal><p>Hello</p></ScrollDirectionReveal>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(container.querySelector("[data-direction]")).toHaveAttribute("data-direction", "1");
  });
});
