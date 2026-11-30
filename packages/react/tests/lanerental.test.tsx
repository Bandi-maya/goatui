import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LanerentalTagRow } from "../src/components/lanerental-tag-row";
import { LanerentalShoeBagRow } from "../src/components/lanerental-shoe-bag-row";
import { LanerentalCubbyRow } from "../src/components/lanerental-cubby-row";
import { LanerentalShoehornRow } from "../src/components/lanerental-shoehorn-row";
import { LanerentalSqueakRow } from "../src/components/lanerental-squeak-row";
import { LanerentalReturnTubRow } from "../src/components/lanerental-return-tub-row";
import { LanerentalGumRow } from "../src/components/lanerental-gum-row";
import { LanerentalMopRow } from "../src/components/lanerental-mop-row";
import { LanerentalBenchRow } from "../src/components/lanerental-bench-row";
import { LanerentalUvRow } from "../src/components/lanerental-uv-row";
import { LanerentalPowderRow } from "../src/components/lanerental-powder-row";
import { LanerentalToeCapRow } from "../src/components/lanerental-toe-cap-row";

describe("LanerentalTagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalTagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Blue tags" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pot is fullest.");
  });
});

describe("LanerentalShoeBagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalShoeBagRow />);
    fireEvent.click(screen.getByRole("button", { name: "The zip one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("survives the car boot.");
  });
});

describe("LanerentalCubbyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalCubbyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The middle block" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("most feet live here.");
  });
});

describe("LanerentalShoehornRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalShoehornRow />);
    fireEvent.click(screen.getByRole("button", { name: "The kids' one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("goes missing most.");
  });
});

describe("LanerentalSqueakRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalSqueakRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("back in the cubby.");
  });
});

describe("LanerentalReturnTubRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalReturnTubRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the one-way flow holds.");
  });
});

describe("LanerentalGumRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalGumRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no surprises for the next renter.");
  });
});

describe("LanerentalMopRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalMopRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fresh" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the slush season can come.");
  });
});

describe("LanerentalBenchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalBenchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tomorrow's first fitting starts right.");
  });
});

describe("LanerentalUvRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalUvRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it run" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("four fresh pairs ready for the rush.");
  });
});

describe("LanerentalPowderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalPowderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sticky soles sorted at the counter.");
  });
});

describe("LanerentalToeCapRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LanerentalToeCapRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them swapped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pairs look looked-after.");
  });
});

describe("LanerentalTagRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<LanerentalTagRow />)).toContain("rental tags");
  });
});
