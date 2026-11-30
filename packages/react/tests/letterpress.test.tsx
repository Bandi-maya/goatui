import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LetterpressSortsRow } from "../src/components/letterpress-sorts-row";
import { LetterpressStickRow } from "../src/components/letterpress-stick-row";
import { LetterpressChaseRow } from "../src/components/letterpress-chase-row";
import { LetterpressQuoinsRow } from "../src/components/letterpress-quoins-row";
import { LetterpressPiedRow } from "../src/components/letterpress-pied-row";
import { LetterpressHickeyRow } from "../src/components/letterpress-hickey-row";
import { LetterpressTympanRow } from "../src/components/letterpress-tympan-row";
import { LetterpressFrisketRow } from "../src/components/letterpress-frisket-row";
import { LetterpressBrayerRow } from "../src/components/letterpress-brayer-row";
import { LetterpressGalleyRow } from "../src/components/letterpress-galley-row";
import { LetterpressRegletRow } from "../src/components/letterpress-reglet-row";
import { LetterpressDevilRow } from "../src/components/letterpress-devil-row";

describe("LetterpressSortsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressSortsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The a box" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("close second on a wordy job");
  });
});

describe("LetterpressStickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressStickRow />);
    fireEvent.click(screen.getByRole("button", { name: "The short one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lives in the apron pocket");
  });
});

describe("LetterpressChaseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressChaseRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("cards and tickets");
  });
});

describe("LetterpressQuoinsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressQuoinsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick fingers");
  });
});

describe("LetterpressPiedRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressPiedRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("home in its own box");
  });
});

describe("LetterpressHickeyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressHickeyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them picked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("comes up clean");
  });
});

describe("LetterpressTympanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressTympanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it changed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sharp, even bite");
  });
});

describe("LetterpressFrisketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressFrisketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pins hold true");
  });
});

describe("LetterpressBrayerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressBrayerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tacky-side up");
  });
});

describe("LetterpressGalleyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressGalleyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them tied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("till the job is wanted");
  });
});

describe("LetterpressRegletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressRegletRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("home in its own slot");
  });
});

describe("LetterpressDevilRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LetterpressDevilRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark him sent" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("full by tea");
  });
});

describe("LetterpressSortsRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<LetterpressSortsRow />)).toContain("The sorts");
  });
});
