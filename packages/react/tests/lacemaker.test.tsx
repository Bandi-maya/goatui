import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LacemakerPrickingRow } from "../src/components/lacemaker-pricking-row";
import { LacemakerBolsterRow } from "../src/components/lacemaker-bolster-row";
import { LacemakerGroundRow } from "../src/components/lacemaker-ground-row";
import { LacemakerEdgingRow } from "../src/components/lacemaker-edging-row";
import { LacemakerSpangleRow } from "../src/components/lacemaker-spangle-row";
import { LacemakerPicotRow } from "../src/components/lacemaker-picot-row";
import { LacemakerFootsideRow } from "../src/components/lacemaker-footside-row";
import { LacemakerCordonnetRow } from "../src/components/lacemaker-cordonnet-row";
import { LacemakerStarchRow } from "../src/components/lacemaker-starch-row";
import { LacemakerRollerRow } from "../src/components/lacemaker-roller-row";
import { LacemakerPairsRow } from "../src/components/lacemaker-pairs-row";
import { LacemakerMotifRow } from "../src/components/lacemaker-motif-row";

describe("LacemakerPrickingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerPrickingRow />);
    fireEvent.click(screen.getByRole("button", { name: "The peacock" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("steady hand");
  });
});

describe("LacemakerBolsterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerBolsterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The cookie" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("turns as the piece");
  });
});

describe("LacemakerGroundRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerGroundRow />);
    fireEvent.click(screen.getByRole("button", { name: "The honeycomb" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("carries the eye");
  });
});

describe("LacemakerEdgingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerEdgingRow />);
    fireEvent.click(screen.getByRole("button", { name: "The shell" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a little wave");
  });
});

describe("LacemakerSpangleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerSpangleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("keeps its own weight");
  });
});

describe("LacemakerPicotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerPicotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them evened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("reads true");
  });
});

describe("LacemakerFootsideRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerFootsideRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("runs true");
  });
});

describe("LacemakerCordonnetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerCordonnetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it couched" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stands out from the ground");
  });
});

describe("LacemakerStarchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerStarchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it starched" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("hold its shape");
  });
});

describe("LacemakerRollerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerRollerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rolled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rests smooth");
  });
});

describe("LacemakerPairsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerPairsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them in order" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("starts where the evening");
  });
});

describe("LacemakerMotifRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LacemakerMotifRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("hand's breadth");
  });
});

describe("LacemakerPrickingRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<LacemakerPrickingRow />)).toContain("The prickings");
  });
});
