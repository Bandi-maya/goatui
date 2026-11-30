import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { WoolmillThrowRow } from "../src/components/woolmill-throw-row";
import { WoolmillScarfRow } from "../src/components/woolmill-scarf-row";
import { WoolmillYarnRow } from "../src/components/woolmill-yarn-row";
import { WoolmillSheepskinRow } from "../src/components/woolmill-sheepskin-row";
import { WoolmillFleeceRow } from "../src/components/woolmill-fleece-row";
import { WoolmillSecondsRow } from "../src/components/woolmill-seconds-row";
import { WoolmillPriceGunRow } from "../src/components/woolmill-price-gun-row";
import { WoolmillLavenderRow } from "../src/components/woolmill-lavender-row";
import { WoolmillPaperBagRow } from "../src/components/woolmill-paper-bag-row";
import { WoolmillWinderRow } from "../src/components/woolmill-winder-row";
import { WoolmillDarningRow } from "../src/components/woolmill-darning-row";
import { WoolmillLeafletRow } from "../src/components/woolmill-leaflet-row";

describe("WoolmillThrowRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillThrowRow />);
    fireEvent.click(screen.getByRole("button", { name: "The Shetland" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it will outlive us all.");
  });
});

describe("WoolmillScarfRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillScarfRow />);
    fireEvent.click(screen.getByRole("button", { name: "The tartan" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("woven on the big loom upstairs.");
  });
});

describe("WoolmillYarnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillYarnRow />);
    fireEvent.click(screen.getByRole("button", { name: "The heather dye" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it sells out every autumn.");
  });
});

describe("WoolmillSheepskinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillSheepskinRow />);
    fireEvent.click(screen.getByRole("button", { name: "The natural brown" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no two match, which is the point.");
  });
});

describe("WoolmillFleeceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillFleeceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fluffed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first small hand is already in it.");
  });
});

describe("WoolmillSecondsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillSecondsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tidied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bargain hunters can see the labels again.");
  });
});

describe("WoolmillPriceGunRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillPriceGunRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it loaded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the new throws get their tags before the doors open.");
  });
});

describe("WoolmillLavenderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillLavenderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the basket smells like the garden in July.");
  });
});

describe("WoolmillPaperBagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillPaperBagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them refilled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no throw leaves in a borrowed carrier.");
  });
});

describe("WoolmillWinderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillWinderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it clamped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first skein becomes a cake before the tea break.");
  });
});

describe("WoolmillDarningRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillDarningRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them restocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every holey jumper in the county has hope.");
  });
});

describe("WoolmillLeafletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WoolmillLeafletRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fanned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the scarf pattern is the first thing every hand reaches for.");
  });
});

describe("WoolmillThrowRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<WoolmillThrowRow />)).toContain("throws");
  });
});
