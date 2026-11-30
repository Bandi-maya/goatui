import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ClocktowerWeightsRow } from "../src/components/clocktower-weights-row";
import { ClocktowerHandsRow } from "../src/components/clocktower-hands-row";
import { ClocktowerSnailRow } from "../src/components/clocktower-snail-row";
import { ClocktowerBevelRow } from "../src/components/clocktower-bevel-row";
import { ClocktowerGovernorRow } from "../src/components/clocktower-governor-row";
import { ClocktowerRatchetRow } from "../src/components/clocktower-ratchet-row";
import { ClocktowerAutowindRow } from "../src/components/clocktower-autowind-row";
import { ClocktowerTrapdoorRow } from "../src/components/clocktower-trapdoor-row";
import { ClocktowerPitRow } from "../src/components/clocktower-pit-row";
import { ClocktowerGreatwheelRow } from "../src/components/clocktower-greatwheel-row";
import { ClocktowerFinialRow } from "../src/components/clocktower-finial-row";
import { ClocktowerOilcanRow } from "../src/components/clocktower-oilcan-row";

describe("ClocktowerWeightsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerWeightsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("busy every fifteen minutes");
  });
});

describe("ClocktowerHandsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerHandsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The spare pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("behind the door");
  });
});

describe("ClocktowerSnailRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerSnailRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("in-between work");
  });
});

describe("ClocktowerBevelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerBevelRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wall pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the far face");
  });
});

describe("ClocktowerGovernorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerGovernorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleaned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the vanes spin free");
  });
});

describe("ClocktowerRatchetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerRatchetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("bright and single");
  });
});

describe("ClocktowerAutowindRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerAutowindRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("without a murmur");
  });
});

describe("ClocktowerTrapdoorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerTrapdoorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bolted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor is sound");
  });
});

describe("ClocktowerPitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerPitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it clear" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("their full run");
  });
});

describe("ClocktowerGreatwheelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerGreatwheelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it greased" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quiet and even");
  });
});

describe("ClocktowerFinialRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerFinialRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tight against the weather");
  });
});

describe("ClocktowerOilcanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ClocktowerOilcanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ready for the round");
  });
});

describe("ClocktowerWeightsRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ClocktowerWeightsRow />)).toContain("The weights");
  });
});
