import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { StorageunitUnitRow } from "../src/components/storageunit-unit-row";
import { StorageunitPadlockRow } from "../src/components/storageunit-padlock-row";
import { StorageunitBoxRow } from "../src/components/storageunit-box-row";
import { StorageunitCorridorRow } from "../src/components/storageunit-corridor-row";
import { StorageunitCobwebRow } from "../src/components/storageunit-cobweb-row";
import { StorageunitGutterRow } from "../src/components/storageunit-gutter-row";
import { StorageunitVendingRow } from "../src/components/storageunit-vending-row";
import { StorageunitParcelRow } from "../src/components/storageunit-parcel-row";
import { StorageunitAgreementRow } from "../src/components/storageunit-agreement-row";
import { StorageunitForkliftRow } from "../src/components/storageunit-forklift-row";
import { StorageunitGreasepotRow } from "../src/components/storageunit-greasepot-row";
import { StorageunitDollyRow } from "../src/components/storageunit-dolly-row";

describe("StorageunitUnitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitUnitRow />);
    fireEvent.click(screen.getByRole("button", { name: "The drive-up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("reverse up, open the door, done");
  });
});

describe("StorageunitPadlockRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitPadlockRow />);
    fireEvent.click(screen.getByRole("button", { name: "The discus" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shackle barely shows");
  });
});

describe("StorageunitBoxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitBoxRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wardrobe box" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the clothes stay on their hangers");
  });
});

describe("StorageunitCorridorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitCorridorRow />);
    fireEvent.click(screen.getByRole("button", { name: "The upstairs ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lighter loads and lower rent");
  });
});

describe("StorageunitCobwebRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitCobwebRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the high corners are tidy over every door");
  });
});

describe("StorageunitGutterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitGutterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the gutters run clear over every unit door");
  });
});

describe("StorageunitVendingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitVendingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it restocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the vending machine is full for the weekend");
  });
});

describe("StorageunitParcelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitParcelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them shelved" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every parcel sits under its unit number");
  });
});

describe("StorageunitAgreementRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitAgreementRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them signed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the day's agreements are countersigned and away");
  });
});

describe("StorageunitForkliftRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitForkliftRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it charged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the forklift is on a full charge for the morning");
  });
});

describe("StorageunitGreasepotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitGreasepotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them greased" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the unit doors run smooth and quiet");
  });
});

describe("StorageunitDollyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<StorageunitDollyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tucked away" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the dolly is back under the counter for tomorrow");
  });
});

describe("StorageunitUnitRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<StorageunitUnitRow />)).toContain("The units");
  });
});
