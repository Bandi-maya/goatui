import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { RowingclubErgRow } from "../src/components/rowingclub-erg-row";
import { RowingclubBailerRow } from "../src/components/rowingclub-bailer-row";
import { RowingclubPogiesRow } from "../src/components/rowingclub-pogies-row";
import { RowingclubRudderRow } from "../src/components/rowingclub-rudder-row";
import { RowingclubHooterRow } from "../src/components/rowingclub-hooter-row";
import { RowingclubLycraRow } from "../src/components/rowingclub-lycra-row";
import { RowingclubGangwayRow } from "../src/components/rowingclub-gangway-row";
import { RowingclubRegattaRow } from "../src/components/rowingclub-regatta-row";
import { RowingclubCapsizeRow } from "../src/components/rowingclub-capsize-row";
import { RowingclubRagsRow } from "../src/components/rowingclub-rags-row";
import { RowingclubFlaresRow } from "../src/components/rowingclub-flares-row";
import { RowingclubDefibRow } from "../src/components/rowingclub-defib-row";

describe("RowingclubErgRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubErgRow />);
    fireEvent.click(screen.getByRole("button", { name: "The old one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rattles but it tells the truth");
  });
});

describe("RowingclubBailerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubBailerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("gets into the corners");
  });
});

describe("RowingclubPogiesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubPogiesRow />);
    fireEvent.click(screen.getByRole("button", { name: "The spares" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("mismatched but dry");
  });
});

describe("RowingclubRudderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubRudderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The shallow one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick on the narrow reaches");
  });
});

describe("RowingclubHooterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubHooterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("carries to the far bend");
  });
});

describe("RowingclubLycraRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubLycraRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("dries overnight");
  });
});

describe("RowingclubGangwayRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubGangwayRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it down" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("firm on both pins");
  });
});

describe("RowingclubRegattaRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubRegattaRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them posted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("in before the deadline");
  });
});

describe("RowingclubCapsizeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubCapsizeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it logged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ticked off the drill");
  });
});

describe("RowingclubRagsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubRagsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them binned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lid sits flat");
  });
});

describe("RowingclubFlaresRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubFlaresRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every flare is in date");
  });
});

describe("RowingclubDefibRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<RowingclubDefibRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it in date" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pads and the battery are good");
  });
});

describe("RowingclubErgRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<RowingclubErgRow />)).toContain("The ergs");
  });
});
