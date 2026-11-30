import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { PoolConfigScheduleRow } from "../src/components/pool-config-schedule-row";
import { SpectatorGalleryRow } from "../src/components/spectator-gallery-row";
import { SoftPlayZoneRow } from "../src/components/soft-play-zone-row";
import { CentreCrecheRow } from "../src/components/centre-creche-row";
import { PoolAccessOptionsRow } from "../src/components/pool-access-options-row";
import { SwimNappyInfoRow } from "../src/components/swim-nappy-info-row";
import { ChangingVillageRow } from "../src/components/changing-village-row";
import { ToddlerSplashInfoRow } from "../src/components/toddler-splash-info-row";
import { QuietSwimSessionRow } from "../src/components/quiet-swim-session-row";
import { InflatableSessionInfoRow } from "../src/components/inflatable-session-info-row";
import { SwimHatColourRow } from "../src/components/swim-hat-colour-row";
import { AdultBeginnerSwimRow } from "../src/components/adult-beginner-swim-row";

describe("swimming pool and leisure centre UI", () => {
  it("PoolConfigScheduleRow expands the why note", () => {
    render(<PoolConfigScheduleRow />);
    fireEvent.click(screen.getByRole("button", { name: /why does it change/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fifteen minutes/i);
  });

  it("SpectatorGalleryRow saves for lesson day", () => {
    render(<SpectatorGalleryRow />);
    fireEvent.click(screen.getByRole("button", { name: /save this for lesson day/i }));
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("status").textContent).toMatch(/lift available/i);
  });

  it("SoftPlayZoneRow shows the picked zone note", () => {
    render(<SoftPlayZoneRow />);
    fireEvent.click(screen.getByRole("button", { name: /big frame/i }));
    expect(screen.getByRole("status").textContent).toMatch(/rope bridge/i);
  });

  it("CentreCrecheRow registers and calls onRegister", () => {
    const onRegister = vi.fn();
    render(<CentreCrecheRow onRegister={onRegister} />);
    fireEvent.click(screen.getByRole("button", { name: /register your child/i }));
    expect(onRegister).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toMatch(/named cup/i);
  });

  it("PoolAccessOptionsRow reveals the desk note", () => {
    render(<PoolAccessOptionsRow />);
    fireEvent.click(screen.getByRole("button", { name: /hoist/i }));
    expect(screen.getByRole("status").textContent).toMatch(/reception/i);
  });

  it("SwimNappyInfoRow adds to the packing note", () => {
    render(<SwimNappyInfoRow />);
    fireEvent.click(screen.getByRole("button", { name: /add to my packing note/i }));
    expect(screen.getByRole("status").textContent).toMatch(/by the desk/i);
  });

  it("ChangingVillageRow completes the checklist", () => {
    render(<ChangingVillageRow />);
    for (const label of [/family cubicles/i, /baby change/i, /spin dryer/i, /buggy park/i]) {
      fireEvent.click(screen.getByRole("button", { name: label }));
    }
    expect(screen.getByRole("status").textContent).toMatch(/free to use/i);
  });

  it("ToddlerSplashInfoRow saves the session", () => {
    render(<ToddlerSplashInfoRow />);
    fireEvent.click(screen.getByRole("button", { name: /save this session/i }));
    expect(screen.getByRole("status").textContent).toMatch(/ten minutes early/i);
  });

  it("QuietSwimSessionRow sets the reminder", () => {
    render(<QuietSwimSessionRow />);
    fireEvent.click(screen.getByRole("button", { name: /remind me on saturday/i }));
    expect(screen.getByRole("status").textContent).toMatch(/reminder set/i);
  });

  it("InflatableSessionInfoRow counts the visitor in", () => {
    render(<InflatableSessionInfoRow />);
    fireEvent.click(screen.getByRole("button", { name: /count us in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/deep end/i);
  });

  it("SwimHatColourRow shows the stages for the picked colour", () => {
    render(<SwimHatColourRow />);
    fireEvent.click(screen.getByRole("button", { name: /^silver$/i }));
    expect(screen.getByRole("status").textContent).toMatch(/stages 6 - 7/i);
  });

  it("AdultBeginnerSwimRow sends the enquiry", () => {
    const onEnquire = vi.fn();
    render(<AdultBeginnerSwimRow onEnquire={onEnquire} />);
    fireEvent.click(screen.getByRole("button", { name: /ask about a place/i }));
    expect(onEnquire).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toMatch(/two working days/i);
  });

  it("every component renders on the server", () => {
    for (const element of [
      <PoolConfigScheduleRow key="a" />,
      <SpectatorGalleryRow key="b" />,
      <SoftPlayZoneRow key="c" />,
      <CentreCrecheRow key="d" />,
      <PoolAccessOptionsRow key="e" />,
      <SwimNappyInfoRow key="f" />,
      <ChangingVillageRow key="g" />,
      <ToddlerSplashInfoRow key="h" />,
      <QuietSwimSessionRow key="i" />,
      <InflatableSessionInfoRow key="j" />,
      <SwimHatColourRow key="k" />,
      <AdultBeginnerSwimRow key="l" />,
    ]) {
      expect(renderToStaticMarkup(element).length).toBeGreaterThan(0);
    }
  });
});
