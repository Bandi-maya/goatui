import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LamplighterMantleRow } from "../src/components/lamplighter-mantle-row";
import { LamplighterGlassRow } from "../src/components/lamplighter-glass-row";
import { LamplighterLanternRow } from "../src/components/lamplighter-lantern-row";
import { LamplighterDuskRow } from "../src/components/lamplighter-dusk-row";
import { LamplighterValveRow } from "../src/components/lamplighter-valve-row";
import { LamplighterTaperRow } from "../src/components/lamplighter-taper-row";
import { LamplighterBracketRow } from "../src/components/lamplighter-bracket-row";
import { LamplighterReflectorRow } from "../src/components/lamplighter-reflector-row";
import { LamplighterPilotRow } from "../src/components/lamplighter-pilot-row";
import { LamplighterMothRow } from "../src/components/lamplighter-moth-row";
import { LamplighterSnufferRow } from "../src/components/lamplighter-snuffer-row";
import { LamplighterOutageRow } from "../src/components/lamplighter-outage-row";

describe("LamplighterMantleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterMantleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Inverted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("throws the light down");
  });
});

describe("LamplighterGlassRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterGlassRow />);
    fireEvent.click(screen.getByRole("button", { name: "Frosted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("soft light");
  });
});

describe("LamplighterLanternRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterLanternRow />);
    fireEvent.click(screen.getByRole("button", { name: "The beehive" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sheds the rain");
  });
});

describe("LamplighterDuskRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterDuskRow />);
    fireEvent.click(screen.getByRole("button", { name: "The market" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stalls pack up");
  });
});

describe("LamplighterValveRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterValveRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them eased on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lamp by lamp");
  });
});

describe("LamplighterTaperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterTaperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them lit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rides the pole");
  });
});

describe("LamplighterBracketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterBracketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tightened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sits steady");
  });
});

describe("LamplighterReflectorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterReflectorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("light pools");
  });
});

describe("LamplighterPilotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterPilotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them relit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("touch of gas");
  });
});

describe("LamplighterMothRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterMothRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them brushed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stays clear");
  });
});

describe("LamplighterSnufferRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterSnufferRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them snuffed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sky lightens");
  });
});

describe("LamplighterOutageRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LamplighterOutageRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them noted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("day man knows");
  });
});

describe("LamplighterMantleRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<LamplighterMantleRow />)).toContain("The mantles");
  });
});
