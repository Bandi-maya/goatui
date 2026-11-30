import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { VetcheckinTreatJarRow } from "../src/components/vetcheckin-treat-jar-row";
import { VetcheckinDiffuserRow } from "../src/components/vetcheckin-diffuser-row";
import { VetcheckinSlipLeadRow } from "../src/components/vetcheckin-slip-lead-row";
import { VetcheckinCarrierCoverRow } from "../src/components/vetcheckin-carrier-cover-row";
import { VetcheckinMuzzleRow } from "../src/components/vetcheckin-muzzle-row";
import { VetcheckinConeRow } from "../src/components/vetcheckin-cone-row";
import { VetcheckinPuppyPadRow } from "../src/components/vetcheckin-puppy-pad-row";
import { VetcheckinTissueRow } from "../src/components/vetcheckin-tissue-row";
import { VetcheckinFleaCombRow } from "../src/components/vetcheckin-flea-comb-row";
import { VetcheckinProbeRow } from "../src/components/vetcheckin-probe-row";
import { VetcheckinGloveRow } from "../src/components/vetcheckin-glove-row";
import { VetcheckinSharpRow } from "../src/components/vetcheckin-sharp-row";

describe("VetcheckinTreatJarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinTreatJarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Dental chews" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a goodbye treat for the hard visits.");
  });
});

describe("VetcheckinDiffuserRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinDiffuserRow />);
    fireEvent.click(screen.getByRole("button", { name: "The extra strong" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the dogs notice first.");
  });
});

describe("VetcheckinSlipLeadRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinSlipLeadRow />);
    fireEvent.click(screen.getByRole("button", { name: "The red ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("everyone gives them space.");
  });
});

describe("VetcheckinCarrierCoverRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinCarrierCoverRow />);
    fireEvent.click(screen.getByRole("button", { name: "The paw-print one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the regulars ask for it.");
  });
});

describe("VetcheckinMuzzleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinMuzzleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the worried owners relax a little.");
  });
});

describe("VetcheckinConeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinConeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no dog goes home un-coned.");
  });
});

describe("VetcheckinPuppyPadRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinPuppyPadRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the floor survives the morning.");
  });
});

describe("VetcheckinTissueRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinTissueRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the desk is kind.");
  });
});

describe("VetcheckinFleaCombRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinFleaCombRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleaned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the quick checks can carry on.");
  });
});

describe("VetcheckinProbeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinProbeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no mid-check scramble.");
  });
});

describe("VetcheckinGloveRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinGloveRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it restocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the messy ones are welcome too.");
  });
});

describe("VetcheckinSharpRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<VetcheckinSharpRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a spare beside it.");
  });
});

describe("VetcheckinTreatJarRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<VetcheckinTreatJarRow />)).toContain("treat jar");
  });
});
