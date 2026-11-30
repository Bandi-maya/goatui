import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { WharfingerCargoRow } from "../src/components/wharfinger-cargo-row";
import { WharfingerLighterRow } from "../src/components/wharfinger-lighter-row";
import { WharfingerMooringRow } from "../src/components/wharfinger-mooring-row";
import { WharfingerPorterRow } from "../src/components/wharfinger-porter-row";
import { WharfingerHawserRow } from "../src/components/wharfinger-hawser-row";
import { WharfingerCapstanRow } from "../src/components/wharfinger-capstan-row";
import { WharfingerFenderRow } from "../src/components/wharfinger-fender-row";
import { WharfingerSteelyardRow } from "../src/components/wharfinger-steelyard-row";
import { WharfingerLadingRow } from "../src/components/wharfinger-lading-row";
import { WharfingerWaybillRow } from "../src/components/wharfinger-waybill-row";
import { WharfingerConsignmentRow } from "../src/components/wharfinger-consignment-row";
import { WharfingerExciseRow } from "../src/components/wharfinger-excise-row";

describe("WharfingerCargoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerCargoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The flint cobbles" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pottery takes");
  });
});

describe("WharfingerLighterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerLighterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Sandmartin" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick on the turn");
  });
});

describe("WharfingerMooringRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerMooringRow />);
    fireEvent.click(screen.getByRole("button", { name: "The lay-by" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("deep water");
  });
});

describe("WharfingerPorterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerPorterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The late gang" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("take over");
  });
});

describe("WharfingerHawserRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerHawserRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hauled taut" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sits quiet");
  });
});

describe("WharfingerCapstanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerCapstanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it manned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a fathom at a time");
  });
});

describe("WharfingerFenderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerFenderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("comes in soft");
  });
});

describe("WharfingerSteelyardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerSteelyardRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no argument");
  });
});

describe("WharfingerLadingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerLadingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("answers to a bill");
  });
});

describe("WharfingerWaybillRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerWaybillRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them copied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("its own proof");
  });
});

describe("WharfingerConsignmentRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerConsignmentRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them off" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("nothing still owing");
  });
});

describe("WharfingerExciseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WharfingerExciseRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them gauged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("signs and the casks can go");
  });
});

describe("WharfingerCargoRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<WharfingerCargoRow />)).toContain("The cargo");
  });
});
