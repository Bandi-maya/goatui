import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { CheesemongerKnifeRow } from "../src/components/cheesemonger-knife-row";
import { CheesemongerPaperRow } from "../src/components/cheesemonger-paper-row";
import { CheesemongerTwineRow } from "../src/components/cheesemonger-twine-row";
import { CheesemongerMuslinRow } from "../src/components/cheesemonger-muslin-row";
import { CheesemongerTurnRow } from "../src/components/cheesemonger-turn-row";
import { CheesemongerWireRow } from "../src/components/cheesemonger-wire-row";
import { CheesemongerShelfRow } from "../src/components/cheesemonger-shelf-row";
import { CheesemongerFacingRow } from "../src/components/cheesemonger-facing-row";
import { CheesemongerScrapeRow } from "../src/components/cheesemonger-scrape-row";
import { CheesemongerCrumbRow } from "../src/components/cheesemonger-crumb-row";
import { CheesemongerSignRow } from "../src/components/cheesemonger-sign-row";
import { CheesemongerBroomRow } from "../src/components/cheesemonger-broom-row";

describe("CheesemongerKnifeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerKnifeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The plane" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("curls the hard stuff wafer thin.");
  });
});

describe("CheesemongerPaperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerPaperRow />);
    fireEvent.click(screen.getByRole("button", { name: "The printed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hampers all go out in it.");
  });
});

describe("CheesemongerTwineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerTwineRow />);
    fireEvent.click(screen.getByRole("button", { name: "The raffia" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hamper orders ask for it by name.");
  });
});

describe("CheesemongerMuslinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerMuslinRow />);
    fireEvent.click(screen.getByRole("button", { name: "The stocking net" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("keeps the flies off in the back room.");
  });
});

describe("CheesemongerTurnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerTurnRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them turned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every truckle is resting on its other face.");
  });
});

describe("CheesemongerWireRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerWireRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it changed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cutter sings through the hard stuff again.");
  });
});

describe("CheesemongerShelfRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerShelfRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shelves are clean for the morning wheels.");
  });
});

describe("CheesemongerFacingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerFacingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them faced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the best rinds are showing to the street.");
  });
});

describe("CheesemongerScrapeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerScrapeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it scraped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the marble is clean for tomorrow.");
  });
});

describe("CheesemongerCrumbRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerCrumbRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tray is bare for tomorrow's crumbs.");
  });
});

describe("CheesemongerSignRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerSignRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pavement knows the day's special.");
  });
});

describe("CheesemongerBroomRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CheesemongerBroomRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swept" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor is clear for the morning shift.");
  });
});

describe("CheesemongerKnifeRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<CheesemongerKnifeRow />)).toContain("counter knives");
  });
});
