import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LighthouseOpticRow } from "../src/components/lighthouse-optic-row";
import { LighthouseBurnerRow } from "../src/components/lighthouse-burner-row";
import { LighthouseBullseyeRow } from "../src/components/lighthouse-bullseye-row";
import { LighthouseJournalRow } from "../src/components/lighthouse-journal-row";
import { LighthouseFoghornRow } from "../src/components/lighthouse-foghorn-row";
import { LighthouseMercuryRow } from "../src/components/lighthouse-mercury-row";
import { LighthouseChariotRow } from "../src/components/lighthouse-chariot-row";
import { LighthouseSirenRow } from "../src/components/lighthouse-siren-row";
import { LighthouseMaroonRow } from "../src/components/lighthouse-maroon-row";
import { LighthouseHandrailRow } from "../src/components/lighthouse-handrail-row";
import { LighthouseKeroseneRow } from "../src/components/lighthouse-kerosene-row";
import { LighthouseWickRow } from "../src/components/lighthouse-wick-row";

describe("LighthouseOpticRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseOpticRow />);
    fireEvent.click(screen.getByRole("button", { name: "The third order" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the harbour lights use it");
  });
});

describe("LighthouseBurnerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseBurnerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The three-wick" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the keeper's favourite");
  });
});

describe("LighthouseBullseyeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseBullseyeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The cracked one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the storm of '53");
  });
});

describe("LighthouseJournalRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseJournalRow />);
    fireEvent.click(screen.getByRole("button", { name: "The storm year" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("three days without sleep");
  });
});

describe("LighthouseFoghornRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseFoghornRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the noon blast rolled across the bay");
  });
});

describe("LighthouseMercuryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseMercuryRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the optic floats easy");
  });
});

describe("LighthouseChariotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseChariotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wheels run quiet on the track");
  });
});

describe("LighthouseSirenRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseSirenRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dusted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the old siren gleams on its stand");
  });
});

describe("LighthouseMaroonRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseMaroonRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tin box tallies with the book");
  });
});

describe("LighthouseHandrailRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseHandrailRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rail stands firm all the way up");
  });
});

describe("LighthouseKeroseneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseKeroseneRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it decanted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the day tank reads full");
  });
});

describe("LighthouseWickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LighthouseWickRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them trimmed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wicks stand square and even");
  });
});

describe("LighthouseOpticRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<LighthouseOpticRow />)).toContain("The optics");
  });
});
