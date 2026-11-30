import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { EdgewaxGlideRow } from "../src/components/edgewax-glide-row";
import { EdgewaxStanceRow } from "../src/components/edgewax-stance-row";
import { EdgewaxDeckRow } from "../src/components/edgewax-deck-row";
import { EdgewaxSockRow } from "../src/components/edgewax-sock-row";
import { EdgewaxDryerRow } from "../src/components/edgewax-dryer-row";
import { EdgewaxBeaconRow } from "../src/components/edgewax-beacon-row";
import { EdgewaxRackRow } from "../src/components/edgewax-rack-row";
import { EdgewaxRadioRow } from "../src/components/edgewax-radio-row";
import { EdgewaxPennantRow } from "../src/components/edgewax-pennant-row";
import { EdgewaxMatRow } from "../src/components/edgewax-mat-row";
import { EdgewaxIronRow } from "../src/components/edgewax-iron-row";
import { EdgewaxHandWarmerRow } from "../src/components/edgewax-hand-warmer-row";

describe("EdgewaxGlideRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxGlideRow />);
    fireEvent.click(screen.getByRole("button", { name: "Spring slush" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the soft yellow one; afternoons in April.");
  });
});

describe("EdgewaxStanceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxStanceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Goofy" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("right foot forward; one in four riders.");
  });
});

describe("EdgewaxDeckRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxDeckRow />);
    fireEvent.click(screen.getByRole("button", { name: "The powder deck" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("wide nose, short tail; only comes out on the big days.");
  });
});

describe("EdgewaxSockRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxSockRow />);
    fireEvent.click(screen.getByRole("button", { name: "The thick ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("warm over tight; the first-timer's friend.");
  });
});

describe("EdgewaxDryerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxDryerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them loaded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Every post humming; tomorrow's first fittings start dry.");
  });
});

describe("EdgewaxBeaconRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxBeaconRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("All send and search clean; the kits hang ready.");
  });
});

describe("EdgewaxRackRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxRackRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Rack by the door; the four o'clock returns have a home.");
  });
});

describe("EdgewaxRadioRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxRadioRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it charged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Charged and clicking; the lift office is one call away.");
  });
});

describe("EdgewaxPennantRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxPennantRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it flying" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Pennant up; the passers-by already know.");
  });
});

describe("EdgewaxMatRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxMatRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them shaken" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Mats dry and flat; the morning melt has somewhere to go.");
  });
});

describe("EdgewaxIronRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxIronRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it resting" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Iron cool, cord wrapped; the tuning corner is shut down right.");
  });
});

describe("EdgewaxHandWarmerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<EdgewaxHandWarmerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Box full; the first cold fingers are covered.");
  });
});

describe("Edgewax batch SSR smoke", () => {
  it("every component renders its title through renderToStaticMarkup", () => {
    expect(renderToStaticMarkup(<EdgewaxGlideRow />)).toContain("glide");
    expect(renderToStaticMarkup(<EdgewaxStanceRow />)).toContain("The stance");
    expect(renderToStaticMarkup(<EdgewaxDeckRow />)).toContain("The board wall");
    expect(renderToStaticMarkup(<EdgewaxSockRow />)).toContain("The sock wall");
    expect(renderToStaticMarkup(<EdgewaxDryerRow />)).toContain("Boot dryers");
    expect(renderToStaticMarkup(<EdgewaxBeaconRow />)).toContain("Beacons");
    expect(renderToStaticMarkup(<EdgewaxRackRow />)).toContain("Return rack");
    expect(renderToStaticMarkup(<EdgewaxRadioRow />)).toContain("Lift radio");
    expect(renderToStaticMarkup(<EdgewaxPennantRow />)).toContain("Powder pennant");
    expect(renderToStaticMarkup(<EdgewaxMatRow />)).toContain("Rubber mats");
    expect(renderToStaticMarkup(<EdgewaxIronRow />)).toContain("Wax iron");
    expect(renderToStaticMarkup(<EdgewaxHandWarmerRow />)).toContain("Hand warmers");
  });
});
