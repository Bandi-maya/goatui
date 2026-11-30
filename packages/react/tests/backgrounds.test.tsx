import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuroraBackground } from "../src/components/aurora-background";
import { GridBackground } from "../src/components/grid-background";
import { BeamsBackground } from "../src/components/beams-background";
import { StarfieldBackground } from "../src/components/starfield-background";
import { SpotlightBackground } from "../src/components/spotlight-background";
import { WaveBackground } from "../src/components/wave-background";

describe("backgrounds", () => {
  it("render children above an aria-hidden layer and merge className last", () => {
    const { container } = render(<AuroraBackground className="h-40 bg-card">hello</AuroraBackground>);
    expect(screen.getByText("hello")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("h-40", "bg-card");
    expect(container.firstElementChild).not.toHaveClass("bg-background");
    expect(container.querySelector("[data-aurora]")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll("[data-aurora-blob]")).toHaveLength(3);
  });
  it("aurora stops animating when animated is false and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(<AuroraBackground ref={ref} animated={false} />);
    expect((container.querySelector("[data-aurora-blob]") as HTMLElement).style.animation).toBe("");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
  it("grid switches patterns and size", () => {
    const { container, rerender } = render(<GridBackground size={20} pattern="dots" />);
    const layer = () => container.querySelector("[data-grid-layer]") as HTMLElement;
    expect(layer().style.backgroundSize).toBe("20px 20px");
    rerender(<GridBackground size={20} pattern="plus" />);
    expect(layer().style.backgroundSize).toBe("");
    expect(layer().style.backgroundColor).not.toBe("");
  });
  it("beams and stars are deterministic per seed and honour count", () => {
    const a = render(<BeamsBackground count={4} seed={3} />);
    const b = render(<BeamsBackground count={4} seed={3} />);
    expect(a.container.querySelectorAll("[data-beam]")).toHaveLength(4);
    expect(a.container.innerHTML).toBe(b.container.innerHTML);
    const s = render(<StarfieldBackground count={12} />);
    expect(s.container.querySelectorAll("[data-star]")).toHaveLength(12);
  });
});
