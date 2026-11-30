import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { JumpdeskStickerRow } from "../src/components/jumpdesk-sticker-row";
import { JumpdeskLanyardRow } from "../src/components/jumpdesk-lanyard-row";
import { JumpdeskTabletRow } from "../src/components/jumpdesk-tablet-row";
import { JumpdeskUmbrellaRow } from "../src/components/jumpdesk-umbrella-row";
import { JumpdeskClipboardRow } from "../src/components/jumpdesk-clipboard-row";
import { JumpdeskSanitizerRow } from "../src/components/jumpdesk-sanitizer-row";
import { JumpdeskWhistleRow } from "../src/components/jumpdesk-whistle-row";
import { JumpdeskWipesRow } from "../src/components/jumpdesk-wipes-row";
import { JumpdeskNetRepairRow } from "../src/components/jumpdesk-net-repair-row";
import { JumpdeskSpringPullerRow } from "../src/components/jumpdesk-spring-puller-row";
import { JumpdeskHairTieRow } from "../src/components/jumpdesk-hair-tie-row";
import { JumpdeskDeskLampRow } from "../src/components/jumpdesk-desk-lamp-row";

describe("JumpdeskStickerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskStickerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Dinosaurs" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the T-rex goes first every time.");
  });
});

describe("JumpdeskLanyardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskLanyardRow />);
    fireEvent.click(screen.getByRole("button", { name: "First aider" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("lives by the court phone.");
  });
});

describe("JumpdeskTabletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskTabletRow />);
    fireEvent.click(screen.getByRole("button", { name: "The paper backup" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clipboards out, pens tethered.");
  });
});

describe("JumpdeskUmbrellaRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskUmbrellaRow />);
    fireEvent.click(screen.getByRole("button", { name: "The frog one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ribbits when it opens.");
  });
});

describe("JumpdeskClipboardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskClipboardRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them stacked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the chewed one lives to see another day.");
  });
});

describe("JumpdeskSanitizerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskSanitizerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the queue can sign away.");
  });
});

describe("JumpdeskWhistleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskWhistleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jar is whole again.");
  });
});

describe("JumpdeskWipesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskWipesRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swapped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the screens are smear-free.");
  });
});

describe("JumpdeskNetRepairRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskNetRepairRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the nets hold another week.");
  });
});

describe("JumpdeskSpringPullerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskSpringPullerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hung up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("maintenance knows where to find it.");
  });
});

describe("JumpdeskHairTieRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskHairTieRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the ponytails are safe.");
  });
});

describe("JumpdeskDeskLampRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<JumpdeskDeskLampRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the evening count can start.");
  });
});

describe("JumpdeskStickerRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<JumpdeskStickerRow />)).toContain("sticker roll");
  });
});
