import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TrampolineparkWristbandRow } from "../src/components/trampolinepark-wristband-row";
import { TrampolineparkDunkRow } from "../src/components/trampolinepark-dunk-row";
import { TrampolineparkBeamRow } from "../src/components/trampolinepark-beam-row";
import { TrampolineparkThroneRow } from "../src/components/trampolinepark-throne-row";
import { TrampolineparkSlushRow } from "../src/components/trampolinepark-slush-row";
import { TrampolineparkAirbagRow } from "../src/components/trampolinepark-airbag-row";
import { TrampolineparkBuggyRow } from "../src/components/trampolinepark-buggy-row";
import { TrampolineparkExitRow } from "../src/components/trampolinepark-exit-row";
import { TrampolineparkWalkieRow } from "../src/components/trampolinepark-walkie-row";
import { TrampolineparkLitterRow } from "../src/components/trampolinepark-litter-row";
import { TrampolineparkGongRow } from "../src/components/trampolinepark-gong-row";
import { TrampolineparkStanchionRow } from "../src/components/trampolinepark-stanchion-row";

describe("TrampolineparkWristbandRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkWristbandRow />);
    fireEvent.click(screen.getByRole("button", { name: "The blue" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the big kids' one");
  });
});

describe("TrampolineparkDunkRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkDunkRow />);
    fireEvent.click(screen.getByRole("button", { name: "The tall one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("show-offs only");
  });
});

describe("TrampolineparkBeamRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkBeamRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wobble one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("laughs guaranteed");
  });
});

describe("TrampolineparkThroneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkThroneRow />);
    fireEvent.click(screen.getByRole("button", { name: "The gold one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("photos love it");
  });
});

describe("TrampolineparkSlushRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkSlushRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it whirring" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("both churn nicely");
  });
});

describe("TrampolineparkAirbagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkAirbagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the airbag sits plump and true for the day");
  });
});

describe("TrampolineparkBuggyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkBuggyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tidied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the buggies stand side by side by the door");
  });
});

describe("TrampolineparkExitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkExitRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them clear" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every exit swings free and nothing leans");
  });
});

describe("TrampolineparkWalkieRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkWalkieRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them on charge" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the walkies sit snug under the counter");
  });
});

describe("TrampolineparkLitterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkLitterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it picked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the frontage is tidy for the first customers");
  });
});

describe("TrampolineparkGongRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkGongRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the whole place cheered");
  });
});

describe("TrampolineparkStanchionRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrampolineparkStanchionRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them polished" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the stanchions shine by the door");
  });
});

describe("TrampolineparkWristbandRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TrampolineparkWristbandRow />)).toContain("The wristbands");
  });
});
