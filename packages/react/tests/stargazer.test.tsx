import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { StargazerEclipseRow } from "../src/components/stargazer-eclipse-row";
import { StargazerGlobeRow } from "../src/components/stargazer-globe-row";
import { StargazerOrreryRow } from "../src/components/stargazer-orrery-row";
import { StargazerBingoRow } from "../src/components/stargazer-bingo-row";
import { StargazerCellophaneRow } from "../src/components/stargazer-cellophane-row";
import { StargazerSiderealRow } from "../src/components/stargazer-sidereal-row";
import { StargazerMobileRow } from "../src/components/stargazer-mobile-row";
import { StargazerCompassRow } from "../src/components/stargazer-compass-row";
import { StargazerPrismRow } from "../src/components/stargazer-prism-row";
import { StargazerPhaseRow } from "../src/components/stargazer-phase-row";
import { StargazerBarometerRow } from "../src/components/stargazer-barometer-row";
import { StargazerAlmanacRow } from "../src/components/stargazer-almanac-row";

describe("StargazerEclipseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerEclipseRow />);
    fireEvent.click(screen.getByRole("button", { name: "The family bundle" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the Saturday favourite.");
  });
});

describe("StargazerGlobeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerGlobeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Mars globe" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the volcano gets all the questions.");
  });
});

describe("StargazerOrreryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerOrreryRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wooden one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the school groups can touch it.");
  });
});

describe("StargazerBingoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerBingoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The southern guests" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("low on the horizon and worth the wait.");
  });
});

describe("StargazerCellophaneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerCellophaneRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them cut" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the torch-wrapping table is ready.");
  });
});

describe("StargazerSiderealRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerSiderealRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the dome and the desk agree.");
  });
});

describe("StargazerMobileRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerMobileRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dusted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("catch the light again.");
  });
});

describe("StargazerCompassRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerCompassRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("north is where we say it is.");
  });
});

describe("StargazerPrismRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerPrismRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleaned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rainbow lands on the ceiling.");
  });
});

describe("StargazerPhaseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerPhaseRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it turned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tonight's moon is on show.");
  });
});

describe("StargazerBarometerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerBarometerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tapped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the night looks clear.");
  });
});

describe("StargazerAlmanacRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StargazerAlmanacRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it turned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ready for questions.");
  });
});

describe("StargazerEclipseRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<StargazerEclipseRow />)).toContain("eclipse glasses");
  });
});
