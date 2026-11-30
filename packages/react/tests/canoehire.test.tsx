import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { CanoehireKayakRow } from "../src/components/canoehire-kayak-row";
import { CanoehireBuoyancyRow } from "../src/components/canoehire-buoyancy-row";
import { CanoehireSpraydeckRow } from "../src/components/canoehire-spraydeck-row";
import { CanoehireShuttleRow } from "../src/components/canoehire-shuttle-row";
import { CanoehireThrowlineRow } from "../src/components/canoehire-throwline-row";
import { CanoehireWetsuitRow } from "../src/components/canoehire-wetsuit-row";
import { CanoehireDrybagRow } from "../src/components/canoehire-drybag-row";
import { CanoehireSkegRow } from "../src/components/canoehire-skeg-row";
import { CanoehireCockpitRow } from "../src/components/canoehire-cockpit-row";
import { CanoehireBackrestRow } from "../src/components/canoehire-backrest-row";
import { CanoehireThwartRow } from "../src/components/canoehire-thwart-row";
import { CanoehireWeirRow } from "../src/components/canoehire-weir-row";

describe("CanoehireKayakRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireKayakRow />);
    fireEvent.click(screen.getByRole("button", { name: "The yellow tandem" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a shared rhythm");
  });
});

describe("CanoehireBuoyancyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireBuoyancyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 70N ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the open water days");
  });
});

describe("CanoehireSpraydeckRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireSpraydeckRow />);
    fireEvent.click(screen.getByRole("button", { name: "The small cockpit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it seals the little ones");
  });
});

describe("CanoehireShuttleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireShuttleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bottom take-out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the one-way hires");
  });
});

describe("CanoehireThrowlineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireThrowlineRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("pays out clean from its bag");
  });
});

describe("CanoehireWetsuitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireWetsuitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("drip-free and ready");
  });
});

describe("CanoehireDrybagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireDrybagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them rolled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stay dry all day");
  });
});

describe("CanoehireSkegRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireSkegRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fitted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("runs without a wobble");
  });
});

describe("CanoehireCockpitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireCockpitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them bailed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("not a cup of rainwater sits anywhere");
  });
});

describe("CanoehireBackrestRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireBackrestRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them adjusted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every back meets its rest");
  });
});

describe("CanoehireThwartRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireThwartRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them firm" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no give anywhere along the gunwales");
  });
});

describe("CanoehireWeirRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CanoehireWeirRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("reads the weir note before the water");
  });
});

describe("CanoehireKayakRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<CanoehireKayakRow />)).toContain("The kayaks");
  });
});
