import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MeshGradientBackground } from "../src/components/mesh-gradient-background";
import { PulseRingsBackground } from "../src/components/pulse-rings-background";
import { SnowfallBackground } from "../src/components/snowfall-background";
import { CursorTrail } from "../src/components/cursor-trail";
import { WaveHero } from "../src/components/wave-hero";
import { StarryHero } from "../src/components/starry-hero";
import { AvatarStackHero } from "../src/components/avatar-stack-hero";

describe("G2 backgrounds", () => {
  it("PulseRingsBackground renders requested rings and freezes when not animated", () => {
    const a = render(<PulseRingsBackground rings={3} />);
    expect(a.container.querySelectorAll("[data-ring]")).toHaveLength(3);
    expect((a.container.querySelector("[data-ring]") as HTMLElement).style.animation).toContain("goat-sonar");
    const b = render(<PulseRingsBackground rings={2} animated={false} />);
    expect((b.container.querySelector("[data-ring]") as HTMLElement).style.animation).toBe("");
  });
  it("SnowfallBackground is deterministic per seed and honors count", () => {
    const a = render(<SnowfallBackground count={6} seed={2} />);
    const b = render(<SnowfallBackground count={6} seed={2} />);
    expect(a.container.querySelectorAll("[data-flake]")).toHaveLength(6);
    expect(a.container.innerHTML).toBe(b.container.innerHTML);
  });
});


