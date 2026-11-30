import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { AuroraVeilBackground } from "../src/components/aurora-veil-background";
import { GridDotBackground } from "../src/components/grid-dot-background";
import { NoiseGrainOverlay } from "../src/components/noise-grain-overlay";
import { HoverSpotlightCard } from "../src/components/hover-spotlight-card";
import { BorderBeam } from "../src/components/border-beam";
import { ShimmerBorder } from "../src/components/shimmer-border";
import { MeshBlobsBackground } from "../src/components/mesh-blobs-background";
import { RipplePress } from "../src/components/ripple-press";
import { GlowFollowCard } from "../src/components/glow-follow-card";
import { NodeBeamField } from "../src/components/node-beam-field";
import { MeteorStreaksBackground } from "../src/components/meteor-streaks-background";
import { ParticleFieldBackground } from "../src/components/particle-field-background";
import { RetroGridFloor } from "../src/components/retro-grid-floor";
import { OrbitIcons } from "../src/components/orbit-icons";

describe("AuroraVeilBackground", () => {
  it("renders three hidden light bands", () => {
    const { container } = render(<AuroraVeilBackground />);
    const veil = container.firstChild as HTMLElement;
    expect(veil).toHaveAttribute("aria-hidden", "true");
    expect(veil.querySelectorAll("span")).toHaveLength(3);
  });
});

describe("GridDotBackground", () => {
  it("uses a line grid by default and dots on demand", () => {
    const { container, rerender } = render(<GridDotBackground />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.backgroundImage).toContain("linear-gradient");
    rerender(<GridDotBackground variant="dots" />);
    expect(el.style.backgroundImage).toContain("radial-gradient");
  });

  it("respects a custom cell size", () => {
    const { container } = render(<GridDotBackground cellSize={32} />);
    expect((container.firstChild as HTMLElement).style.backgroundSize).toBe("32px 32px");
  });
});

describe("NoiseGrainOverlay", () => {
  it("is an aria-hidden pointer-free overlay with tunable opacity", () => {
    const { container } = render(<NoiseGrainOverlay opacity={0.2} />);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveAttribute("aria-hidden", "true");
    expect(el.className).toContain("pointer-events-none");
    expect(el.style.opacity).toBe("0.2");
  });
});

describe("HoverSpotlightCard", () => {
  it("tracks the pointer in CSS variables", () => {
    render(<HoverSpotlightCard>Card body</HoverSpotlightCard>);
    const card = screen.getByText("Card body").parentElement as HTMLElement;
    fireEvent(card, new MouseEvent("pointermove", { bubbles: true, clientX: 30, clientY: 40 }));
    expect(card.style.getPropertyValue("--gs-x")).toBe("30px");
    expect(card.style.getPropertyValue("--gs-y")).toBe("40px");
  });
});

describe("BorderBeam", () => {
  it("wraps children with a beam layer", () => {
    render(<BorderBeam>Inside</BorderBeam>);
    expect(screen.getByText("Inside")).toBeInTheDocument();
  });
});

describe("ShimmerBorder", () => {
  it("wraps children with a sheen layer", () => {
    render(<ShimmerBorder>Sheened</ShimmerBorder>);
    expect(screen.getByText("Sheened")).toBeInTheDocument();
  });
});

describe("MeshBlobsBackground", () => {
  it("renders three drifting blobs", () => {
    const { container } = render(<MeshBlobsBackground />);
    expect((container.firstChild as HTMLElement).querySelectorAll("span")).toHaveLength(3);
  });
});

describe("RipplePress", () => {
  it("spawns a ripple at the press point and clears it after its lifetime", () => {
    vi.useFakeTimers();
    render(<RipplePress>Go</RipplePress>);
    const btn = screen.getByRole("button", { name: "Go" });
    fireEvent.pointerDown(btn, { clientX: 12, clientY: 8 });
    expect(btn.querySelectorAll("span")).toHaveLength(1);
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(btn.querySelectorAll("span")).toHaveLength(0);
    vi.useRealTimers();
  });

  it("forwards click handlers", () => {
    const onClick = vi.fn();
    render(<RipplePress onClick={onClick}>Hit</RipplePress>);
    fireEvent.click(screen.getByRole("button", { name: "Hit" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("GlowFollowCard", () => {
  it("tracks the pointer for its glow", () => {
    render(<GlowFollowCard>Glow body</GlowFollowCard>);
    const card = screen.getByText("Glow body").parentElement as HTMLElement;
    fireEvent(card, new MouseEvent("pointermove", { bubbles: true, clientX: 5, clientY: 9 }));
    expect(card.style.getPropertyValue("--gf-x")).toBe("5px");
    expect(card.style.getPropertyValue("--gf-y")).toBe("9px");
  });
});

describe("NodeBeamField", () => {
  it("renders a hidden canvas without crashing when 2d context is unavailable", () => {
    const { container } = render(
      <div style={{ position: "relative" }}>
        <NodeBeamField nodeCount={8} />
      </div>
    );
    const canvas = container.querySelector("canvas")!;
    expect(canvas).toHaveAttribute("aria-hidden", "true");
  });
});

describe("MeteorStreaksBackground", () => {
  it("renders the requested number of streaks", () => {
    const { container } = render(<MeteorStreaksBackground count={4} />);
    expect((container.firstChild as HTMLElement).querySelectorAll("span")).toHaveLength(4);
  });
});

describe("ParticleFieldBackground", () => {
  it("renders the requested number of particles", () => {
    const { container } = render(<ParticleFieldBackground count={12} />);
    expect((container.firstChild as HTMLElement).querySelectorAll("span")).toHaveLength(12);
  });
});

describe("RetroGridFloor", () => {
  it("applies a perspective transform and grid background", () => {
    const { container } = render(<RetroGridFloor />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.transform).toContain("perspective");
    expect(el.style.backgroundImage).toContain("linear-gradient");
  });
});

describe("OrbitIcons", () => {
  it("places every item on the ring with a centre", () => {
    render(
      <OrbitIcons
        radius={80}
        center={<span>Core</span>}
        items={[<span key="a">A</span>, <span key="b">B</span>, <span key="c">C</span>]}
      />
    );
    expect(screen.getByText("Core")).toBeInTheDocument();
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
    expect(screen.getByText("C")).toBeInTheDocument();
  });
});
