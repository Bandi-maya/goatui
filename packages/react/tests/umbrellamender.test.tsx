import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { UmbrellamenderRibRow } from "../src/components/umbrellamender-rib-row";
import { UmbrellamenderFerruleRow } from "../src/components/umbrellamender-ferrule-row";
import { UmbrellamenderCrookRow } from "../src/components/umbrellamender-crook-row";
import { UmbrellamenderStretcherRow } from "../src/components/umbrellamender-stretcher-row";
import { UmbrellamenderRunnerRow } from "../src/components/umbrellamender-runner-row";
import { UmbrellamenderSnapRow } from "../src/components/umbrellamender-snap-row";
import { UmbrellamenderSpikeRow } from "../src/components/umbrellamender-spike-row";
import { UmbrellamenderSilkRow } from "../src/components/umbrellamender-silk-row";
import { UmbrellamenderGoreRow } from "../src/components/umbrellamender-gore-row";
import { UmbrellamenderReproofRow } from "../src/components/umbrellamender-reproof-row";
import { UmbrellamenderFurlRow } from "../src/components/umbrellamender-furl-row";
import { UmbrellamenderTasselRow } from "../src/components/umbrellamender-tassel-row";

describe("UmbrellamenderRibRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderRibRow />);
    fireEvent.click(screen.getByRole("button", { name: "The curved one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sets the shape at the edge");
  });
});

describe("UmbrellamenderFerruleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderFerruleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The rubber one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quiet on the shop floors");
  });
});

describe("UmbrellamenderCrookRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderCrookRow />);
    fireEvent.click(screen.getByRole("button", { name: "The knob" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sits well at the wrist");
  });
});

describe("UmbrellamenderStretcherRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderStretcherRow />);
    fireEvent.click(screen.getByRole("button", { name: "The folding set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("two joints each");
  });
});

describe("UmbrellamenderRunnerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderRunnerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it freed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("runs the length with one push");
  });
});

describe("UmbrellamenderSnapRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderSnapRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it replaced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("across the shop");
  });
});

describe("UmbrellamenderSpikeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderSpikeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it straightened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sits square on the mat");
  });
});

describe("UmbrellamenderSilkRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderSilkRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cut" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("wait by the bench");
  });
});

describe("UmbrellamenderGoreRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderGoreRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it patched" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lies flat");
  });
});

describe("UmbrellamenderReproofRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderReproofRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dressed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sit up and run");
  });
});

describe("UmbrellamenderFurlRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderFurlRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it furled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every crease in line");
  });
});

describe("UmbrellamenderTasselRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<UmbrellamenderTasselRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it retied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("swings proud");
  });
});

describe("UmbrellamenderRibRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<UmbrellamenderRibRow />)).toContain("The ribs");
  });
});
