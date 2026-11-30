import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ScrapyardWeighbridgeRow } from "../src/components/scrapyard-weighbridge-row";
import { ScrapyardFerrousSorterRow } from "../src/components/scrapyard-ferrous-sorter-row";
import { ScrapyardCrusherRow } from "../src/components/scrapyard-crusher-row";
import { ScrapyardGantryRow } from "../src/components/scrapyard-gantry-row";
import { ScrapyardSwarfRow } from "../src/components/scrapyard-swarf-row";
import { ScrapyardConverterRow } from "../src/components/scrapyard-converter-row";
import { ScrapyardStillageRow } from "../src/components/scrapyard-stillage-row";
import { ScrapyardGirderRow } from "../src/components/scrapyard-girder-row";
import { ScrapyardRebarRow } from "../src/components/scrapyard-rebar-row";
import { ScrapyardManifoldRow } from "../src/components/scrapyard-manifold-row";
import { ScrapyardFlywheelRow } from "../src/components/scrapyard-flywheel-row";
import { ScrapyardSlingRow } from "../src/components/scrapyard-sling-row";

describe("ScrapyardWeighbridgeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardWeighbridgeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The artic" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the plate reads gross first, tare after the drop");
  });
});

describe("ScrapyardFerrousSorterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardFerrousSorterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The non-ferrous mound" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the good stuff lands here");
  });
});

describe("ScrapyardCrusherRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardCrusherRow />);
    fireEvent.click(screen.getByRole("button", { name: "The coupe" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it slides under the ram without a fuss");
  });
});

describe("ScrapyardGantryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardGantryRow />);
    fireEvent.click(screen.getByRole("button", { name: "The propshaft" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it comes down slow and level");
  });
});

describe("ScrapyardSwarfRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardSwarfRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor shows clean around every machine");
  });
});

describe("ScrapyardConverterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardConverterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them away" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("behind the strongbox door");
  });
});

describe("ScrapyardStillageRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardStillageRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sent" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the yard keeps none past Friday");
  });
});

describe("ScrapyardGirderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardGirderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sheared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("each length lies true on the trestles");
  });
});

describe("ScrapyardRebarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardRebarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bent" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every hoop matches the card on the wall");
  });
});

describe("ScrapyardManifoldRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardManifoldRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them blasted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clean silver at every flange");
  });
});

describe("ScrapyardFlywheelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardFlywheelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them faced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("runs true under the dial");
  });
});

describe("ScrapyardSlingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ScrapyardSlingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every eye and seam passes the hand tug");
  });
});

describe("ScrapyardWeighbridgeRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ScrapyardWeighbridgeRow />)).toContain("The weighbridge");
  });
});
