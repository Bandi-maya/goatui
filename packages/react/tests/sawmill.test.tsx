import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { SawmillSawsetRow } from "../src/components/sawmill-sawset-row";
import { SawmillPushstickRow } from "../src/components/sawmill-pushstick-row";
import { SawmillPeaveyRow } from "../src/components/sawmill-peavey-row";
import { SawmillCantRow } from "../src/components/sawmill-cant-row";
import { SawmillSawdustRow } from "../src/components/sawmill-sawdust-row";
import { SawmillMoistureRow } from "../src/components/sawmill-moisture-row";
import { SawmillGulletRow } from "../src/components/sawmill-gullet-row";
import { SawmillBandsawRow } from "../src/components/sawmill-bandsaw-row";
import { SawmillResawRow } from "../src/components/sawmill-resaw-row";
import { SawmillChipperRow } from "../src/components/sawmill-chipper-row";
import { SawmillAdzeRow } from "../src/components/sawmill-adze-row";
import { SawmillSetworksRow } from "../src/components/sawmill-setworks-row";

describe("SawmillSawsetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillSawsetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The coarse one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("leans into the big blades");
  });
});

describe("SawmillPushstickRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillPushstickRow />);
    fireEvent.click(screen.getByRole("button", { name: "The notched one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("holds the thin stock down");
  });
});

describe("SawmillPeaveyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillPeaveyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The spare" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("its point wants a tickle");
  });
});

describe("SawmillCantRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillCantRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a quick job before dinner");
  });
});

describe("SawmillSawdustRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillSawdustRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bagged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor shows");
  });
});

describe("SawmillMoistureRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillMoistureRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them taken" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("its number on the clip");
  });
});

describe("SawmillGulletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillGulletRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("cool and straight");
  });
});

describe("SawmillBandsawRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillBandsawRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it trued" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("without a wander");
  });
});

describe("SawmillResawRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillResawRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the boards come out even");
  });
});

describe("SawmillChipperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillChipperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clear for the next load");
  });
});

describe("SawmillAdzeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillAdzeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it honed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a clean slice off the beam");
  });
});

describe("SawmillSetworksRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SawmillSetworksRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lands on the mark");
  });
});

describe("SawmillSawsetRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<SawmillSawsetRow />)).toContain("The saw sets");
  });
});
