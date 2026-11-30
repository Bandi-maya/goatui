import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TollboothCoinsRow } from "../src/components/tollbooth-coins-row";
import { TollboothTokenRow } from "../src/components/tollbooth-token-row";
import { TollboothReceiptRow } from "../src/components/tollbooth-receipt-row";
import { TollboothMintsRow } from "../src/components/tollbooth-mints-row";
import { TollboothApronRow } from "../src/components/tollbooth-apron-row";
import { TollboothSunglassesRow } from "../src/components/tollbooth-sunglasses-row";
import { TollboothPencilRow } from "../src/components/tollbooth-pencil-row";
import { TollboothMegaphoneRow } from "../src/components/tollbooth-megaphone-row";
import { TollboothBinRow } from "../src/components/tollbooth-bin-row";
import { TollboothFlySwatRow } from "../src/components/tollbooth-fly-swat-row";
import { TollboothEarplugsRow } from "../src/components/tollbooth-earplugs-row";
import { TollboothGlareRow } from "../src/components/tollbooth-glare-row";

describe("TollboothCoinsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothCoinsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The pound coins" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rush eats them whole.");
  });
});

describe("TollboothTokenRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothTokenRow />);
    fireEvent.click(screen.getByRole("button", { name: "The lorry tokens" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("counted twice at shift change.");
  });
});

describe("TollboothReceiptRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothReceiptRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wide ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("nothing else fits.");
  });
});

describe("TollboothMintsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothMintsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fruit ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("gone before the holidays end.");
  });
});

describe("TollboothApronRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothApronRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tied on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the change is at hand.");
  });
});

describe("TollboothSunglassesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothSunglassesRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the evening glare is beaten.");
  });
});

describe("TollboothPencilRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothPencilRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it replaced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tally book is ready.");
  });
});

describe("TollboothMegaphoneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothMegaphoneRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the plaza can hear us.");
  });
});

describe("TollboothBinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothBinRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the next shift starts fresh.");
  });
});

describe("TollboothFlySwatRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothFlySwatRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the booth is a no-fly zone.");
  });
});

describe("TollboothEarplugsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothEarplugsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the night shift is sorted.");
  });
});

describe("TollboothGlareRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TollboothGlareRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it pulled down" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the plate camera sees straight.");
  });
});

describe("TollboothCoinsRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TollboothCoinsRow />)).toContain("coin tubes");
  });
});
