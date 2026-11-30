import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { BelltowerMethodRow } from "../src/components/belltower-method-row";
import { BelltowerSallyRow } from "../src/components/belltower-sally-row";
import { BelltowerPealRow } from "../src/components/belltower-peal-row";
import { BelltowerHandbellRow } from "../src/components/belltower-handbell-row";
import { BelltowerMuffleRow } from "../src/components/belltower-muffle-row";
import { BelltowerBelfryRow } from "../src/components/belltower-belfry-row";
import { BelltowerCarillonRow } from "../src/components/belltower-carillon-row";
import { BelltowerLouvreRow } from "../src/components/belltower-louvre-row";
import { BelltowerClapperRow } from "../src/components/belltower-clapper-row";
import { BelltowerTenorRow } from "../src/components/belltower-tenor-row";
import { BelltowerStrikingRow } from "../src/components/belltower-striking-row";
import { BelltowerChamberRow } from "../src/components/belltower-chamber-row";

describe("BelltowerMethodRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerMethodRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Stedman" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the old hands love it");
  });
});

describe("BelltowerSallyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerSallyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fifth's" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("wearing thin");
  });
});

describe("BelltowerPealRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerPealRow />);
    fireEvent.click(screen.getByRole("button", { name: "The coronation one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every bell in the tower");
  });
});

describe("BelltowerHandbellRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerHandbellRow />);
    fireEvent.click(screen.getByRole("button", { name: "The carol set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("December regulars");
  });
});

describe("BelltowerMuffleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerMuffleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fitted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bells will sing soft tonight");
  });
});

describe("BelltowerBelfryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerBelfryRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swept" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor is clear for the ropes");
  });
});

describe("BelltowerCarillonRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerCarillonRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wound" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the drum will play the hour all week");
  });
});

describe("BelltowerLouvreRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerLouvreRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the louvres sit sound against the rain");
  });
});

describe("BelltowerClapperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerClapperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them looked over" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every clapper swings true");
  });
});

describe("BelltowerTenorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerTenorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the big bell answered deep and round");
  });
});

describe("BelltowerStrikingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerStrikingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it marked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tonight's striking is on the board");
  });
});

describe("BelltowerChamberRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BelltowerChamberRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it aired" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the chamber smells of stone and fresh air");
  });
});

describe("BelltowerMethodRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<BelltowerMethodRow />)).toContain("The methods");
  });
});
