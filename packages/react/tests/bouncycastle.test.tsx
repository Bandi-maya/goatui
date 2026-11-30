import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { BouncycastleCastleRow } from "../src/components/bouncycastle-castle-row";
import { BouncycastleBlowerRow } from "../src/components/bouncycastle-blower-row";
import { BouncycastleSumoRow } from "../src/components/bouncycastle-sumo-row";
import { BouncycastlePegRow } from "../src/components/bouncycastle-peg-row";
import { BouncycastleTestinflateRow } from "../src/components/bouncycastle-testinflate-row";
import { BouncycastleWindcheckRow } from "../src/components/bouncycastle-windcheck-row";
import { BouncycastleDiaryRow } from "../src/components/bouncycastle-diary-row";
import { BouncycastleTarpRow } from "../src/components/bouncycastle-tarp-row";
import { BouncycastleRainplanRow } from "../src/components/bouncycastle-rainplan-row";
import { BouncycastleTrailerRow } from "../src/components/bouncycastle-trailer-row";
import { BouncycastleDehumidifierRow } from "../src/components/bouncycastle-dehumidifier-row";
import { BouncycastleBriefingRow } from "../src/components/bouncycastle-briefing-row";

describe("BouncycastleCastleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleCastleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The slide combo" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("bouncy bit up front, slide off the side");
  });
});

describe("BouncycastleBlowerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleBlowerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The two-horse" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the slides and the big domes");
  });
});

describe("BouncycastleSumoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleSumoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The junior pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("softer landings for the little ones");
  });
});

describe("BouncycastlePegRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastlePegRow />);
    fireEvent.click(screen.getByRole("button", { name: "The storm pegs" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the days the wind gets up");
  });
});

describe("BouncycastleTestinflateRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleTestinflateRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it inflated" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stood proud on the depot floor");
  });
});

describe("BouncycastleWindcheckRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleWindcheckRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wind book holds the morning's readings");
  });
});

describe("BouncycastleDiaryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleDiaryRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it up to date" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every booking, drop and pick-up is in the diary");
  });
});

describe("BouncycastleTarpRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleTarpRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them folded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tarps sit flat on the shelf by size");
  });
});

describe("BouncycastleRainplanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleRainplanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it agreed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rain plan is on the booking card");
  });
});

describe("BouncycastleTrailerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleTrailerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it back" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the trailer is parked up for the night");
  });
});

describe("BouncycastleDehumidifierRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleDehumidifierRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it running" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the weekend's wet castles dry out overhead");
  });
});

describe("BouncycastleBriefingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BouncycastleBriefingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the briefing cards sit in a neat stack on the counter");
  });
});

describe("BouncycastleCastleRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<BouncycastleCastleRow />)).toContain("The castles");
  });
});
