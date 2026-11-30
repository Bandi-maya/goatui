import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { CamperhireCampervanRow } from "../src/components/camperhire-campervan-row";
import { CamperhireDuvetRow } from "../src/components/camperhire-duvet-row";
import { CamperhireHookupRow } from "../src/components/camperhire-hookup-row";
import { CamperhireCrockeryRow } from "../src/components/camperhire-crockery-row";
import { CamperhireWalkroundRow } from "../src/components/camperhire-walkround-row";
import { CamperhireMileageRow } from "../src/components/camperhire-mileage-row";
import { CamperhireGasbottleRow } from "../src/components/camperhire-gasbottle-row";
import { CamperhireLevellingRow } from "../src/components/camperhire-levelling-row";
import { CamperhireCassetteRow } from "../src/components/camperhire-cassette-row";
import { CamperhireGreywaterRow } from "../src/components/camperhire-greywater-row";
import { CamperhireDinetteRow } from "../src/components/camperhire-dinette-row";
import { CamperhireMainsleadRow } from "../src/components/camperhire-mainslead-row";

describe("CamperhireCampervanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireCampervanRow />);
    fireEvent.click(screen.getByRole("button", { name: "The long one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("six belts and a proper table");
  });
});

describe("CamperhireDuvetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireDuvetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The family one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("four of everything");
  });
});

describe("CamperhireHookupRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireHookupRow />);
    fireEvent.click(screen.getByRole("button", { name: "The short one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fine for the practice bay");
  });
});

describe("CamperhireCrockeryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireCrockeryRow />);
    fireEvent.click(screen.getByRole("button", { name: "The enamel one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it rattles and survives");
  });
});

describe("CamperhireWalkroundRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireWalkroundRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it done" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sheet is signed and the photos saved");
  });
});

describe("CamperhireMileageRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireMileageRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it noted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the figure sits in the handover book");
  });
});

describe("CamperhireGasbottleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireGasbottleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it connected" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hob rings light first time");
  });
});

describe("CamperhireLevellingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireLevellingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them stowed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the chocks ride quiet under the seat");
  });
});

describe("CamperhireCassetteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireCassetteRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cassette slides home clean");
  });
});

describe("CamperhireGreywaterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireGreywaterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it drained" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tank rides light and quiet");
  });
});

describe("CamperhireDinetteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireDinetteRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it made up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cushions square off neatly");
  });
});

describe("CamperhireMainsleadRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamperhireMainsleadRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it coiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lead hangs in tidy loops");
  });
});

describe("CamperhireCampervanRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<CamperhireCampervanRow />)).toContain("The campervans");
  });
});
