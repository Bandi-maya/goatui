import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { EpcEnergyRatingRow } from "../src/components/epc-energy-rating-row";
import { ChainStatusRow } from "../src/components/chain-status-row";
import { TenureTypeRow } from "../src/components/tenure-type-row";
import { BroadbandOptionsRow } from "../src/components/broadband-options-row";
import { GardenAspectRow } from "../src/components/garden-aspect-row";
import { FloodHistoryNoteRow } from "../src/components/flood-history-note-row";
import { ViewingEtiquetteRow } from "../src/components/viewing-etiquette-row";
import { SecondViewingGuideRow } from "../src/components/second-viewing-guide-row";
import { OpenHouseRefreshmentsRow } from "../src/components/open-house-refreshments-row";
import { PropertyJargonRow } from "../src/components/property-jargon-row";
import { HouseNameStoryRow } from "../src/components/house-name-story-row";
import { WindowViewNoteRow } from "../src/components/window-view-note-row";

describe("real estate open house and viewing UI", () => {
  it("EpcEnergyRatingRow explains the band", () => {
    render(<EpcEnergyRatingRow />);
    fireEvent.click(screen.getByRole("button", { name: /what does this mean/i }));
    expect(screen.getByRole("status").textContent).toMatch(/band c/i);
  });

  it("ChainStatusRow shows the picked link state", () => {
    render(<ChainStatusRow />);
    fireEvent.click(screen.getByRole("button", { name: /your seller/i }));
    expect(screen.getByRole("status").textContent).toMatch(/searches underway/i);
  });

  it("TenureTypeRow explains the picked tenure", () => {
    render(<TenureTypeRow />);
    fireEvent.click(screen.getByRole("button", { name: /^leasehold$/i }));
    expect(screen.getByRole("status").textContent).toMatch(/years left on the lease/i);
  });

  it("BroadbandOptionsRow shows the speed for the picked kind", () => {
    render(<BroadbandOptionsRow />);
    fireEvent.click(screen.getByRole("button", { name: /full fibre/i }));
    expect(screen.getByRole("status").textContent).toMatch(/900 mb/i);
  });

  it("GardenAspectRow notes the visit check", () => {
    render(<GardenAspectRow />);
    fireEvent.click(screen.getByRole("button", { name: /check the light on my visit/i }));
    expect(screen.getByRole("status").textContent).toMatch(/mid-afternoon/i);
  });

  it("FloodHistoryNoteRow expands the disclosure", () => {
    render(<FloodHistoryNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /read the full disclosure/i }));
    expect(screen.getByRole("status").textContent).toMatch(/2014/);
  });

  it("ViewingEtiquetteRow completes the read-through", () => {
    render(<ViewingEtiquetteRow />);
    for (const label of [/shoes off/i, /photos are welcome/i, /cupboard/i, /two adults/i]) {
      fireEvent.click(screen.getByRole("button", { name: label }));
    }
    expect(screen.getByRole("status").textContent).toMatch(/take your time/i);
  });

  it("SecondViewingGuideRow shows the list", () => {
    render(<SecondViewingGuideRow />);
    fireEvent.click(screen.getByRole("button", { name: /show the list/i }));
    expect(screen.getByText(/loft hatch/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/tape measure/i);
  });

  it("OpenHouseRefreshmentsRow counts the visitor in", () => {
    render(<OpenHouseRefreshmentsRow />);
    fireEvent.click(screen.getByRole("button", { name: /save me a slice/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lemon drizzle/i);
  });

  it("PropertyJargonRow defines the picked term", () => {
    render(<PropertyJargonRow />);
    fireEvent.click(screen.getByRole("button", { name: /^exchange$/i }));
    expect(screen.getByRole("status").textContent).toMatch(/binding/i);
  });

  it("HouseNameStoryRow marks the story read", () => {
    render(<HouseNameStoryRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark the story as read/i }));
    expect(screen.getByRole("status").textContent).toMatch(/damson jam/i);
  });

  it("WindowViewNoteRow shows the view for the picked room", () => {
    render(<WindowViewNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /main bedroom/i }));
    expect(screen.getByRole("status").textContent).toMatch(/hills/i);
  });

  it("every component renders on the server", () => {
    for (const element of [
      <EpcEnergyRatingRow key="a" />,
      <ChainStatusRow key="b" />,
      <TenureTypeRow key="c" />,
      <BroadbandOptionsRow key="d" />,
      <GardenAspectRow key="e" />,
      <FloodHistoryNoteRow key="f" />,
      <ViewingEtiquetteRow key="g" />,
      <SecondViewingGuideRow key="h" />,
      <OpenHouseRefreshmentsRow key="i" />,
      <PropertyJargonRow key="j" />,
      <HouseNameStoryRow key="k" />,
      <WindowViewNoteRow key="l" />,
    ]) {
      expect(renderToStaticMarkup(element).length).toBeGreaterThan(0);
    }
  });
});
