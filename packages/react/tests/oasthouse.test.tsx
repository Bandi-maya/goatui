import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { OasthouseScuppetRow } from "../src/components/oasthouse-scuppet-row";
import { OasthousePokesRow } from "../src/components/oasthouse-pokes-row";
import { OasthouseFurnaceRow } from "../src/components/oasthouse-furnace-row";
import { OasthouseRoundelRow } from "../src/components/oasthouse-roundel-row";
import { OasthouseSulphurRow } from "../src/components/oasthouse-sulphur-row";
import { OasthouseHorsehairRow } from "../src/components/oasthouse-horsehair-row";
import { OasthouseCindersRow } from "../src/components/oasthouse-cinders-row";
import { OasthouseTurnRow } from "../src/components/oasthouse-turn-row";
import { OasthouseKilnRow } from "../src/components/oasthouse-kiln-row";
import { OasthouseBushelRow } from "../src/components/oasthouse-bushel-row";
import { OasthouseLupulinRow } from "../src/components/oasthouse-lupulin-row";
import { OasthouseSkidsRow } from "../src/components/oasthouse-skids-row";

describe("OasthouseScuppetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseScuppetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The deep one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("gets under the pile");
  });
});

describe("OasthousePokesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthousePokesRow />);
    fireEvent.click(screen.getByRole("button", { name: "The round one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stands on its own");
  });
});

describe("OasthouseFurnaceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseFurnaceRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fierce one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("bites when the lots come up wet");
  });
});

describe("OasthouseRoundelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseRoundelRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick to warm");
  });
});

describe("OasthouseSulphurRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseSulphurRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it lit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("already in the hair");
  });
});

describe("OasthouseHorsehairRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseHorsehairRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tight" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("not a draught gap");
  });
});

describe("OasthouseCindersRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseCindersRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them drawn" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the grate breathes clean");
  });
});

describe("OasthouseTurnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseTurnRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it turned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the low lots are up top");
  });
});

describe("OasthouseKilnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseKilnRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it warm" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the slats take the hand test");
  });
});

describe("OasthouseBushelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseBushelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the heaps agree");
  });
});

describe("OasthouseLupulinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseLupulinRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it brushed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("off the sleeves");
  });
});

describe("OasthouseSkidsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<OasthouseSkidsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them greased" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("slides with one hand");
  });
});

describe("OasthouseScuppetRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<OasthouseScuppetRow />)).toContain("The scuppets");
  });
});
