import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TilesetterTrowelRow } from "../src/components/tilesetter-trowel-row";
import { TilesetterMosaicRow } from "../src/components/tilesetter-mosaic-row";
import { TilesetterTerrazzoRow } from "../src/components/tilesetter-terrazzo-row";
import { TilesetterKneelerRow } from "../src/components/tilesetter-kneeler-row";
import { TilesetterWetsawRow } from "../src/components/tilesetter-wetsaw-row";
import { TilesetterMortarRow } from "../src/components/tilesetter-mortar-row";
import { TilesetterGroutRow } from "../src/components/tilesetter-grout-row";
import { TilesetterBattenRow } from "../src/components/tilesetter-batten-row";
import { TilesetterScreedRow } from "../src/components/tilesetter-screed-row";
import { TilesetterSealantRow } from "../src/components/tilesetter-sealant-row";
import { TilesetterRubbleRow } from "../src/components/tilesetter-rubble-row";
import { TilesetterStraightedgeRow } from "../src/components/tilesetter-straightedge-row";

describe("TilesetterTrowelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterTrowelRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 12mm one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it feeds the big floor tiles");
  });
});

describe("TilesetterMosaicRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterMosaicRow />);
    fireEvent.click(screen.getByRole("button", { name: "The pearl one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it catches every lamp");
  });
});

describe("TilesetterTerrazzoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterTerrazzoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The encaustic one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the colour runs right through");
  });
});

describe("TilesetterKneelerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterKneelerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The old one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("flat in the middle, still loved");
  });
});

describe("TilesetterWetsawRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterWetsawRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the blade runs wet and quiet");
  });
});

describe("TilesetterMortarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterMortarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it mixed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the ridges hold their shape");
  });
});

describe("TilesetterGroutRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterGroutRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rolled shut" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the powder keeps dry till Friday");
  });
});

describe("TilesetterBattenRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterBattenRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first course has somewhere true to sit");
  });
});

describe("TilesetterScreedRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterScreedRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it levelled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the straightedge sits quiet everywhere");
  });
});

describe("TilesetterSealantRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterSealantRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them dated" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the oldest tube goes out first");
  });
});

describe("TilesetterRubbleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterRubbleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them tied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sacks stack neat by the door");
  });
});

describe("TilesetterStraightedgeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TilesetterStraightedgeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it true" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no daylight shows");
  });
});

describe("TilesetterTrowelRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TilesetterTrowelRow />)).toContain("The trowels");
  });
});
