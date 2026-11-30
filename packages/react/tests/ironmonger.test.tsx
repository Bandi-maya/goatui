import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { IronmongerScrewRow } from "../src/components/ironmonger-screw-row";
import { IronmongerNailRow } from "../src/components/ironmonger-nail-row";
import { IronmongerFillerRow } from "../src/components/ironmonger-filler-row";
import { IronmongerSpannerRow } from "../src/components/ironmonger-spanner-row";
import { IronmongerMethsRow } from "../src/components/ironmonger-meths-row";
import { IronmongerTrapRow } from "../src/components/ironmonger-trap-row";
import { IronmongerDocketRow } from "../src/components/ironmonger-docket-row";
import { IronmongerCatalogueRow } from "../src/components/ironmonger-catalogue-row";
import { IronmongerShovelRow } from "../src/components/ironmonger-shovel-row";
import { IronmongerTeapotRow } from "../src/components/ironmonger-teapot-row";
import { IronmongerExtinguisherRow } from "../src/components/ironmonger-extinguisher-row";
import { IronmongerTrolleyRow } from "../src/components/ironmonger-trolley-row";

describe("IronmongerScrewRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerScrewRow />);
    fireEvent.click(screen.getByRole("button", { name: "The pozidrive" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tubs never run low.");
  });
});

describe("IronmongerNailRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerNailRow />);
    fireEvent.click(screen.getByRole("button", { name: "The masonry" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("straight into the brick.");
  });
});

describe("IronmongerFillerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerFillerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The ready-mixed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("straight out of the tub.");
  });
});

describe("IronmongerSpannerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerSpannerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The basin" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("reaches the taps nobody can.");
  });
});

describe("IronmongerMethsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerMethsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the little funnel drips back into the bulk bottle.");
  });
});

describe("IronmongerTrapRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerTrapRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the trap shelf is full and the bait tin is out front.");
  });
});

describe("IronmongerDocketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerDocketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them spiked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the day's dockets sit in order on the spike.");
  });
});

describe("IronmongerCatalogueRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerCatalogueRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it thumbed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the odd order is marked and the rep gets a ring.");
  });
});

describe("IronmongerShovelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerShovelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them out front" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the snow shovels lean against the door for the rush.");
  });
});

describe("IronmongerTeapotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerTeapotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it mashing" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the counter teapot sits on the warm shelf for the regulars.");
  });
});

describe("IronmongerExtinguisherRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerExtinguisherRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it in date" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the extinguisher tag is initialled for the year.");
  });
});

describe("IronmongerTrolleyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<IronmongerTrolleyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wheeled out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shelves get their top-up before the rush.");
  });
});

describe("IronmongerScrewRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<IronmongerScrewRow />)).toContain("The screws");
  });
});
