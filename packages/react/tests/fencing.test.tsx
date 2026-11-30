import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { FencingPanelRow } from "../src/components/fencing-panel-row";
import { FencingPostRow } from "../src/components/fencing-post-row";
import { FencingTrellisRow } from "../src/components/fencing-trellis-row";
import { FencingPicketRow } from "../src/components/fencing-picket-row";
import { FencingPostmixRow } from "../src/components/fencing-postmix-row";
import { FencingMixerRow } from "../src/components/fencing-mixer-row";
import { FencingAugerRow } from "../src/components/fencing-auger-row";
import { FencingLatchRow } from "../src/components/fencing-latch-row";
import { FencingSawbenchRow } from "../src/components/fencing-sawbench-row";
import { FencingStringlineRow } from "../src/components/fencing-stringline-row";
import { FencingBarbedRow } from "../src/components/fencing-barbed-row";
import { FencingOffcutRow } from "../src/components/fencing-offcut-row";

describe("FencingPanelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingPanelRow />);
    fireEvent.click(screen.getByRole("button", { name: "The slatted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("light through the gaps");
  });
});

describe("FencingPostRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingPostRow />);
    fireEvent.click(screen.getByRole("button", { name: "The concrete" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("outlasts us all");
  });
});

describe("FencingTrellisRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingTrellisRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fan" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tops a run of panels");
  });
});

describe("FencingPicketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingPicketRow />);
    fireEvent.click(screen.getByRole("button", { name: "The pointed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("keeps the footballs out");
  });
});

describe("FencingPostmixRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingPostmixRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stacked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pallet stands square by the mixer");
  });
});

describe("FencingMixerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingMixerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it washed out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the drum rings clean for the morning");
  });
});

describe("FencingAugerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingAugerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fueled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the auger starts first pull tomorrow");
  });
});

describe("FencingLatchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingLatchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the latches click sweet in the tin");
  });
});

describe("FencingSawbenchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingSawbenchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swept" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bench is clear for the first cut");
  });
});

describe("FencingStringlineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingStringlineRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wound" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lines hang neat on the peg");
  });
});

describe("FencingBarbedRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingBarbedRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the drums tally with the book");
  });
});

describe("FencingOffcutRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<FencingOffcutRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("kindling one side, firewood the other");
  });
});

describe("FencingPanelRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<FencingPanelRow />)).toContain("The panels");
  });
});
