import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { StarlitScopeRow } from "../src/components/starlit-scope-row";
import { StarlitAlignStarRow } from "../src/components/starlit-align-star-row";
import { StarlitPosterRow } from "../src/components/starlit-poster-row";
import { StarlitBinocularRow } from "../src/components/starlit-binocular-row";
import { StarlitShutterRow } from "../src/components/starlit-shutter-row";
import { StarlitLaserRow } from "../src/components/starlit-laser-row";
import { StarlitBlanketRow } from "../src/components/starlit-blanket-row";
import { StarlitThermosRow } from "../src/components/starlit-thermos-row";
import { StarlitStarChartRow } from "../src/components/starlit-star-chart-row";
import { StarlitDewRow } from "../src/components/starlit-dew-row";
import { StarlitRopeRow } from "../src/components/starlit-rope-row";
import { StarlitStepRow } from "../src/components/starlit-step-row";

describe("StarlitScopeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitScopeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Dobsonian" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("points anywhere in seconds; the workhorse.");
  });
});

describe("StarlitAlignStarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitAlignStarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Arcturus" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("low and golden in the west; the spring anchor.");
  });
});

describe("StarlitPosterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitPosterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Eagle Nebula" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pillars of creation; the school-trip pick.");
  });
});

describe("StarlitBinocularRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitBinocularRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 10x50" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a step closer; the moon fills the view.");
  });
});

describe("StarlitShutterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitShutterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it open" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Sixty turns done; the dome mouth points at the first target.");
  });
});

describe("StarlitLaserRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitLaserRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Beam bright; the tour can point out Cassiopeia properly.");
  });
});

describe("StarlitBlanketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitBlanketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them folded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("All twelve folded square; the trolley waits by the door.");
  });
});

describe("StarlitThermosRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitThermosRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Full and hot; the first forty cups are covered.");
  });
});

describe("StarlitStarChartRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitStarChartRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Fresh charts face up; tonight's sky is the one on paper.");
  });
});

describe("StarlitDewRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitDewRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Heaters humming; the lenses stay clear till close.");
  });
});

describe("StarlitRopeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitRopeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rigged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Rope up; the queue snakes away from the steps nicely.");
  });
});

describe("StarlitStepRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StarlitStepRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Stool in place; the smallest visitor reaches the eyepiece.");
  });
});

describe("Starlit batch SSR smoke", () => {
  it("every component renders its title through renderToStaticMarkup", () => {
    expect(renderToStaticMarkup(<StarlitScopeRow />)).toContain("Floor scope");
    expect(renderToStaticMarkup(<StarlitAlignStarRow />)).toContain("Alignment star");
    expect(renderToStaticMarkup(<StarlitPosterRow />)).toContain("Poster tubes");
    expect(renderToStaticMarkup(<StarlitBinocularRow />)).toContain("Binocular shelf");
    expect(renderToStaticMarkup(<StarlitShutterRow />)).toContain("Dome shutter");
    expect(renderToStaticMarkup(<StarlitLaserRow />)).toContain("Laser pointer");
    expect(renderToStaticMarkup(<StarlitBlanketRow />)).toContain("Lawn blankets");
    expect(renderToStaticMarkup(<StarlitThermosRow />)).toContain("Cocoa thermos");
    expect(renderToStaticMarkup(<StarlitStarChartRow />)).toContain("Star charts");
    expect(renderToStaticMarkup(<StarlitDewRow />)).toContain("Dew heaters");
    expect(renderToStaticMarkup(<StarlitRopeRow />)).toContain("Queue rope");
    expect(renderToStaticMarkup(<StarlitStepRow />)).toContain("Step stool");
  });
});
