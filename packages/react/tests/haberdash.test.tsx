import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { HaberdashRibbonRow } from "../src/components/haberdash-ribbon-row";
import { HaberdashCordRow } from "../src/components/haberdash-cord-row";
import { HaberdashBuckleRow } from "../src/components/haberdash-buckle-row";
import { HaberdashBeadRow } from "../src/components/haberdash-bead-row";
import { HaberdashThimbleRow } from "../src/components/haberdash-thimble-row";
import { HaberdashPincushionRow } from "../src/components/haberdash-pincushion-row";
import { HaberdashRipperRow } from "../src/components/haberdash-ripper-row";
import { HaberdashPopperRow } from "../src/components/haberdash-popper-row";
import { HaberdashHookRow } from "../src/components/haberdash-hook-row";
import { HaberdashRemnantRow } from "../src/components/haberdash-remnant-row";
import { HaberdashOddsRow } from "../src/components/haberdash-odds-row";
import { HaberdashPompomRow } from "../src/components/haberdash-pompom-row";

describe("HaberdashRibbonRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashRibbonRow />);
    fireEvent.click(screen.getByRole("button", { name: "The grosgrain" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("holds a bow like nothing else.");
  });
});

describe("HaberdashCordRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashCordRow />);
    fireEvent.click(screen.getByRole("button", { name: "The drawcord" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the repair jobs all want it.");
  });
});

describe("HaberdashBuckleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashBuckleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The self-cover" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("covered in the dress fabric itself.");
  });
});

describe("HaberdashBeadRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashBeadRow />);
    fireEvent.click(screen.getByRole("button", { name: "The pearl" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("treasured by the box.");
  });
});

describe("HaberdashThimbleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashThimbleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every size is back in the tray.");
  });
});

describe("HaberdashPincushionRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashPincushionRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cushion is bristling for the day's fittings.");
  });
});

describe("HaberdashRipperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashRipperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jar is full of fresh rippers.");
  });
});

describe("HaberdashPopperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashPopperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them restocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every size of popper is on the rail.");
  });
});

describe("HaberdashHookRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashHookRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fanned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("both colours show at a glance.");
  });
});

describe("HaberdashRemnantRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashRemnantRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tidied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bargains are visible again.");
  });
});

describe("HaberdashOddsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashOddsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every lone button has found its drawer.");
  });
});

describe("HaberdashPompomRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HaberdashPompomRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the box is a riot of colour again.");
  });
});

describe("HaberdashRibbonRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<HaberdashRibbonRow />)).toContain("ribbons");
  });
});
