import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { SessionGoalNoteRow } from "../src/components/session-goal-note-row";
import { TrainerSpecialtyRow } from "../src/components/trainer-specialty-row";
import { HomeVisitSessionRow } from "../src/components/home-visit-session-row";
import { OutdoorSessionRow } from "../src/components/outdoor-session-row";
import { ProgrammeReviewRow } from "../src/components/programme-review-row";
import { TrainingPartnerMatchRow } from "../src/components/training-partner-match-row";
import { KitShopRow } from "../src/components/kit-shop-row";
import { SessionMusicPrefRow } from "../src/components/session-music-pref-row";
import { TrainerLanguagesRow } from "../src/components/trainer-languages-row";
import { TrainerQualificationsRow } from "../src/components/trainer-qualifications-row";
import { FirstVisitTourRow } from "../src/components/first-visit-tour-row";
import { TowelServiceRow } from "../src/components/towel-service-row";

describe("gym personal trainer session UI", () => {
  it("SessionGoalNoteRow requests an update", () => {
    render(<SessionGoalNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /ask to update it/i }));
    expect(screen.getByRole("status").textContent).toMatch(/next session/i);
  });

  it("TrainerSpecialtyRow names the trainer for the picked area", () => {
    render(<TrainerSpecialtyRow />);
    fireEvent.click(screen.getByRole("button", { name: /postnatal/i }));
    expect(screen.getByRole("status").textContent).toMatch(/elena/i);
  });

  it("HomeVisitSessionRow checks the postcode", () => {
    render(<HomeVisitSessionRow />);
    fireEvent.click(screen.getByRole("button", { name: /check my postcode/i }));
    expect(screen.getByRole("status").textContent).toMatch(/in the radius/i);
  });

  it("OutdoorSessionRow saves the outdoor spot", () => {
    render(<OutdoorSessionRow />);
    fireEvent.click(screen.getByRole("button", { name: /try an outdoor session/i }));
    expect(screen.getByRole("status").textContent).toMatch(/bandstand steps/i);
  });

  it("ProgrammeReviewRow pencils in the review", () => {
    render(<ProgrammeReviewRow />);
    fireEvent.click(screen.getByRole("button", { name: /pencil in my review/i }));
    expect(screen.getByRole("status").textContent).toMatch(/twenty minutes/i);
  });

  it("TrainingPartnerMatchRow joins the list with callback", () => {
    const onMatch = vi.fn();
    render(<TrainingPartnerMatchRow onMatch={onMatch} />);
    fireEvent.click(screen.getByRole("button", { name: /join the match list/i }));
    expect(onMatch).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toMatch(/fortnight/i);
  });

  it("KitShopRow expands the shelf", () => {
    render(<KitShopRow />);
    fireEvent.click(screen.getByRole("button", { name: /see the shelf/i }));
    expect(screen.getByText("£12")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/10%/);
  });

  it("SessionMusicPrefRow sets the vibe", () => {
    render(<SessionMusicPrefRow />);
    fireEvent.click(screen.getByRole("button", { name: /lo-fi focus/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lo-fi focus it is/i);
  });

  it("TrainerLanguagesRow shows languages for the picked trainer", () => {
    render(<TrainerLanguagesRow />);
    fireEvent.click(screen.getByRole("button", { name: /aisha/i }));
    expect(screen.getByRole("status").textContent).toMatch(/urdu/i);
  });

  it("TrainerQualificationsRow explains the picked letters", () => {
    render(<TrainerQualificationsRow />);
    fireEvent.click(screen.getByRole("button", { name: /gp referral/i }));
    expect(screen.getByRole("status").textContent).toMatch(/sent by their doctor/i);
  });

  it("FirstVisitTourRow saves the tour", () => {
    render(<FirstVisitTourRow />);
    fireEvent.click(screen.getByRole("button", { name: /save the tour for later/i }));
    expect(screen.getByRole("status").textContent).toMatch(/mention it at the desk/i);
  });

  it("TowelServiceRow adds a towel to the tab", () => {
    render(<TowelServiceRow />);
    fireEvent.click(screen.getByRole("button", { name: /add a towel to my tab/i }));
    expect(screen.getByRole("status").textContent).toMatch(/give your name/i);
  });

  it("every component renders on the server", () => {
    for (const element of [
      <SessionGoalNoteRow key="a" />,
      <TrainerSpecialtyRow key="b" />,
      <HomeVisitSessionRow key="c" />,
      <OutdoorSessionRow key="d" />,
      <ProgrammeReviewRow key="e" />,
      <TrainingPartnerMatchRow key="f" />,
      <KitShopRow key="g" />,
      <SessionMusicPrefRow key="h" />,
      <TrainerLanguagesRow key="i" />,
      <TrainerQualificationsRow key="j" />,
      <FirstVisitTourRow key="k" />,
      <TowelServiceRow key="l" />,
    ]) {
      expect(renderToStaticMarkup(element).length).toBeGreaterThan(0);
    }
  });
});
