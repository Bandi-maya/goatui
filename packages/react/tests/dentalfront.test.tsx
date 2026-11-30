import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { DentalfrontRecallRow } from "../src/components/dentalfront-recall-row";
import { DentalfrontFormsRow } from "../src/components/dentalfront-forms-row";
import { DentalfrontReferralRow } from "../src/components/dentalfront-referral-row";
import { DentalfrontNewsletterRow } from "../src/components/dentalfront-newsletter-row";
import { DentalfrontDayListRow } from "../src/components/dentalfront-day-list-row";
import { DentalfrontPackRow } from "../src/components/dentalfront-pack-row";
import { DentalfrontMaskRow } from "../src/components/dentalfront-mask-row";
import { DentalfrontShortnoticeRow } from "../src/components/dentalfront-shortnotice-row";
import { DentalfrontRadiatorRow } from "../src/components/dentalfront-radiator-row";
import { DentalfrontFaxRow } from "../src/components/dentalfront-fax-row";
import { DentalfrontCoolerRow } from "../src/components/dentalfront-cooler-row";
import { DentalfrontEveningRow } from "../src/components/dentalfront-evening-row";

describe("DentalfrontRecallRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontRecallRow />);
    fireEvent.click(screen.getByRole("button", { name: "The yearly lot" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("mostly the new joiners from spring.");
  });
});

describe("DentalfrontFormsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontFormsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The child forms" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a grown-up signs the bottom line.");
  });
});

describe("DentalfrontReferralRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontReferralRow />);
    fireEvent.click(screen.getByRole("button", { name: "The specialist lot" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the desk double-checks the address twice.");
  });
});

describe("DentalfrontNewsletterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontNewsletterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The summer one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the opening hours box gets the most reads.");
  });
});

describe("DentalfrontDayListRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontDayListRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it printed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the day list matches the book, name for name.");
  });
});

describe("DentalfrontPackRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontPackRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them made up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a dozen packs wait under the counter.");
  });
});

describe("DentalfrontMaskRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontMaskRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the box is full for the day.");
  });
});

describe("DentalfrontShortnoticeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontShortnoticeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rung through" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("everyone on the list knows today's answer.");
  });
});

describe("DentalfrontRadiatorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontRadiatorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the radiator hums quiet and warm again.");
  });
});

describe("DentalfrontFaxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontFaxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the overnight letters are with the right dentists.");
  });
});

describe("DentalfrontCoolerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontCoolerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jug is cold for the day's waiting.");
  });
});

describe("DentalfrontEveningRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DentalfrontEveningRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it squared away" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the room opens fresh tomorrow.");
  });
});

describe("DentalfrontRecallRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<DentalfrontRecallRow />)).toContain("The recall batches");
  });
});
