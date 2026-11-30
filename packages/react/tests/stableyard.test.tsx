import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { StableyardPonyRow } from "../src/components/stableyard-pony-row";
import { StableyardSaddleRow } from "../src/components/stableyard-saddle-row";
import { StableyardRugRow } from "../src/components/stableyard-rug-row";
import { StableyardGroomingRow } from "../src/components/stableyard-grooming-row";
import { StableyardHayRow } from "../src/components/stableyard-hay-row";
import { StableyardTroughRow } from "../src/components/stableyard-trough-row";
import { StableyardLickRow } from "../src/components/stableyard-lick-row";
import { StableyardMountRow } from "../src/components/stableyard-mount-row";
import { StableyardRakeRow } from "../src/components/stableyard-rake-row";
import { StableyardShavingsRow } from "../src/components/stableyard-shavings-row";
import { StableyardHoofPickRow } from "../src/components/stableyard-hoof-pick-row";
import { StableyardBarrowRow } from "../src/components/stableyard-barrow-row";

describe("StableyardPonyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardPonyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Treacle" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fast off the leg for the confident riders.");
  });
});

describe("StableyardSaddleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardSaddleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The dressage" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the flatwork lessons in the school.");
  });
});

describe("StableyardRugRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardRugRow />);
    fireEvent.click(screen.getByRole("button", { name: "The cooler" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("while they dry off.");
  });
});

describe("StableyardGroomingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardGroomingRow />);
    fireEvent.click(screen.getByRole("button", { name: "The kids' glitter kit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every brush has sparkles.");
  });
});

describe("StableyardHayRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardHayRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every stable has supper waiting.");
  });
});

describe("StableyardTroughRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardTroughRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it scrubbed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the water is clear for the morning rides.");
  });
});

describe("StableyardLickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardLickRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every pony has its lick for the week.");
  });
});

describe("StableyardMountRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardMountRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first rider steps up on a dry block.");
  });
});

describe("StableyardRakeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardRakeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it pulled round" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the surface is level for the jumping lesson.");
  });
});

describe("StableyardShavingsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardShavingsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark one split" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the evening stables get fresh beds.");
  });
});

describe("StableyardHoofPickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardHoofPickRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every rider finds a pick without hunting.");
  });
});

describe("StableyardBarrowRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StableyardBarrowRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the yard is clear for the first ride.");
  });
});

describe("StableyardPonyRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<StableyardPonyRow />)).toContain("lesson ponies");
  });
});
