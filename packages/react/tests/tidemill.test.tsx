import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TidemillClacksRow } from "../src/components/tidemill-clacks-row";
import { TidemillWallowerRow } from "../src/components/tidemill-wallower-row";
import { TidemillTrundleRow } from "../src/components/tidemill-trundle-row";
import { TidemillDamselRow } from "../src/components/tidemill-damsel-row";
import { TidemillHuskRow } from "../src/components/tidemill-husk-row";
import { TidemillBranRow } from "../src/components/tidemill-bran-row";
import { TidemillGristRow } from "../src/components/tidemill-grist-row";
import { TidemillEbbRow } from "../src/components/tidemill-ebb-row";
import { TidemillCausewayRow } from "../src/components/tidemill-causeway-row";
import { TidemillSaltingsRow } from "../src/components/tidemill-saltings-row";
import { TidemillSeawallRow } from "../src/components/tidemill-seawall-row";
import { TidemillCreekRow } from "../src/components/tidemill-creek-row";

describe("TidemillClacksRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillClacksRow />);
    fireEvent.click(screen.getByRole("button", { name: "The little one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick to seat");
  });
});

describe("TidemillWallowerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillWallowerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The squat one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("spins up quick");
  });
});

describe("TidemillTrundleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillTrundleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The worn one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it hums but it holds");
  });
});

describe("TidemillDamselRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillDamselRow />);
    fireEvent.click(screen.getByRole("button", { name: "The gentle one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a slow tap");
  });
});

describe("TidemillHuskRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillHuskRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the boards show clean");
  });
});

describe("TidemillBranRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillBranRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it shifted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the ladder hooked");
  });
});

describe("TidemillGristRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillGristRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it booked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("down in the day book");
  });
});

describe("TidemillEbbRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillEbbRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it watched" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("two fingers on the post");
  });
});

describe("TidemillCausewayRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillCausewayRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it walked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rails hold");
  });
});

describe("TidemillSaltingsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillSaltingsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them grazed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("back over the bank");
  });
});

describe("TidemillSeawallRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillSeawallRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it mended" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("packed and turfed");
  });
});

describe("TidemillCreekRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TidemillCreekRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sounded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("good water to the point");
  });
});

describe("TidemillClacksRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TidemillClacksRow />)).toContain("The clacks");
  });
});
