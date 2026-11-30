import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { KilnyardClayRow } from "../src/components/kilnyard-clay-row";
import { KilnyardBrickRow } from "../src/components/kilnyard-brick-row";
import { KilnyardTileRow } from "../src/components/kilnyard-tile-row";
import { KilnyardFiringRow } from "../src/components/kilnyard-firing-row";
import { KilnyardSaggarRow } from "../src/components/kilnyard-saggar-row";
import { KilnyardWicketRow } from "../src/components/kilnyard-wicket-row";
import { KilnyardCoalRow } from "../src/components/kilnyard-coal-row";
import { KilnyardDamperRow } from "../src/components/kilnyard-damper-row";
import { KilnyardSpyRow } from "../src/components/kilnyard-spy-row";
import { KilnyardGlazeRow } from "../src/components/kilnyard-glaze-row";
import { KilnyardCoolRow } from "../src/components/kilnyard-cool-row";
import { KilnyardClinkerRow } from "../src/components/kilnyard-clinker-row";

describe("KilnyardClayRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardClayRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fireclay" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stands the fierce end");
  });
});

describe("KilnyardBrickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardBrickRow />);
    fireEvent.click(screen.getByRole("button", { name: "Pavers" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("dense underfoot");
  });
});

describe("KilnyardTileRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardTileRow />);
    fireEvent.click(screen.getByRole("button", { name: "Pantile" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("S-bend");
  });
});

describe("KilnyardFiringRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardFiringRow />);
    fireEvent.click(screen.getByRole("button", { name: "Glost" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("melts the glaze");
  });
});

describe("KilnyardSaggarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardSaggarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wadded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rides the fire");
  });
});

describe("KilnyardWicketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardWicketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bricked up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("holds its heat");
  });
});

describe("KilnyardCoalRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardCoalRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fetched" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fed till morning");
  });
});

describe("KilnyardDamperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardDamperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("low and steady");
  });
});

describe("KilnyardSpyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardSpyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it pulled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tells the hour");
  });
});

describe("KilnyardGlazeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardGlazeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dipped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("waits for the glost");
  });
});

describe("KilnyardCoolRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardCoolRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cooled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rings true");
  });
});

describe("KilnyardClinkerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<KilnyardClinkerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them carted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("overburned");
  });
});

describe("KilnyardClayRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<KilnyardClayRow />)).toContain("The clay");
  });
});
