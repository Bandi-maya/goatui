import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ApiaryshopSuitRow } from "../src/components/apiaryshop-suit-row";
import { ApiaryshopHiveToolRow } from "../src/components/apiaryshop-hive-tool-row";
import { ApiaryshopFoundationRow } from "../src/components/apiaryshop-foundation-row";
import { ApiaryshopExcluderRow } from "../src/components/apiaryshop-excluder-row";
import { ApiaryshopUncappingRow } from "../src/components/apiaryshop-uncapping-row";
import { ApiaryshopExtractorRow } from "../src/components/apiaryshop-extractor-row";
import { ApiaryshopStrainerRow } from "../src/components/apiaryshop-strainer-row";
import { ApiaryshopSettlingRow } from "../src/components/apiaryshop-settling-row";
import { ApiaryshopCappingsRow } from "../src/components/apiaryshop-cappings-row";
import { ApiaryshopNucBoxRow } from "../src/components/apiaryshop-nuc-box-row";
import { ApiaryshopPropolisRow } from "../src/components/apiaryshop-propolis-row";
import { ApiaryshopBucketRow } from "../src/components/apiaryshop-bucket-row";

describe("ApiaryshopSuitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopSuitRow />);
    fireEvent.click(screen.getByRole("button", { name: "The large" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("room for a jumper underneath in spring.");
  });
});

describe("ApiaryshopHiveToolRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopHiveToolRow />);
    fireEvent.click(screen.getByRole("button", { name: "The scraper" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("cleans top bars and box rims in one pass.");
  });
});

describe("ApiaryshopFoundationRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopFoundationRow />);
    fireEvent.click(screen.getByRole("button", { name: "The unwired shallow" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("cuts clean for chunk comb.");
  });
});

describe("ApiaryshopExcluderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopExcluderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The metal" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("outlives the boxes it sits on.");
  });
});

describe("ApiaryshopUncappingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopUncappingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it drained" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tray is clear for the next frame.");
  });
});

describe("ApiaryshopExtractorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopExtractorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it spun clean" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the drum is dry for tomorrow's frames.");
  });
});

describe("ApiaryshopStrainerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopStrainerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them rinsed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("both sieves are bright and ready.");
  });
});

describe("ApiaryshopSettlingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopSettlingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the date is chalked and the lid is on.");
  });
});

describe("ApiaryshopCappingsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopCappingsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it poured off" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wax is ready to wash.");
  });
});

describe("ApiaryshopNucBoxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopNucBoxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark the stack folded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("six nucs stand ready for the next swarm call.");
  });
});

describe("ApiaryshopPropolisRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopPropolisRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them bagged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the scrapings are labelled for the tincture makers.");
  });
});

describe("ApiaryshopBucketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ApiaryshopBucketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sterilised" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the stack is clean for jarring day.");
  });
});

describe("ApiaryshopSuitRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ApiaryshopSuitRow />)).toContain("bee suits");
  });
});
