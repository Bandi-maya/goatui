import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { cn } from "../src/lib/utils";

import { FossilshopCastRow } from "../src/components/fossilshop-cast-row";
import { FossilshopGeodeRow } from "../src/components/fossilshop-geode-row";
import { FossilshopTumbledRow } from "../src/components/fossilshop-tumbled-row";
import { FossilshopLensRow } from "../src/components/fossilshop-lens-row";
import { FossilshopFloatRow } from "../src/components/fossilshop-float-row";
import { FossilshopDigBinRow } from "../src/components/fossilshop-dig-bin-row";
import { FossilshopPennyPressRow } from "../src/components/fossilshop-penny-press-row";
import { FossilshopPostcardRow } from "../src/components/fossilshop-postcard-row";
import { FossilshopPlushRow } from "../src/components/fossilshop-plush-row";
import { FossilshopGlowRow } from "../src/components/fossilshop-glow-row";
import { FossilshopFindCaseRow } from "../src/components/fossilshop-find-case-row";
import { FossilshopMagnetRow } from "../src/components/fossilshop-magnet-row";

describe("FossilshopCastRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopCastRow />);
    fireEvent.click(screen.getByRole("button", { name: "Ammonite" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the spiral everyone knows; small enough for a pocket.");
  });
});

describe("FossilshopGeodeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopGeodeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Coconut geode" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("two hands and a firm tap; the birthday favourite.");
  });
});

describe("FossilshopTumbledRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopTumbledRow />);
    fireEvent.click(screen.getByRole("button", { name: "Snowflake obsidian" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("black with grey snow; the geology teacher\'s bag.");
  });
});

describe("FossilshopLensRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopLensRow />);
    fireEvent.click(screen.getByRole("button", { name: "Loupe" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ten times closer; the fossil hunters\' choice.");
  });
});

describe("FossilshopFloatRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopFloatRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Drawer balances to the penny; change for the first school group.");
  });
});

describe("FossilshopDigBinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopDigBinRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sieved" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Sand turned, fifty teeth back in; the first small hand finds one.");
  });
});

describe("FossilshopPennyPressRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopPennyPressRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("All four designs press clean; the trilobite is sharpest.");
  });
});

describe("FossilshopPostcardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopPostcardRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it spun" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Fresh cards to the front; the whale skeleton faces the door.");
  });
});

describe("FossilshopPlushRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopPlushRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fluffed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Every dino upright; the stegosaurus rescued once again.");
  });
});

describe("FossilshopGlowRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopGlowRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them charged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Lamp on since opening; the corner glows like a cave pool.");
  });
});

describe("FossilshopFindCaseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopFindCaseRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cased" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Light on, card straight; the ammonite gets its week.");
  });
});

describe("FossilshopMagnetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FossilshopMagnetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it faced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Rows even, gaps gone; the pterosaur magnets hover at the top.");
  });
});

describe("Fossilshop batch SSR smoke", () => {
  it("every component renders its title through renderToStaticMarkup", () => {
    expect(renderToStaticMarkup(<FossilshopCastRow />)).toContain("The casts");
    expect(renderToStaticMarkup(<FossilshopGeodeRow />)).toContain("Crack-your-own");
    expect(renderToStaticMarkup(<FossilshopTumbledRow />)).toContain("Tumbled stones");
    expect(renderToStaticMarkup(<FossilshopLensRow />)).toContain("The lenses");
    expect(renderToStaticMarkup(<FossilshopFloatRow />)).toContain("The float");
    expect(renderToStaticMarkup(<FossilshopDigBinRow />)).toContain("The dig bin");
    expect(renderToStaticMarkup(<FossilshopPennyPressRow />)).toContain("Penny press");
    expect(renderToStaticMarkup(<FossilshopPostcardRow />)).toContain("The spinner");
    expect(renderToStaticMarkup(<FossilshopPlushRow />)).toContain("The plush pit");
    expect(renderToStaticMarkup(<FossilshopGlowRow />)).toContain("Glow corner");
    expect(renderToStaticMarkup(<FossilshopFindCaseRow />)).toContain("Find of the week");
    expect(renderToStaticMarkup(<FossilshopMagnetRow />)).toContain("Magnet board");
  });
});
