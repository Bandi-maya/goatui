import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { WindowcleanerPoleRow } from "../src/components/windowcleaner-pole-row";
import { WindowcleanerScraperRow } from "../src/components/windowcleaner-scraper-row";
import { WindowcleanerRubberRow } from "../src/components/windowcleaner-rubber-row";
import { WindowcleanerWellyRow } from "../src/components/windowcleaner-welly-row";
import { WindowcleanerResinRow } from "../src/components/windowcleaner-resin-row";
import { WindowcleanerScrimRow } from "../src/components/windowcleaner-scrim-row";
import { WindowcleanerKnockRow } from "../src/components/windowcleaner-knock-row";
import { WindowcleanerWaterproofRow } from "../src/components/windowcleaner-waterproof-row";
import { WindowcleanerOwnRow } from "../src/components/windowcleaner-own-row";
import { WindowcleanerPipeRow } from "../src/components/windowcleaner-pipe-row";
import { WindowcleanerShedRow } from "../src/components/windowcleaner-shed-row";
import { WindowcleanerButtRow } from "../src/components/windowcleaner-butt-row";

describe("WindowcleanerPoleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerPoleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The long reach" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the old rectory windows need every foot.");
  });
});

describe("WindowcleanerScraperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerScraperRow />);
    fireEvent.click(screen.getByRole("button", { name: "The six-inch" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the conservatory roof panes take it.");
  });
});

describe("WindowcleanerRubberRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerRubberRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fourteen-inch" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the whole round runs on it.");
  });
});

describe("WindowcleanerWellyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerWellyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The leaky pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fine until lunchtime, no longer.");
  });
});

describe("WindowcleanerResinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerResinRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it changed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the water runs pure again for the week's glass.");
  });
});

describe("WindowcleanerScrimRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerScrimRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them bleached" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tomorrow's scrims will be bright.");
  });
});

describe("WindowcleanerKnockRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerKnockRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it done" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every knocked house has paid or promised.");
  });
});

describe("WindowcleanerWaterproofRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerWaterproofRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("dry shoulders for the morning.");
  });
});

describe("WindowcleanerOwnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerOwnRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sparkling" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shop front shows the round how it is done.");
  });
});

describe("WindowcleanerPipeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerPipeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them lagged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the filling point is safe for winter.");
  });
});

describe("WindowcleanerShedRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerShedRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tidied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every handle and head is where it should be.");
  });
});

describe("WindowcleanerButtRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WindowcleanerButtRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the butt is ready for the week's rinsing.");
  });
});

describe("WindowcleanerPoleRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<WindowcleanerPoleRow />)).toContain("The poles");
  });
});
