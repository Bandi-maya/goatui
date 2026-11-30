import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TreetopHarnessRow } from "../src/components/treetop-harness-row";
import { TreetopHelmetRow } from "../src/components/treetop-helmet-row";
import { TreetopPulleyRow } from "../src/components/treetop-pulley-row";
import { TreetopSafetyLineRow } from "../src/components/treetop-safety-line-row";
import { TreetopCarabinerRow } from "../src/components/treetop-carabiner-row";
import { TreetopSafetyVideoRow } from "../src/components/treetop-safety-video-row";
import { TreetopPocketsRow } from "../src/components/treetop-pockets-row";
import { TreetopGroundSchoolRow } from "../src/components/treetop-ground-school-row";
import { TreetopDescentKitRow } from "../src/components/treetop-descent-kit-row";
import { TreetopLadderRow } from "../src/components/treetop-ladder-row";
import { TreetopTarzanRow } from "../src/components/treetop-tarzan-row";
import { TreetopZipRow } from "../src/components/treetop-zip-row";

describe("TreetopHarnessRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopHarnessRow />);
    fireEvent.click(screen.getByRole("button", { name: "The kids' combo" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fitted to every under-ten.");
  });
});

describe("TreetopHelmetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopHelmetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The green ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the teens queue here.");
  });
});

describe("TreetopPulleyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopPulleyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The training one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the click is half the briefing.");
  });
});

describe("TreetopSafetyLineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopSafetyLineRow />);
    fireEvent.click(screen.getByRole("button", { name: "The kids' pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("small hands manage the clips.");
  });
});

describe("TreetopCarabinerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopCarabinerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark the click shown" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every guest can open and close it one-handed.");
  });
});

describe("TreetopSafetyVideoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopSafetyVideoRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it shown" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the group knows the clip-and-keep-clipped rule.");
  });
});

describe("TreetopPocketsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopPocketsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it asked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("three phones and a set of keys.");
  });
});

describe("TreetopGroundSchoolRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopGroundSchoolRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it demoed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clipped and shuffled at knee height.");
  });
});

describe("TreetopDescentKitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopDescentKitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sealed and ready at the desk.");
  });
});

describe("TreetopLadderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopLadderRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tied off" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the ladder takes the morning climbs.");
  });
});

describe("TreetopTarzanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopTarzanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it demoed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jump stance on solid ground.");
  });
});

describe("TreetopZipRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TreetopZipRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark the rules told" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("legs out, hands up, enjoy the ride.");
  });
});

describe("TreetopHarnessRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TreetopHarnessRow />)).toContain("harness rack");
  });
});
