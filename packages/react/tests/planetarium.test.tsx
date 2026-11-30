import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { PlanetariumCometRow } from "../src/components/planetarium-comet-row";
import { PlanetariumMeteorRow } from "../src/components/planetarium-meteor-row";
import { PlanetariumZodiacRow } from "../src/components/planetarium-zodiac-row";
import { PlanetariumAuroraRow } from "../src/components/planetarium-aurora-row";
import { PlanetariumConsoleRow } from "../src/components/planetarium-console-row";
import { PlanetariumBlackoutRow } from "../src/components/planetarium-blackout-row";
import { PlanetariumNarrationRow } from "../src/components/planetarium-narration-row";
import { PlanetariumGravityRow } from "../src/components/planetarium-gravity-row";
import { PlanetariumOrbitRow } from "../src/components/planetarium-orbit-row";
import { PlanetariumPendulumRow } from "../src/components/planetarium-pendulum-row";
import { PlanetariumCraterRow } from "../src/components/planetarium-crater-row";
import { PlanetariumAstronautRow } from "../src/components/planetarium-astronaut-row";

describe("PlanetariumCometRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumCometRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Encke one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it swings by every three years");
  });
});

describe("PlanetariumMeteorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumMeteorRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Geminid one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("best of the winter sky");
  });
});

describe("PlanetariumZodiacRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumZodiacRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Pisces one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the quiet ones wave back");
  });
});

describe("PlanetariumAuroraRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumAuroraRow />);
    fireEvent.click(screen.getByRole("button", { name: "The red one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a slow, warm finish");
  });
});

describe("PlanetariumConsoleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumConsoleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it warmed up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every dial glows green");
  });
});

describe("PlanetariumBlackoutRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumBlackoutRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it down" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the room rests in full dark");
  });
});

describe("PlanetariumNarrationRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumNarrationRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rehearsed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pauses land where they should");
  });
});

describe("PlanetariumGravityRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumGravityRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the coins spin in long, slow loops");
  });
});

describe("PlanetariumOrbitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumOrbitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wound" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the little planets circle all day");
  });
});

describe("PlanetariumPendulumRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumPendulumRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swinging" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it knocks the pegs down on schedule");
  });
});

describe("PlanetariumCraterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumCraterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dusted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every rim catches the light");
  });
});

describe("PlanetariumAstronautRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PlanetariumAstronautRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it brushed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the suit stands proud by the stairs");
  });
});

describe("PlanetariumCometRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<PlanetariumCometRow />)).toContain("The comets");
  });
});
